// Flashcards. Scheduling follows SM-2 (P. A. Woźniak, 1990) with four answers.
import { add, uid } from "./engine.mjs";
export const answers = ["Again", "Hard", "Good", "Easy"];
const quality = [1, 3, 4, 5];
export const MAX_CARDS = 1500;

export function schedule(card, answer, today) {
  const q = quality[answer];
  const ease = Math.max(
    1.3,
    (card.ease ?? 2.5) + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02),
  );
  const reps = q < 3 ? 0 : (card.reps || 0) + 1;
  const gap =
    q < 3
      ? 1
      : reps === 1
        ? answer === 3 ? 3 : 1
        : reps === 2
          ? answer === 3 ? 8 : answer === 1 ? 4 : 6
          : Math.min(365, Math.max((card.gap || 1) + 1, Math.round((card.gap || 1) * (answer === 1 ? 1.2 : ease))));
  return {
    ...card,
    ease: Math.round(ease * 100) / 100,
    reps,
    gap,
    lapses: (card.lapses || 0) + (q < 3 && card.reps ? 1 : 0),
    seen: today,
    due: add(today, gap),
  };
}
export const dueCards = (cards = [], today, sub = "") =>
  cards
    .filter((c) => (!sub || c.sub === sub) && (!c.due || c.due <= today))
    .sort((a, b) => (a.due || "9").localeCompare(b.due || "9"));
export const mastered = (c) => c.gap >= 21;
export const struggling = (c) => c.lapses >= 3;

// Reads plain lines and the text exports of Anki and Quizlet.
// One card per line: question, then a tab, "::" or ";", then the answer.
export function parseCards(text, sub, lesson = "") {
  const cards = [], bad = [];
  text.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim() || /^#(separator|html|tags|notetype|deck|columns|guid)\b.*:/.test(line)) return;
    line = line.replace(/<br\s*\/?>|<\/?div>/gi, " ").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    const m = line.match(/^(.+?)(?:\t|\s*::\s*|\s*;\s*)(.+)$/);
    if (m) cards.push({ id: uid(), sub, lesson, q: m[1].trim().slice(0, 600), a: m[2].trim().slice(0, 1200) });
    else bad.push(i + 1);
  });
  return { cards, bad };
}
export const writeCards = (cards) =>
  cards.map((c) => [c.q, c.a].map((x) => x.replace(/\s+/g, " ")).join("\t")).join("\n");
