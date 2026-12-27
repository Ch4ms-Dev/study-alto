// Until version 10 some chapters were split into several lessons with our own names.
// They now follow the usual programme: the names of the 2015 cadre de référence and
// AlloSchool. The first lesson of a chapter keeps its id, so saved work still matches.

import before from "./syllabus10.json" with { type: "json" }; // the names used until version 10

// kept lesson: its parts, in order. Ids are the old lessons.
const chapters = {
  math0: { math0: "Limites", math1: "Continuité et théorème des valeurs intermédiaires", math2: "Fonction réciproque et racine n-ième" },
  math3: { math3: "Dérivabilité et tangente", math4: "Étude d’une fonction et courbe" },
  math13: { math13: "Produit scalaire, plan et sphère", math14: "Produit vectoriel" },
  math15: { math15: "Dénombrement", math16: "Probabilités et variables aléatoires" },
  pc16: { pc16: "Chute libre", pc17: "Chute verticale avec frottement" },
  pc18: { pc18: "Mouvement d’un projectile", pc19: "Particule chargée dans un champ magnétique" },
  pc24: { pc24: "Pendule élastique", pc25: "Pendules de torsion, pesant et simple" },
  pc27: { pc27: "Système solide–ressort", pc28: "Pendules de torsion et pesant" },
  svt5: { svt5: "Monohybridisme", svt6: "Dihybridisme et carte factorielle" },
  svt11: { svt11: "Subduction, obduction et collision", svt12: "Déformations tectoniques" },
  ...Object.fromEntries([
    ["Reading and vocabulary", "Giving opinions and responding", "Gerunds and infinitives", "Writing a personal description"],
    ["Reading and vocabulary", "Asking for clarification", "Modal verbs", "Writing a humorous story"],
    ["Reading and vocabulary", "Expressing purpose", "Past perfect", "Writing a report"],
    ["Reading and vocabulary", "Cause and effect", "Future simple and future perfect", "Writing a formal letter"],
    ["Reading and vocabulary", "Addition and concession", "Passive voice", "Writing a book or film review"],
    ["Reading and vocabulary", "Definitions, apologies and complaints", "Phrasal verbs", "Writing an informal letter"],
    ["Reading and vocabulary", "Asking for and giving advice", "Reported speech", "Writing about problems and solutions"],
    ["Reading and vocabulary", "Responding to news", "Prefixes and suffixes", "Writing a formal email"],
    ["Reading and vocabulary", "Expressing certainty and uncertainty", "Conditionals and wishes", "Writing about advantages and disadvantages"],
    ["Reading and vocabulary", "Expressing regret", "Relative pronouns", "Writing an argumentative essay"],
  ].map((names, u) => ["english" + 4 * u, Object.fromEntries(names.map((name, i) => ["english" + (4 * u + i), name]))])),
  ...Object.fromEntries([
    ["الشخص والهوية", "الشخص بوصفه قيمة", "الشخص بين الضرورة والحرية"],
    ["وجود الغير", "معرفة الغير", "العلاقة مع الغير"],
    ["التجربة والتجريب", "العقلانية العلمية", "معايير علمية النظريات العلمية"],
    ["الرأي والحقيقة", "معايير الحقيقة", "الحقيقة بوصفها قيمة"],
    ["مشروعية الدولة وغاياتها", "طبيعة السلطة السياسية", "الدولة بين الحق والعنف"],
    ["الحق بين الطبيعي والوضعي", "العدالة كأساس للحق", "العدالة بين الإنصاف والمساواة"],
    ["الواجب والإكراه", "الوعي الأخلاقي", "الواجب والمجتمع"],
    ["الحرية والحتمية", "الحرية والإرادة", "الحرية والقانون"],
    ["منهجية تحليل النص الفلسفي", "منهجية تحليل القولة", "منهجية السؤال المفتوح"],
  ].map((names, u) => ["philosophy" + 3 * u, Object.fromEntries(names.map((name, i) => ["philosophy" + (3 * u + i), name]))])),
  french8: { french8: "Voltaire et le conte philosophique", french9: "Personnages et thèmes" },
  french10: { french10: "Mohammed Khaïr-Eddine et le roman maghrébin", french11: "Intrigue et personnages" },
  french12: { french12: "Balzac et le roman réaliste", french13: "Intrigue et personnages" },
};
const into = Object.fromEntries(Object.entries(chapters).flatMap(([id, parts]) => Object.keys(parts).filter((x) => x !== id).map((x) => [x, id])));
export const kept = (id) => (Object.hasOwn(into, id) ? into[id] : id);
// The parts of a chapter as [old id, name]; empty for a lesson that was never split.
export const partsOf = (id) => (Object.hasOwn(chapters, id) ? Object.entries(chapters[id]) : []);

// How many ready-made cards come before those of an old lesson in its chapter.
const cardsBefore = { math1: 4, math2: 8, math4: 4, math14: 4, math16: 4, pc17: 4, pc19: 4, pc25: 4, pc28: 4, svt6: 4, svt12: 4 };
const cardId = (id) => {
  const m = /^sheet:([a-z]+\d+):(\d+)$/.exec(id);
  return m && Object.hasOwn(cardsBefore, m[1]) ? `sheet:${into[m[1]]}:${cardsBefore[m[1]] + +m[2]}` : id;
};

