// Everything shown on Progress and the exam pages is computed here from the saved plan.
import { add, date, dow, minutes, list, mark } from "./engine.mjs";
import { finished } from "./pacing.mjs";

// Provisional. Education sites give these dates and cite ministerial decision 047.26 of
// 3 July 2026, but the ministry's own text was not found. Check men.gov.ma, then remove
// "to be confirmed" from the countdown.
export const national = { start: "2027-06-01", end: "2027-06-03", resit: "2027-07-01" };
// Printed on the 2021–2024 papers: three hours each.
export const PAPER_MINUTES = 180;
export const daysBetween = (a, b) => Math.round((date(b) - date(a)) / 86400000);

const valid = (l) => l.duration >= 1 && l.duration <= 1440;
export function perDay(p) {
  const out = new Map();
  for (const l of p.logs) if (valid(l)) out.set(l.date, (out.get(l.date) || 0) + Math.floor(l.duration));
  return out;
}
export function heatmap(p, today, weeks = 18) {
  const byDay = perDay(p), start = add(today, -dow(today) - 7 * (weeks - 1));
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const day = add(start, w * 7 + d), n = byDay.get(day) || 0;
      return { day, n, future: day > today, level: !n ? 0 : n < 30 ? 1 : n < 60 ? 2 : n < 120 ? 3 : 4 };
    }),
  );
}
// One rest day a week never breaks a streak.
export function streak(p, today) {
  const byDay = perDay(p);
  let n = 0, rests = [], d = byDay.has(today) ? today : add(today, -1);
  for (; ; d = add(d, -1)) {
    if (byDay.has(d)) n++;
    else {
      rests = rests.filter((r) => daysBetween(d, r) < 7);
      if (rests.length || !n) return n;
      rests.push(d);
    }
  }
}
export function bySubject(p, from, to) {
  const out = new Map();
  for (const l of p.logs)
    if (valid(l) && l.date >= from && l.date <= to) out.set(l.sub, (out.get(l.sub) || 0) + Math.floor(l.duration));
  return p.subjects
    .map((s) => ({ s, n: out.get(s.id) || 0 }))
    .filter((x) => x.n || x.s.major)
    .sort((a, b) => b.n - a.n);
}
export function weeks(p, today, count = 6) {
  const byDay = perDay(p), monday = add(today, -dow(today));
  return Array.from({ length: count }, (_, i) => {
    const start = add(monday, -7 * (count - 1 - i));
    let studied = 0, planned = 0, kept = 0, sessions = 0;
    for (let d = start, k = 0; k < 7; k++, d = add(d, 1)) {
      studied += byDay.get(d) || 0;
      if (d > today) continue;
      for (const e of list(p, d))
        if (e.kind === "Study") {
          planned += Math.max(0, minutes(e.end) - minutes(e.start));
          sessions++;
          if (e.done) kept++;
        }
    }
    return { start, studied, planned, kept, sessions };
  });
}
export const scores = (p, sub = "") =>
  p.logs
    .filter((l) => (!sub || l.sub === sub) && mark(l.score) != null)
    .map((l) => ({ date: l.date, sub: l.sub, score: mark(l.score) }))
    .sort((a, b) => a.date.localeCompare(b.date));

// Readiness: half coverage of the programme, half marks from the last 60 days.
// Without marks there is no readiness figure, only coverage.
export function readiness(p, s, today) {
  const n = s.lessons.length;
  const coverage = n ? s.lessons.filter(finished).length / n : 0;
  const recent = scores(p, s.id).filter((x) => x.date <= today && x.date >= add(today, -60)).slice(-5);
  const average = recent.length ? recent.reduce((a, x) => a + x.score, 0) / recent.length : null;
  return {
    coverage: Math.round(coverage * 100),
    left: s.lessons.filter((l) => !finished(l)).length,
    average,
    marks: recent.length,
    value: recent.length < 2 ? null : Math.round(50 * coverage + 50 * (average / 20)),
  };
}
export const neglected = (p, today) =>
  p.subjects
    .filter((s) => s.major)
    .map((s) => {
      const last = p.logs.filter((l) => l.sub === s.id && l.date <= today).map((l) => l.date).sort().at(-1);
      return { s, days: last ? daysBetween(last, today) : null };
    })
    .filter((x) => x.days === null || x.days >= 7);
// Study sessions from the past week that were neither logged nor marked done.
export const missed = (p, today) =>
  p.events
    .filter((e) => e.kind === "Study" && !e.done && e.date < today && e.date >= add(today, -7))
    .sort((a, b) => a.date.localeCompare(b.date));

export function frequency(papers, sub) {
  const mine = papers.filter((e) => e.subject === sub), out = new Map();
  for (const e of mine)
    for (const l of e.lessons) out.set(l, [...(out.get(l) || []), e]);
  return {
    total: mine.length,
    from: Math.min(...mine.map((e) => e.year)),
    to: Math.max(...mine.map((e) => e.year)),
    rows: [...out].map(([name, list]) => ({ name, n: list.length, years: [...new Set(list.map((e) => e.year))].sort((a, b) => b - a) }))
      .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name)),
  };
}

