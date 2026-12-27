// Shown when two devices changed the same thing in two ways. Both versions stay in the
// plan until the student chooses.
import { choose } from "./store.mjs";
import { tr } from "./i18n.mjs";
import { Modal, stages } from "./ui";

const names = {
  title: "Title", name: "Name", start: "Start", end: "End", date: "Date", sub: "Subject", lesson: "Lesson",
  stage: "Lesson status", ex: "Exercises", note: "My notes", duration: "Minutes", limit: "Daily study limit (15–240 min)", rest: "Rest after commitments in minutes",
  q: "Question", a: "Answer", what: "What went wrong?", fix: "What is the right way? (optional)", score: "Score",
};
const at = (plan, path) => path.reduce((x, k) => (Array.isArray(x) ? x.find((v) => v.id === k) : x?.[k]), plan);
const isObject = (x) => !!x && typeof x === "object";
// The thing the student would recognise: an event, a lesson, a card, or one setting.
function owner(plan, path) {
  let list = plan, end = 0;
  path.forEach((k, i) => { if (Array.isArray(list)) end = i + 1; list = Array.isArray(list) ? list.find((v) => v.id === k) : list?.[k]; });
  return end || path.length;
}
export function groups(plan) {
  const out = new Map();
  for (const c of plan.clashes || []) {
    const path = c.at.slice(0, owner(plan, c.at)), key = JSON.stringify(path);
    out.set(key, [...(out.get(key) || []), { ...c, path, now: at(plan, c.at) }]);
  }
  return [...out.values()];
}
export function settle(plan, list, other) {
  const ids = new Set(list.map((c) => c.id));
  const next = other ? list.reduce((p, c) => choose(p, c.at, c.other), plan) : plan;
  return { ...next, clashes: (next.clashes || []).filter((c) => !ids.has(c.id)) };
}

export default function Clashes({ p, update, close }) {
  const all = groups(p);
  const subject = (id) => { const s = p.subjects.find((x) => x.id === id); return s && tr(s.name); };
  const lesson = (id) => p.subjects.flatMap((s) => s.lessons).find((l) => l.id === id)?.name;
  function title(x) {
    if (!isObject(x)) return "";
    return x.title || (x.name && tr(x.name)) || x.q || x.what || [x.kind && tr(x.kind), subject(x.sub), lesson(x.lesson), x.date].filter(Boolean).join(" · ");
  }
  function show(key, x) {
    if (x === undefined) return tr("Deleted");
    if (key === "stage") return tr(stages[x] ?? String(x));
    if (key === "sub") return subject(x) || String(x);
    if (key === "lesson") return lesson(x) || tr("General practice");
    if (typeof x === "boolean") return x ? tr("Yes") : tr("No");
    if (isObject(x)) return title(x) || tr("Changed");
    return x === "" ? tr("Empty") : String(x);
  }
  const pick = (list, other) => { update((plan) => settle(plan, list, other)); if (all.length === 1) close(); };
  return (
    <Modal title={tr("Choose a version")} close={close}>
      <p>{tr("Two devices changed the same thing in different ways. Choose the one to keep.")}</p>
      {all.map((list) => {
        const { path } = list[0], thing = at(p, path) ?? list[0].other;
        const rows = (get) => list.map((c) => {
          const key = c.at.at(-1), label = c.at.length > path.length && names[key];
          return <span key={c.id} dir="auto">{label ? tr(label) + ": " : ""}{show(key, get(c))}</span>;
        });
        return (
          <fieldset className="clash" key={path.join("/")}>
            <legend dir="auto">{title(thing) || tr(names[path.at(-1)] || "Your plan")}</legend>
            <button type="button" className="white" onClick={() => pick(list, false)}><small>{tr("In your plan now")}</small>{rows((c) => c.now)}</button>
            <button type="button" className="white" onClick={() => pick(list, true)}><small>{tr("Other version")}</small>{rows((c) => c.other)}</button>
          </fieldset>
        );
      })}
    </Modal>
  );
}