// One summary per chapter. The parts stay separate so the page can show each one.
export function chapterSheets(sheets) {
  const out = {};
  for (const [id, sheet] of Object.entries(sheets)) {
    if (kept(id) !== id) continue;
    const parts = partsOf(id).map(([x, name]) => ({ name, ...sheets[x] }));
    out[id] = parts.length < 2 ? sheet : {
      points: parts.flatMap((x) => x.points),
      method: parts.flatMap((x) => x.method),
      trick: parts.map((x) => x.trick).join(" "),
      trap: parts.map((x) => x.trap).join(" "),
      cards: parts.flatMap((x) => x.cards),
      parts,
    };
  }
  return out;
}

const unique = (list, key = (x) => x) => [...new Map(list.map((x) => [key(x), x]).reverse()).values()].reverse();
const number = (id) => +/\d+$/.exec(id)[0];

// Several old lessons become one. Nothing is thrown away: the notes are put
// together and the old lessons stay in "was". Finished means every part was finished.
function join(id, name, group) {
  const first = group.find((l) => l.id === id) || group[0];
  const own = group.find(typed);
  const rest = group.filter((l) => l !== first);
  if (!rest.length && first.id === id) return named(first, name);
  const note = unique(group.map((l) => l.note).filter(Boolean)).join("\n\n");
  return {
    ...first,
    id,
    name: own ? own.name : name,
    original: name,
    stage: group.every((l) => l.stage === 2) ? 2 : group.some((l) => l.stage) ? 1 : 0,
    ex: group.every((l) => l.ex),
    ...(note ? { note } : {}),
    was: unique([...(first.was || []), ...group.map(({ was, ...l }) => l)], (l) => l.id),
  };
}
// A name the student typed stays. The oldest plans have no "original" to compare with.
function typed(l) {
  const [, sub, n] = /^(\D+)(\d+)$/.exec(l.id);
  return l.name !== (l.original || before[sub]?.[n]);
}
const named = (l, name) => (l.original === name ? l : { ...l, name: typed(l) ? l.name : name, original: name });

// Brings a saved plan to the current programme. Safe to run on any plan, any number
// of times: a plan that is already up to date comes back unchanged.
export function upgrade(plan, course) {
  if (!Array.isArray(plan?.subjects)) return plan;
  const subjects = plan.subjects.map((s) => {
    const names = Object.hasOwn(course, s.id) ? course[s.id] : null;
    if (!names || !Array.isArray(s.lessons)) return s;
    const groups = new Map();
    for (const l of s.lessons) groups.set(kept(l.id), [...(groups.get(kept(l.id)) || []), l]);
    let lessons = [...groups].map(([id, group]) => (Object.hasOwn(names, id) ? join(id, names[id], group) : group[0]));
    if (lessons.length === s.lessons.length && lessons.every((l, i) => l === s.lessons[i])) return s;
    // The programme's order replaces the old one, but not an order the student chose.
    const ours = lessons.filter((l) => Object.hasOwn(names, l.id));
    if (ours.every((l, i) => !i || number(ours[i - 1].id) < number(l.id))) {
      const order = Object.keys(names), sorted = ours.slice().sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      lessons = lessons.map((l) => (Object.hasOwn(names, l.id) ? sorted.shift() : l));
    }
    return { ...s, lessons };
  });
  const moved = (x) => x && typeof x === "object" && Object.hasOwn(into, x.lesson ?? "");
  const move = (list) => (Array.isArray(list) && list.some(moved) ? list.map((x) => (moved(x) ? { ...x, lesson: into[x.lesson] } : x)) : list);
  const next = { ...plan, subjects };
  for (const k of ["logs", "mistakes", "files"]) if (plan[k]) next[k] = move(plan[k]);
  if (Array.isArray(plan.cards) && plan.cards.some((c) => moved(c) || cardId(String(c.id)) !== String(c.id)))
    next.cards = unique(move(plan.cards).map((c) => (typeof c.id === "string" ? { ...c, id: cardId(c.id) } : c)), (c) => c.id);
  if (Array.isArray(plan.events)) {
    const old = (e) => Array.isArray(e.lessons) && e.lessons.some((x) => Object.hasOwn(into, x));
    next.events = move(plan.events);
    if (next.events.some(old)) next.events = next.events.map((e) => (old(e) ? { ...e, lessons: [...new Set(e.lessons.map(kept))] } : e));
  }
  if (plan.classAt && Object.values(plan.classAt).some((x) => kept(x) !== x))
    next.classAt = Object.fromEntries(Object.entries(plan.classAt).map(([k, x]) => [k, kept(x)]));
  if (plan.decks && Object.keys(plan.decks).some((x) => kept(x) !== x)) {
    // A chapter counts as added only when the cards of all its parts were.
    next.decks = Object.fromEntries(Object.entries(plan.decks).filter(([x]) => kept(x) === x && partsOf(x).every(([y]) => plan.decks[y] || !Object.hasOwn(cardsBefore, y))));
  }
  return Object.keys(next).every((k) => next[k] === plan[k] || (k === "subjects" && subjects.every((s, i) => s === plan.subjects[i]))) ? plan : next;
}
