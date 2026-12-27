import { locale, tr } from "./i18n.mjs";
import { standing, finished } from "./pacing.mjs";
export const uid = () => crypto.randomUUID();
export const iso = (d) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
export const date = (s) => new Date(s + "T12:00:00");
export function add(s, n) {
  const d = date(s);
  d.setDate(d.getDate() + n);
  return iso(d);
}
export const dow = (s) => (date(s).getDay() + 6) % 7;
export const minutes = (s) =>
  Number(s.split(":")[0]) * 60 + Number(s.split(":")[1]);
export const time = (n) =>
  String(Math.floor(n / 60)).padStart(2, "0") +
  ":" +
  String(n % 60).padStart(2, "0");
export const dur = (n) =>
  (Math.floor(n / 60) ? tr("{0}h", Math.floor(n / 60)) + " " : "") +
  (n % 60 ? tr("{0} min", n % 60) : "");
export const pct = (l) => l.stage * 35 + (l.ex ? 30 : 0);
export const total = (ls) =>
  Math.round((10 * ls.reduce((a, l) => a + pct(l), 0)) / (ls.length || 1)) / 10;
export function seed(course) {
  const subjects = [
    "Mathematics",
    "Physics & Chemistry",
    "SVT",
    "English",
    "Philosophy",
    "Arabic",
    "French",
    "Islamic Education",
    "Sport",
  ].map((name, i) => {
    const id = [
      "math",
      "pc",
      "svt",
      "english",
      "philosophy",
      "arabic",
      "french",
      "islam",
      "sport",
    ][i];
    return {
      id,
      name,
      major: i < 3,
      color: i % 6,
      lessons: Object.entries(course[id] || {}).map(([id, name]) => ({
        name,
        original: name,
        id,
        stage: 0,
        ex: false,
      })),
    };
  });
  const events = [];
  return {
    subjects,
    events,
    logs: [],
    files: [],
    skips: [],
    name: "",
    early: "09:00",
    late: "21:00",
    limit: 90,
    rest: 45,
  };
}
export function list(p, d) {
  return p.events
    .filter((e) =>
      e.date ? e.date === d : e.day === dow(d) && !e.except?.includes(d),
    )
    .sort((a, b) => a.start.localeCompare(b.start));
}
export const includesSub = (e, s) =>
  e.sub === s || e.parts?.some((x) => x.sub === s);
