// What the student should do next. Pure functions: nothing is saved here.
import { add, minutes, suggest, time, weights } from "./engine.mjs";
import { finished, standing } from "./pacing.mjs";
import { daysBetween, frequency, missed } from "./stats.mjs";
import { dueCards } from "./cards.mjs";

const open = (l) => !finished(l);
// Lessons the class has passed that are not finished, most useful first.
// Value = Bac coefficient x how often the lesson appears in past papers.
export function backlog(p, today, papers) {
  return p.subjects
    .flatMap((s) => {
      const at = standing(p, s, today);
      if (!at) return [];
      const f = frequency(papers, s.id);
      return at.gaps.filter(open).map((l, order) => {
        const seen = f.rows.find((r) => r.name === (l.original || l.name))?.n || 0;
        const share = f.total ? seen / f.total : 0;
        return { sub: s.id, lesson: l.id, name: l.name, seen, total: f.total, order,
          minutes: l.stage === 0 ? 60 : 30, value: weights[s.id] * (0.25 + share) };
      });
    })
    .sort((a, b) => b.value - a.value || a.order - b.order);
}
export const paces = { light: { perDay: 1, length: 20 }, steady: { perDay: 1, length: 45 }, sprint: { perDay: 2, length: 45 } };
// Fits the backlog into free time over two weeks. Existing events never move.
export function catchUp(p, today, papers, pace = "steady", now = new Date(), reason = () => "") {
  const { perDay, length } = paces[pace];
  const queue = backlog(p, today, papers).map((x) => ({ ...x, left: x.minutes }));
  const events = p.events.slice(), out = [];
  for (let i = 0; i < 14 && queue.length; i++) {
    const d = add(today, i), used = new Set();
    for (let k = 0; k < perDay; k++) {
      const next = queue.find((x) => !used.has(x.sub));
      if (!next) break;
      used.add(next.sub);
      const slot = suggest({ ...p, events, skips: [] }, d, now, { sub: next.sub })[0];
      if (!slot) continue;
      const n = Math.min(length, next.left, minutes(slot.end) - minutes(slot.start));
      if (n < 15) continue;
      const e = { kind: "Study", date: d, sub: next.sub, lesson: next.lesson, start: slot.start,
        end: time(minutes(slot.start) + n), title: next.name, reason: reason(next) };
      out.push(e);
      events.push(e);
      next.left -= n;
      if (next.left < 15) queue.splice(queue.indexOf(next), 1);
    }
  }
  return { sessions: out, waiting: queue.length };
}
// Days without a log, once there is a history to come back to.
export function away(p, today) {
  const last = p.logs.map((l) => l.date).filter((d) => d <= today).sort().at(-1);
  return last ? daysBetween(last, today) : 0;
}
// A clean slate: old missed sessions go, and overdue cards spread over a week.
export function restart(p, today) {
  const late = new Set(missed(p, today).map((e) => e.id));
  const due = new Map(dueCards(p.cards, today).map((c, i) => [c.id, add(today, Math.min(6, Math.floor(i / 10)))]));
  return {
    events: p.events.filter((e) => !late.has(e.id)),
    cards: (p.cards || []).map((c) => (due.has(c.id) ? { ...c, due: due.get(c.id) } : c)),
    restarted: today,
  };
}
// Three steps for today. Each is ticked by real activity, never by hand.
export function path(p, today) {
  const cards = dueCards(p.cards, today).length;
  return [
    { id: "cards", n: cards, skip: !cards && !(p.cards || []).some((c) => c.seen === today), done: !cards },
    { id: "study", done: p.logs.some((l) => l.date === today) },
    { id: "close", done: p.logs.some((l) => l.date === today && l.confidence) },
  ].filter((x) => !x.skip);
}
// Ready-made cards for a lesson. Fixed ids stop a deck from being added twice.
export const deck = (sheet, sub, lesson) =>
  (sheet?.cards || []).map(([q, a], i) => ({ id: "sheet:" + lesson + ":" + i, sub, lesson, q, a }));
