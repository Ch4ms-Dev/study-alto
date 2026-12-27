import { planProblem } from "./plan.mjs";
// Three-way merge of saved plans, so two devices can edit without losing work.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const isObject = (x) => x && typeof x === "object" && !Array.isArray(x);
const keyed = (a) => Array.isArray(a) && a.every((x) => isObject(x) && x.id != null);
const simple = (a) => Array.isArray(a) && a.every((x) => typeof x !== "object");

// Nobody needs to be asked about these: the look, dates of automatic work, and
// a flashcard's next date. This device's value wins.
const quiet = (at) =>
  ["theme", "plain", "hidden", "recapped", "restarted", "decks", "clashes"].includes(at[0]) ||
  (at[0] === "cards" && ["ease", "reps", "gap", "lapses", "seen", "due"].includes(at[2]));

// clashes collects { at, other }: the place of each double edit and the version not kept.
export function merge(base, mine, theirs, clashes, at = []) {
  if (same(mine, theirs) || same(mine, base)) return theirs;
  if (same(theirs, base)) return mine;
  if (isObject(mine) && isObject(theirs)) {
    const from = isObject(base) ? base : {};
    const out = {};
    for (const k of new Set([...Object.keys(theirs), ...Object.keys(mine)])) {
      const v = merge(from[k], mine[k], theirs[k], clashes, [...at, k]);
      if (v !== undefined) out[k] = v;
    }
    return out;
  }
  if (keyed(mine) && keyed(theirs)) {
    const from = new Map((keyed(base) ? base : []).map((x) => [x.id, x]));
    const left = new Map(mine.map((x) => [x.id, x]));
    const right = new Map(theirs.map((x) => [x.id, x]));
    // shortcut: when both sides changed a list, the other device's order wins.
    return [...right.keys(), ...[...left.keys()].filter((id) => !right.has(id))]
      .map((id) => merge(from.get(id), left.get(id), right.get(id), clashes, [...at, id]))
      .filter((x) => x !== undefined);
  }
  if (simple(mine) && simple(theirs)) {
    const from = new Set(simple(base) ? base : []);
    return [...new Set([...theirs, ...mine])].filter(
      (x) => !from.has(x) || (mine.includes(x) && theirs.includes(x)),
    );
  }
  // An edit beats a deletion; two different edits keep this device's version.
  const kept = mine === undefined ? theirs : mine;
  if (clashes && !quiet(at)) clashes.push({ at, other: kept === mine ? theirs : mine });
  return kept;
}

// Puts the version a student chose back at its place in the plan.
export function choose(plan, [key, ...rest], value) {
  if (Array.isArray(plan)) {
    const n = plan.findIndex((x) => x.id === key);
    if (!rest.length && value === undefined) return plan.filter((x) => x.id !== key);
    if (n < 0) return rest.length ? plan : [...plan, value];
    return plan.map((x, i) => (i !== n ? x : rest.length ? choose(x, rest, value) : value));
  }
  if (!isObject(plan) || (rest.length && plan[key] === undefined)) return plan;
  return { ...plan, [key]: rest.length ? choose(plan[key], rest, value) : value };
}

const VERSION = 1; // files without a version are from before versions existed
export const backup = (plan) => JSON.stringify({ app: "study-alto", version: VERSION, saved: new Date().toISOString(), plan });
// Returns the plan, or which part of the file is wrong.
export function readBackup(text) {
  let file;
  try {
    file = JSON.parse(text);
  } catch {
    return { problem: "file" };
  }
  if (file?.app !== "study-alto") return { problem: "file" };
  if (file.version !== undefined && file.version !== VERSION) return { problem: "version" };
  const problem = planProblem(file.plan, true);
  return problem ? { problem } : { plan: file.plan };
}
