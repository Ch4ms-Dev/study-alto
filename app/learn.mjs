// Questions for the quiz and the matching game, built from the lesson cards.
export function shuffle(list, random = Math.random) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// The lesson's own cards first, then cards from lessons already started:
// mixing old and new topics is better practice than repeating one.
export function pool(sheets, subject, lesson, size, random) {
  const of = (id) => (sheets[id]?.cards || []).map(([q, a], i) => ({ q, a, lesson: id, n: i }));
  const others = subject.lessons.filter((l) => l.id !== lesson && l.stage > 0).flatMap((l) => of(l.id));
  const rest = subject.lessons.filter((l) => l.id !== lesson && !l.stage).flatMap((l) => of(l.id));
  const seen = new Set();
  return [...of(lesson), ...shuffle(others, random), ...rest]
    .filter((c) => !seen.has(c.a) && seen.add(c.a))
    .slice(0, size);
}
// Nearest lessons first, so the wrong answers are believable.
function nearest(sheets, subject, id) {
  const place = (x) => subject.lessons.findIndex((l) => l.id === x);
  return subject.lessons
    .slice()
    .sort((x, y) => Math.abs(place(x.id) - place(id)) - Math.abs(place(y.id) - place(id)))
    .flatMap((l) => (sheets[l.id]?.cards || []).map((c) => c[1]));
}
export function quiz(sheets, subject, lesson, random) {
  return pool(sheets, subject, lesson, 6, random).map((c) => withOptions(c, nearest(sheets, subject, c.lesson), random));
}
const formula = (x) => x.includes("$");
function withOptions(c, near, random) {
  // Wrong answers look like the right one: a formula with formulas, similar length.
  const wrong = [...new Set(near)]
    .filter((a) => a !== c.a)
    .slice(0, 14)
    .sort((x, y) => (formula(x) !== formula(c.a)) - (formula(y) !== formula(c.a)) || Math.abs(x.length - c.a.length) - Math.abs(y.length - c.a.length))
    .slice(0, 5);
  return { ...c, options: shuffle([c.a, ...shuffle(wrong, random).slice(0, 3)], random) };
}
// Questions from many lessons in one round: choosing the method is part of the work.
export function mixed(sheets, lessons, size, random) {
  const rows = shuffle(lessons.filter(({ l }) => sheets[l.id]), random)
    .map(({ s, l }) => ({ s, l, cards: shuffle(sheets[l.id].cards.map(([q, a], n) => ({ q, a, n })), random) }));
  const out = [], seen = new Set();
  for (let i = 0; out.length < size && rows.some((r) => r.cards[i]); i++)
    for (const { s, l, cards } of rows) {
      const c = cards[i];
      if (!c || out.length >= size || seen.has(c.a)) continue;
      seen.add(c.a);
      out.push(withOptions({ ...c, lesson: l.id, sub: s.id, name: l.name }, nearest(sheets, s, l.id), random));
    }
  return out;
}
// French words reduced to a comparable stem: no accents, no plural, first 7 letters.
const stems = (t) => new Set(t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/\\[a-z]+/g, " ").match(/[a-z]{3,}/g)?.map((w) => w.replace(/[sx]$/, "").slice(0, 7)) || []);
const common = stems("les des une dans avec pour que qui est sont calculer calcule déterminer montrer donner donne exercice question partie valeur suivant suivante soit cette comment pourquoi quel quelle quels quelles explique expliquer définition définir entre sous par sur aux deux trois fonction the what how why explain calculate find and with from this that exercise");
// The lesson a question is about: rare shared words count more than frequent ones.
// The chosen lesson wins only when it fits nearly as well as the best one.
export function topic(subjects, sheets, query, chosen) {
  const docs = subjects.flatMap((s) => s.lessons.filter((l) => sheets[l.id]).map((l) => {
    const x = sheets[l.id];
    return { s, l, title: stems([l.name, ...(x.parts || []).map((y) => y.name)].join(" ")), text: stems([l.name, ...(x.parts || []).map((y) => y.name), ...x.points, ...x.method, x.trick, x.trap, ...x.cards.flat()].join(" ")) };
  }));
  const asked = [...stems(query)].filter((w) => !common.has(w));
  const weight = (w) => Math.log(docs.length / (docs.filter((d) => d.text.has(w)).length || docs.length));
  for (const d of docs) d.score = asked.reduce((n, w) => n + (d.text.has(w) ? weight(w) * (d.title.has(w) ? 2 : 1) : 0), 0);
  const mine = docs.find((d) => d.l.id === chosen);
  const top = (list) => list.reduce((a, b) => (b.score > a.score ? b : a));
  let best = top(docs);
  // Some topics are taught in two subjects: the open one wins if it fits at least half as well.
  const here = mine && top(docs.filter((d) => d.s === mine.s));
  if (here && here.score >= best.score / 2) best = here;
  if (mine && /le[cç]on|cours|lesson|r[ée]sum[ée]|summary|الدرس/i.test(query) && best.score < 4) return mine;
  // One ordinary word in common is a coincidence, not a topic.
  const shared = asked.filter((w) => best.text.has(w));
  if (best.score < 2 || (shared.length < 2 && asked.length > 2 && !shared.some((w) => best.title.has(w)))) return null;
  return mine && mine.score >= best.score * 0.7 ? mine : best;
}
// The part of a chapter a question is about, or null when it is not clear.
export function partFor(sheet, query) {
  if (!sheet.parts) return sheet;
  const found = topic([{ lessons: sheet.parts.map((x, i) => ({ id: String(i), name: x.name })) }], Object.fromEntries(sheet.parts.map((x, i) => [i, x])), query);
  return found ? sheet.parts[+found.l.id] : null;
}