// Lessons to add on their own: studied this month, at most two decks a day.
export function newDecks(p, today, sheets) {
  const had = p.decks || {};
  const left = 2 - Object.values(had).filter((d) => d === today).length;
  if (left <= 0 || p.manualCards) return [];
  return [...new Set(p.logs.filter((l) => l.lesson && l.date <= today && l.date >= add(today, -30))
    .sort((a, b) => b.date.localeCompare(a.date)).map((l) => l.lesson))]
    .filter((id) => sheets[id] && !had[id])
    .slice(0, left);
}
// Reminders that are due now. Each has a stable key, so it is shown once.
export function reminders(p, today, clock) {
  const r = p.reminders;
  if (!r?.on) return [];
  const quiet = r.from > r.to ? clock >= r.from || clock < r.to : clock >= r.from && clock < r.to;
  if (quiet) return [];
  const out = [], now = minutes(clock);
  for (const e of p.events) {
    if (e.done || !e.date) continue;
    if (e.kind === "Study" && e.date === today && minutes(e.start) - now >= 0 && minutes(e.start) - now <= 10)
      out.push({ key: e.id + e.date + e.start, type: "study", e });
    if (["Exam", "Deadline"].includes(e.kind)) {
      const days = daysBetween(today, e.date);
      if ([1, 3, 7].includes(days)) out.push({ key: e.id + e.date + days, type: "exam", e, days });
    }
  }
  const cards = dueCards(p.cards, today).length;
  if (cards && now >= 17 * 60) out.push({ key: "cards" + today, type: "cards", n: cards });
  return out;
}
// Sessions for one test, between today and the day before it. Each chosen lesson
// comes once, unfinished ones first and again if days are free. The last session
// mixes everything. Other events never move; an older plan for this test is replaced.
export const keepsPrep = (exam, today) => (e) => !(e.prep === exam.id && !e.done && e.date >= today);
export function prepare(p, exam, ids, today, now = new Date()) {
  const s = p.subjects.find((x) => x.id === exam.sub);
  const chosen = (s?.lessons || []).filter((l) => ids.includes(l.id));
  if (!chosen.length) return { sessions: [], left: [] };
  const events = p.events.filter(keepsPrep(exam, today)), slots = [];
  const first = add(exam.date, -21) > today ? add(exam.date, -21) : today;
  for (let d = first; d < exam.date; d = add(d, 1)) {
    const x = suggest({ ...p, events, skips: [] }, d, now, { sub: s.id })[0];
    if (x) slots.push({ date: d, start: minutes(x.start), n: Math.min(60, minutes(x.end) - minutes(x.start)) });
  }
  const room = (x) => Math.max(1, Math.floor(x.n / 20)), total = (a) => a.reduce((n, x) => n + room(x), 0);
  const hard = chosen.filter(open), list = [...hard, ...chosen.filter(finished)].map((l) => ({ l, step: "learn" }));
  const mix = slots.length > 1 && total(slots.slice(0, -1)) >= list.length ? slots.pop() : null;
  list.push(...hard.slice(0, Math.max(0, slots.length - list.length)).map((l) => ({ l, step: "again" })));
  // More days than lessons: spread the sessions out. Fewer: share the evenings.
  const used = list.length < slots.length ? list.map((_, i) => slots[Math.floor((i * slots.length) / list.length)]) : slots;
  const sessions = [];
  used.forEach((x, i) => {
    const after = used.slice(i + 1);
    const k = Math.min(room(x), Math.max(Math.ceil(list.length / (after.length + 1)), list.length - total(after)));
    const part = list.splice(0, k), n = Math.floor(Math.min(x.n, k > 1 ? 60 : 45) / part.length / 5) * 5;
    part.forEach(({ l, step }, j) => sessions.push({ kind: "Study", sub: s.id, prep: exam.id, date: x.date,
      lesson: l.id, name: l.name, step, start: time(x.start + j * n), end: time(x.start + (j + 1) * n) }));
  });
  if (mix) sessions.push({ kind: "Study", sub: s.id, prep: exam.id, date: mix.date, step: "mix",
    start: time(mix.start), end: time(mix.start + mix.n) });
  return { sessions, left: list.map((x) => x.l) };
}
// The next test within two weeks that has no revision plan yet.
export const unprepared = (p, today) =>
  p.events
    .filter((e) => e.kind === "Exam" && !e.done && !e.lessons && e.date > today && e.date <= add(today, 14) && p.subjects.find((s) => s.id === e.sub)?.lessons.length)
    .sort((a, b) => a.date.localeCompare(b.date))[0];
// Moves the rest of today's sessions to the next free time in the coming week.
// Revision for a test never lands on or after the test.
export function postpone(p, today, now = new Date()) {
  const clock = time(now.getHours() * 60 + now.getMinutes());
  const rest = p.events.filter((e) => e.kind === "Study" && !e.done && e.date === today && e.end > clock);
  let events = p.events.filter((e) => !rest.includes(e));
  const moved = [], left = [];
  for (const e of rest) {
    const exam = e.prep && p.events.find((x) => x.id === e.prep);
    let to = null;
    for (let i = 1; i <= 7 && !to; i++) {
      const d = add(today, i);
      if (exam && d >= exam.date) break;
      to = suggest({ ...p, events, skips: [] }, d, now, { sub: e.sub })[0];
    }
    if (!to) { left.push(e); events = [...events, e]; continue; }
    const n = Math.min(minutes(e.end) - minutes(e.start), minutes(to.end) - minutes(to.start));
    const next = { ...e, date: to.date, start: to.start, end: time(minutes(to.start) + n) };
    moved.push(next);
    events = [...events, next];
  }
  return { moved, left, events };
}
