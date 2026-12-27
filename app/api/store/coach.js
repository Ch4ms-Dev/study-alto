// The AI coach. It runs only when the site has an AI binding, for signed-in students, and
// inside Cloudflare's free daily amount: see the limits below. Nothing is stored here.
const MODEL = "@cf/google/gemma-4-26b-a4b-it";
export const EACH = 25, EVERYONE = 200; // questions a day
const CHARACTERS = 7000, ANSWER = 900; // at most about 47 of the 10,000 free units a question
const text = (x, most) => typeof x === "string" && x.length <= most;

// A checked request, or null.
export function question(body) {
  const { messages, lesson, notes, lang, mode } = body || {};
  if (!Array.isArray(messages) || !messages.length || messages.length > 7) return null;
  if (!messages.every((m, i) => m && m.role === (i % 2 ? "assistant" : "user") && text(m.content, 2500) && m.content.trim())) return null;
  if (messages.at(-1).role !== "user" || !text(lesson, 160) || !text(notes, 3500)) return null;
  if (!["French", "English", "Arabic", "Moroccan Arabic (Darija)"].includes(lang) || !["ask", "exercise"].includes(mode)) return null;
  // The oldest turns go first when the conversation is long.
  const kept = messages.slice();
  while (kept.length > 1 && kept.reduce((n, m) => n + m.content.length, notes.length) > CHARACTERS) kept.splice(0, 2);
  return { messages: kept, lesson, notes, lang, mode };
}
export function instructions({ lesson, notes, lang, mode }) {
  return [
    `You are the study coach of a Moroccan student in 2ème année du baccalauréat, Sciences Physiques, option français. Answer in ${lang}.`,
    "Stay on school work: mathematics, physics, chemistry, SVT, languages, philosophy, study methods. Refuse anything else in one sentence.",
    "Use the notation and the methods of the Moroccan programme. Keep French scientific terms.",
    mode === "exercise"
      ? "The student is working on an exercise. Do not give the full solution at once. Say what the question asks, give the first useful step with its reason, then ask the student for that step. When the student sends an attempt, say exactly which line is right or wrong and why. Give the complete solution only if the student asks for it after trying."
      : "Answer the question directly, then give one short example when it helps.",
    "If information is missing or a question cannot be read, ask for it instead of guessing. Say so when you are not sure. Check every calculation before writing it.",
    "Be short: under 180 words, simple sentences, no greeting. Write every formula in LaTeX between $ signs. Put an important formula alone on its line. No tables, no headings.",
    lesson && `Open lesson: ${lesson}. The question can be about another one.`,
    notes && `Lesson summary, as reference only:\n${notes}`,
  ].filter(Boolean).join("\n");
}
export async function ask(ai, q) {
  const r = await ai.run(MODEL, {
    messages: [{ role: "system", content: instructions(q) }, ...q.messages],
    max_tokens: ANSWER, temperature: 0.3, chat_template_kwargs: { enable_thinking: false },
  });
  const said = r?.choices?.[0]?.message?.content ?? r?.response;
  return typeof said === "string" ? said.trim().slice(0, 6000) : "";
}