export function conflict(p, e) {
  const inside = (a, b) =>
    a.kind === "School" &&
    ["Exam", "Deadline"].includes(b.kind) &&
    a.start <= b.start &&
    a.end >= b.end;
  return p.events.find(
    (x) =>
      x.id !== e.id &&
      !(e.date && x.except?.includes(e.date)) &&
      !(x.date && e.except?.includes(x.date)) &&
      !inside(x, e) &&
      !inside(e, x) &&
      x.start < e.end &&
      x.end > e.start &&
      (e.date
        ? x.date
          ? e.date === x.date
          : dow(e.date) === x.day
        : x.date
          ? dow(x.date) === e.day
          : x.day === e.day),
  );
}
export const weights = { math: 7, pc: 7, svt: 5, english: 2, philosophy: 2 };
export function mark(x) {
  if (x == null || String(x).trim() === "") return null;
  const v = Number(String(x).replace(",", "."));
  return Number.isFinite(v) && v >= 0 && v <= 20 ? v : null;
}
export function calculate(g) {
  const entries = Object.entries(weights).filter(([k]) => mark(g[k]) != null);
  const weight = entries.reduce((n, [k, w]) => n + w, 0);
  const national =
    weight === 23
      ? entries.reduce((n, [k, w]) => n + w * mark(g[k]), 0) / weight
      : null;
  const base =
    mark(g.regional) != null && mark(g.school) != null
      ? (mark(g.regional) + mark(g.school)) / 4
      : null;
  return {
    national,
    weight,
    overall: national != null && base != null ? base + national / 2 : null,
    needed:
      base != null && mark(g.target) != null
        ? (mark(g.target) - base) * 2
        : null,
  };
}
// Use recent evidence for a specific lesson. A later strong check replaces an earlier difficulty.
export function weaknesses(p, d) {
  const flags = [];
  for (const s of p.subjects) {
    const records = p.logs
      .filter((l) => l.sub === s.id && l.date <= d)
      .reverse()
      .sort((a, b) => b.date.localeCompare(a.date));
    for (const l of [...s.lessons, { id: "", name: s.name }]) {
      const logs = records.filter((x) => (x.lesson || "") === l.id);
      const last = logs.find((x) => x.confidence || mark(x.score) != null);
      const reasons = [];
      let severity = 0;
      if (last && last.date >= add(d, -42)) {
        const score = mark(last.score);
        if (score !== null && score < 12) {
          severity += score < 10 ? 6 : 3;
          reasons.push(tr("Last practice score was {0}/20", score));
        }
        if (last.confidence === "hard") {
          severity += 5;
          reasons.push(tr("You marked this as difficult"));
        }
        if (last.confidence === "unsure") {
          severity += 2;
          reasons.push(tr("You were unsure at check-in"));
        }
      }
      if (l.stage === 1 && logs.length >= 2) {
        severity += 2;
        reasons.push(tr("Still in progress after {0} sessions", logs.length));
      }
      if (l.stage === 2 && !l.ex) {
        severity += 1;
        reasons.push(tr("Exercises are still open"));
      }
      if (severity)
        flags.push({
          s,
          l,
          severity,
          reason: reasons.join(". ") + ".",
          last: logs[0]?.date,
        });
    }
  }
  return flags.sort((a, b) => b.severity - a.severity);
}
export function energy(p, d) {
  return p.energy?.[d] || "Normal";
}
export function dayBudget(p, d) {
  const busy = list(p, d);
  const load = busy
    .filter(
      (e) =>
        e.kind !== "Study" &&
        !busy.some(
          (b) =>
            b.kind === "School" &&
            b !== e &&
            b.start <= e.start &&
            b.end >= e.end,
        ),
    )
    .reduce(
      (a, b) => a + minutes(b.end) - minutes(b.start) - (b.tentative ? 30 : 0),
      0,
    );
  const level = energy(p, d),
    low = level === "Low",
    high = level === "High";

  const work = busy.filter((e) => e.kind === "Study");
  const logs = p.logs.filter((l) => l.date <= d && l.date >= add(d, -13));
  // The saved ceiling is unchanged. Long schedules still reserve recovery time.
  const extended = p.limit > 90;
  const cap = Math.min(
    p.limit,
    low
      ? 20
      : load >= 480
        ? 25
        : load >= 360
          ? extended
            ? high
              ? 150
              : 120
            : high
              ? 75
              : 60
          : load >= 240
            ? extended
              ? high
                ? 180
                : 150
              : high
                ? 100
                : 80
            : 240,
  );
  const used =
    work
      .filter((e) => !logs.some((l) => l.id === e.logId && l.date === d))
      .reduce((n, e) => n + minutes(e.end) - minutes(e.start), 0) +
    logs.filter((l) => l.date === d).reduce((a, l) => a + l.duration, 0);
  return {
    busy,
    logs,
    work,
    load,
    low,
    high,
    cap,
    used,
    remaining: Math.max(0, cap - used),
  };
}
export function suggest(p, d, now = new Date(), target = null) {
  if (d < iso(now)) return [];
  const { busy, logs, work, load, low, high, remaining } = dayBudget(p, d);
  const tomorrow = list(p, add(d, 1)),
    flags = weaknesses(p, d);
  let budget = remaining;
  const ranked = [];
  for (const s of p.subjects) {
    const id = s.id;
    if (target && id !== target.sub) continue;
    if (p.skips.includes(d + id) || work.some((e) => e.sub === id)) continue;
    const due = p.events
      .filter(
        (e) =>
          e.sub === id &&
          e.date >= d &&
          e.date <= add(d, 30) &&
          ["Exam", "Deadline"].includes(e.kind) &&
          !e.done,
      )
      .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))[0];
    const next = tomorrow.find((e) => includesSub(e, id));
    const extra = busy.find((e) => e.kind === "Extra class" && e.sub === id);
    const flag = flags.find((x) => x.s.id === id);
    const unfinished = s.lessons.filter(
      (l) => l.stage === 1 || (l.stage === 2 && !l.ex),
    );
    const recentLessons = [...p.events.filter((e) => e.kind === "Study"), ...p.logs]
      .filter((e) => e.date >= add(d, -2) && e.date < d)
      .map((e) => e.lesson);
    const fresh = (l) => l && !recentLessons.includes(l.id);
    const pace = standing(p, s, d);
    // Keep up with the class first, then close what was started, then the oldest gap.
    const behind = [
      ...(pace?.current && !finished(pace.current) ? [pace.current] : []),
      ...unfinished,
      ...(pace?.gaps || []),
    ];
    let lesson =
      (flag?.l.id ? flag.l : null) || behind.find(fresh) || behind[0];
    if (
      !target &&
      !flag &&
      !s.major &&
      !due &&
      !lesson &&
      (!next || id === "sport")
    )
      continue;
    if (extra && !due) continue;
    const recent = [
      ...logs.filter((l) => l.sub === id),
      ...p.events.filter(
        (e) =>
          e.sub === id &&
          e.kind === "Study" &&
          e.date < d &&
          e.date >= add(d, -13) &&
          (e.done || e.date >= iso(now)),
      ),
    ].sort((a, b) => b.date.localeCompare(a.date));
    const last = recent[0],
      days = last ? Math.round((date(d) - date(last.date)) / 86400000) : 14;
    if (days === 0) continue;
    const left = due ? Math.round((date(due.date) - date(d)) / 86400000) : 99;
    const yesterday = list(p, add(d, -1)).some(
      (e) => ["School", "Extra class"].includes(e.kind) && includesSub(e, id),
    );
    // Count separate study dates once, even if a planned session has a log too.
    const recalls = s.lessons
      .map((l) => {
        const dates = [
          ...new Set(
            recent.filter((e) => e.lesson === l.id).map((e) => e.date),
          ),
        ];
        if (!dates.length) return null;
        const elapsed = Math.round((date(d) - date(dates[0])) / 86400000);
        const gap = dates.length === 1 ? 2 : dates.length === 2 ? 4 : 7;
        return elapsed >= gap ? { l, elapsed } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.elapsed - a.elapsed);
    const recall = recalls.find((x) => x.l.id === lesson?.id) || recalls[0];
    if (!target && days === 1 && left > 1 && !yesterday) continue;
    if (
      !target &&
      !due &&
      !recall &&
      busy.some(
        (e) => ["School", "Extra class"].includes(e.kind) && includesSub(e, id),
      ) &&
      !flag
    )
      continue;
    const score =
      (yesterday ? 15 : 0) +
      (recall ? 20 : 0) +
      Math.min(25, (flag?.severity || 0) * 4) +
      (s.major ? 18 : 0) +
      (next ? 10 : 0) +
      (lesson ? 8 : 0) +
      (due ? Math.max(7, 53 - left * 4) : 0) +
      Math.min(days, 7) * 2 -
      (days <= 1 ? 17 : 0) +
      (100 - total(s.lessons)) / 25 -
      (busy.some((e) => includesSub(e, id)) ? 4 : 0);
    if (recall && (!flag || flag.l.id === recall.l.id)) lesson = recall.l;
    const revisit = recall && lesson === recall.l && !due;
    let reason = due
      ? tr("{0} is on {1}.", due.title || tr(due.kind), date(due.date).toLocaleDateString(locale(), {
            day: "numeric",
            month: "short",
          })) + " "
      : next
        ? tr("You have {0} on {1}.", tr(s.name), date(add(d, 1)).toLocaleDateString(locale(), { weekday: "long" })) + " "
        : "";
    if (revisit)
      reason +=
        tr("Spaced review after {0} days. Try recalling it first, then check your notes.", recall.elapsed) + " ";
    else if (yesterday && !due)
      reason += tr("Revisit yesterday’s class after a night’s sleep. ");
    else if (flag && !due) reason += flag.reason + " ";
    else if (lesson && !due)
      reason +=
        lesson.stage === 1
          ? tr("You started this lesson but haven’t finished it. ")
          : lesson.stage === 2
          ? tr("The lesson is done, but exercises are still open. ")
          : lesson === pace?.current
            ? (pace.chosen ? tr("Your class is on this lesson. ") : tr("The estimated schedule suggests this lesson. "))
            : tr("This earlier lesson is still open. ");
    if (last)
      reason +=
        tr(
          last.kind && !last.done
            ? "Another session is planned for {0}."
            : "Last logged on {0}.",
          date(last.date).toLocaleDateString(locale(), {
            day: "numeric",
            month: "short",
          }),
        ) + " ";
    else if (!lesson)
      reason += busy.some((e) => includesSub(e, id))
        ? tr("Return to a topic from an earlier class. ")
        : s.major
          ? tr("You haven’t logged this subject in two weeks. ")
          : tr("No recent study logged. ");
    if (!low && load >= 480)
      reason +=
        tr("A short session is enough after {0} of commitments.", dur(load).trim());
    else if (!low && load >= 360)
      reason += tr("Your school day is already {0}.", dur(load).trim());
    const topic =
      lesson?.name ||
      logs
        .filter((l) => l.sub === id && !l.fromPlan)
        .sort((a, b) => b.date.localeCompare(a.date))[0]
        ?.note?.slice(0, 120);
    let title = due
      ? tr(
          due.kind === "Deadline" ? "Work on {0}" : "Prepare for {0}",
          due.title || tr(s.name) + " " + tr(due.kind).toLowerCase(),
        )
      : flag?.severity >= 2
        ? tr("Review {0}", topic || tr(s.name))
        : lesson
          ? tr(["Start {0}", "Finish {0}", "Practise {0}"][lesson.stage], topic)
          : topic
            ? tr("Recall and check {0}", topic)
            : {
                math: tr("Retry two problems without notes"),
                pc: tr("Recall the formulas and solve one problem"),
                svt: tr("Redraw a diagram from memory"),
              }[id] || tr("Recall the last lesson, then check your notes");
    if (revisit) title = tr("Recall and check {0}", topic);
    if (low) {
      title = due
        ? tr("List three key points for {0}", due.title || tr(s.name))
        : tr("Recall three key ideas from {0}", topic || tr(s.name));
      reason =
        reason +
        (load >= 360
          ? tr("After {0} of commitments, stop after this review.", dur(load).trim())
          : tr("Leave the rest of the day free to recharge."));
    } else if (high) {
      title = due
        ? tr("{0} · timed practice", title)
        : tr("Try a timed exercise on {0}", topic || tr(s.name));
      reason =
        tr("High energy today. Try it unaided, then correct your work. {0}", reason);
    }
    ranked.push({
      sub: id,
      title,
      score,
      reason,
      due,
      lesson: due ? undefined : lesson?.id,
    });
  }
  let start =
    Math.ceil(
      Math.max(
        minutes(p.early),
        d === iso(now) ? now.getHours() * 60 + now.getMinutes() + 10 : 0,
      ) / 5,
    ) * 5;
  const out = [];
  for (const r of ranked.sort((a, b) => b.score - a.score)) {
    if (budget < 15 || (low && out.length)) break;
    const end = Math.min(
      minutes(p.late),
      r.due?.date === d ? minutes(r.due.start) - 20 : 1440,
    );
    let t =
      load >= 480
        ? Math.max(
            start,
            ...busy
              .filter((x) => x.kind === "Extra class")
              .map((x) => minutes(x.end) + p.rest),
          )
        : start;
    while (t + 15 <= end) {
      const b = busy.find(
        (e) =>
          minutes(e.end) + (e.kind === "Study" ? 15 : p.rest) > t &&
          minutes(e.start) - 20 < t + 15,
      );
      if (b) {
        t = minutes(b.end) + (b.kind === "Study" ? 15 : p.rest);
        continue;
      }
      const next = busy.find((e) => minutes(e.start) > t);
      const len =
        Math.floor(
          Math.min(
            budget,
            low
              ? 20
              : !target && p.limit > 90
                ? 60
                : high
                  ? 45
                  : load >= 360
                    ? 30
                    : 45,
            end - t,
            next ? minutes(next.start) - 20 - t : 1440,
          ) / 5,
        ) * 5;
      if (len < 15) {
        t += 5;
        continue;
      }
      out.push({
        kind: "Study",
        date: d,
        sub: r.sub,
        start: time(t),
        end: time(t + len),
        title: r.title,
        reason: r.reason,
        lesson: r.lesson,
      });
      start = t + len + (out.length % 2 === 0 ? 30 : 15);
      budget -= len;
      break;
    }
  }
  return out;
}
export function week(p, d, now = new Date()) {
  let events = p.events.slice(),
    out = [];
  for (let i = 0; i < 7; i++) {
    const options = suggest({ ...p, events }, add(d, i), now);
    events.push(...options);
    out.push(...options);
  }
  return out;
}
// Compare all subsets of at most seven available dates. Prefer the full budget,
// then balanced sessions 15–30 minutes long with gaps between dates.
export function spaced(p, d, target, now = new Date()) {
  const { sub, lesson, budget } = target;
  const subject = p.subjects.find((s) => s.id === sub);
  if (!subject || !Number.isInteger(budget) || budget < 30 || budget % 5 !== 0)
    return [];
  const topic =
    subject.lessons.find((l) => l.id === lesson)?.name || subject.name;
  const due = p.events
    .filter(
      (e) =>
        e.sub === sub &&
        !e.done &&
        ["Exam", "Deadline"].includes(e.kind) &&
        e.date >= iso(now),
    )
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  const slots = [];
  for (let i = 0; i < 7; i++) {
    const day = add(d, i);
    if (due && day >= due.date) break;
    const candidate = suggest(p, day, now, target)[0];
    if (candidate)
      slots.push({
        i,
        candidate,
        cap: minutes(candidate.end) - minutes(candidate.start),
      });
  }
  let best = [],
    rank = -Infinity;
  for (let mask = 1; mask < 2 ** slots.length; mask++) {
    const days = slots.filter((_, i) => mask & (1 << i));
    const n = days.length;
    if (n * 15 > budget) continue;
    const amount = Math.min(
      budget,
      days.reduce((sum, x) => sum + x.cap, 0),
    );
    const gaps = days.slice(1).map((x, i) => x.i - days[i].i);
    const value =
      amount * 1000 -
      100 * Math.abs(n - Math.max(2, Math.ceil(budget / 30))) +
      10 * Math.min(3, ...gaps) +
      gaps.reduce((a, g) => a + Math.min(g, 3), 0) -
      days[0].i;
    if (value <= rank) continue;
    rank = value;
    const lengths = days.map(() => 15);
    for (let left = amount - 15 * n; left > 0; left -= 5) {
      const k = lengths.reduce(
        (k, v, i) => (v < days[i].cap && (k < 0 || v < lengths[k]) ? i : k),
        -1,
      );
      lengths[k] += 5;
    }
    best = days.map(({ candidate: c }, i) => ({
      ...c,
      end: time(minutes(c.start) + lengths[i]),
      lesson: lesson || undefined,
      title:
        (energy(p, c.date) === "Low"
          ? tr("Recall three ideas from ")
          : i === 0
            ? tr("Practise ")
            : i % 2
              ? tr("Recall without notes · ")
              : tr("Retry missed questions · ")) + topic,
      reason:
        tr("Session {0} of {1} · {2} min. {3} {4} Energy: {5}.", i + 1, n, lengths[i], i
          ? tr("Days since the previous session: {0}.", gaps[i - 1])
          : tr("Start early and check your work. "), due
          ? tr("Finish before {0} on {1}.", due.title || tr(due.kind), due.date)
          : "", tr(energy(p, c.date))).replace(/\s+/g, " "),
    }));
  }
  return best;
}
