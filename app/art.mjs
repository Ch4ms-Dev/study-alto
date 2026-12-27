// Picture for a lesson: which drawing in /public/art shows it best.
const by = {
  math: "limit roots inverse tangent curve sequence area log complex exp complex area family sphere sphere tree chance",
  pc: "wave wave prism flask kinetics nucleus nucleus flask flask circuit circuit circuit radio flask titration throw fall fall throw orbit flask battery orbit pendulum spring pendulum battery spring pendulum nucleus flask flask",
  svt: "cell muscle dna dna chromosome chromosome chromosome earth earth nucleus earth mountain mountain mountain mountain",
};
const first = { math: "curve", pc: "wave", svt: "dna" };
export const artFor = (sub, lesson = "") =>
  (Object.hasOwn(by, sub) && by[sub].split(" ")[lesson.startsWith(sub) ? lesson.slice(sub.length) : -1]) || first[sub] || "rest";