// The climb: lessons finished with their exercises in the three main subjects.
export const camps = [0, 10, 25, 50, 75, 100];
export function climb(p) {
  const all = p.subjects.filter((s) => ["math", "pc", "svt"].includes(s.id)).flatMap((s) => s.lessons);
  const done = all.filter(finished).length, share = all.length ? (100 * done) / all.length : 0;
  const stage = camps.findLastIndex((c) => share >= c), next = camps[stage + 1];
  return { done, total: all.length, share, stage, toNext: next === undefined ? 0 : Math.ceil((next * all.length) / 100 - 1e-9) - done };
}
// The same share told as a climb of Morocco's highest peak.
export const TOUBKAL = 4167;
export const altitude = (p) => Math.round((TOUBKAL * climb(p).share) / 100);
// The last seven days in facts, and one next step taken from them.
export function recap(p, today) {
  const from = add(today, -6), byDay = perDay(p);
  const sum = (d) => Array.from({ length: 7 }, (_, i) => byDay.get(add(d, -i)) || 0).reduce((a, b) => a + b, 0);
  const logs = p.logs.filter((l) => valid(l) && l.date >= from && l.date <= today).sort((a, b) => a.date.localeCompare(b.date));
  const lessons = new Map();
  for (const l of logs) {
    const lesson = p.subjects.find((s) => s.id === l.sub)?.lessons.find((x) => x.id === l.lesson);
    if (lesson) lessons.set(lesson.id, { sub: l.sub, id: lesson.id, name: lesson.name, feel: l.confidence || lessons.get(lesson.id)?.feel });
  }
  const planned = p.events.filter((e) => e.kind === "Study" && e.date >= from && e.date <= today);
  const all = [...lessons.values()];
  return {
    minutes: sum(today),
    before: sum(add(today, -7)),
    days: new Set(logs.map((l) => l.date)).size,
    lessons: all,
    planned: planned.length,
    kept: planned.filter((e) => e.done).length,
    hard: all.find((l) => l.feel === "hard") || null,
    neglected: neglected(p, today).sort((a, b) => (b.days ?? 999) - (a.days ?? 999))[0] || null,
  };
}

// Leading =, +, - and @ would run as formulas in a spreadsheet.
const cell = (x) => '"' + String(x ?? "").replace(/^[=+\-@\t\r]/, "'$&").replaceAll('"', '""') + '"';
export function csv(p) {
  const name = (id) => p.subjects.find((s) => s.id === id)?.name || "";
  const lesson = (l) => p.subjects.find((s) => s.id === l.sub)?.lessons.find((x) => x.id === l.lesson)?.name || "";
  return "\ufeff" + [
    ["Date", "Subject", "Lesson", "Minutes", "Confidence", "Score", "Note"],
    ...[...p.logs].sort((a, b) => a.date.localeCompare(b.date))
      .map((l) => [l.date, name(l.sub), lesson(l), l.duration, l.confidence, l.score, l.note]),
  ].map((r) => r.map(cell).join(",")).join("\r\n");
}
const fold = (line) => {
  const enc = new TextEncoder();
  let out = "", size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (size + n > 74) { out += "\r\n "; size = 1; }
    out += ch;
    size += n;
  }
  return out;
};
// Floating local times: the calendar app shows the hours the student typed.
export function ics(p, today) {
  const esc = (s) => String(s).replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");
  const stamp = (d, t) => d.replaceAll("-", "") + "T" + t.replace(":", "") + "00";
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Study Alto//Planner//EN"];
  for (const e of p.events) {
    if (e.date && e.date < add(today, -30)) continue;
    const first = e.date || add(today, (e.day - dow(today) + 7) % 7);
    const title = e.title || p.subjects.find((s) => s.id === e.sub)?.name || e.kind;
    lines.push("BEGIN:VEVENT", "UID:" + esc(e.id) + "@study-alto", "DTSTAMP:" + stamp(today, "00:00") + "Z",
      "DTSTART:" + stamp(first, e.start), "DTEND:" + stamp(first, e.end), "SUMMARY:" + esc(title));
    if (!e.date) {
      lines.push("RRULE:FREQ=WEEKLY;UNTIL=20270630T235959");
      for (const d of e.except || []) lines.push("EXDATE:" + stamp(d, e.start));
    }
    // The phone's calendar rings even when Study Alto is closed.
    const before = { Study: "-PT10M", Exam: "-P1D", Deadline: "-P1D" }[e.kind];
    if (before) lines.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc(title), "TRIGGER:" + before, "END:VALARM");
    lines.push("END:VEVENT");
  }
  return [...lines, "END:VCALENDAR", ""].map(fold).join("\r\n");
}

// One finished exercise of a national paper. It is also a study log with the same id,
// so its minutes count in the week and removing it takes both away.
export function exerciseDone(p, paper, x, note) {
  const old = p.papers?.[paper.url];
  // 2.25 out of 3 counts as 15/20, so the focus areas can use it.
  const most = paper.marks?.find(([n]) => n === String(x.n))?.[1], got = parseFloat(String(x.mark ?? "").replace(",", "."));
  const score = most && got >= 0 && got <= most ? String(Math.round((2000 * got) / most) / 100) : "";
  return {
    papers: { ...p.papers, [paper.url]: { ...old, exercises: [...(old?.exercises || []), x] } },
    logs: [...p.logs, { id: x.id, date: x.date, sub: paper.subject, lesson: x.lesson, duration: x.minutes, score, confidence: "", fromPlan: false, note }],
  };
}
export function exerciseUndone(p, paper, id) {
  const old = p.papers[paper.url];
  return {
    papers: { ...p.papers, [paper.url]: { ...old, exercises: old.exercises.filter((x) => x.id !== id) } },
    logs: p.logs.filter((l) => l.id !== id),
  };
}
