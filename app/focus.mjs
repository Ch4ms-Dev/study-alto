// Focus timer state. Only timestamps are stored, so it stays right in a
// background tab, after a refresh and after the phone sleeps.
// "rounds" > 1 runs focus and break by itself; it stops after the last round.
export const start = (o, now) => ({ ...o, rounds: o.rounds || 1, round: 1, total: 0, phase: "focus", spent: 0, since: now, log: o.log || crypto.randomUUID() });
const LONG = 15;
const restOf = (t) => (t.rounds > 1 && t.round % 4 === 0 ? Math.max(LONG, t.rest) : t.rest);
export const length = (t) => (t.phase === "focus" ? t.focus : restOf(t)) * 60000;
export const elapsed = (t, now) => Math.min(length(t), t.spent + (t.since != null ? Math.max(0, now - t.since) : 0));
export const left = (t, now) => length(t) - elapsed(t, now);
export const over = (t, now) => left(t, now) <= 0;
export const pause = (t, now) => ({ ...t, spent: elapsed(t, now), since: null });
export const resume = (t, now) => ({ ...t, since: now });
export const rest = (t, now) => ({ ...t, total: (t.total || 0) + (t.phase === "focus" ? elapsed(t, now) : 0), phase: "rest", spent: 0, since: now });
export const studied = (t, now) => Math.round(((t.total || 0) + (t.phase === "focus" ? elapsed(t, now) : 0)) / 60000);
// Moves through every phase that ended while the phone was asleep.
export function advance(t, now) {
  while (t.rounds > 1 && t.since != null && over(t, now)) {
    if (t.phase === "focus" && t.round >= t.rounds) break;
    const at = t.since + length(t) - t.spent;
    t = t.phase === "focus" ? rest(t, at) : { ...t, phase: "focus", round: t.round + 1, spent: 0, since: at };
  }
  return t;
}
export const clock = (ms) => {
  const s = Math.ceil(ms / 1000);
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
};
