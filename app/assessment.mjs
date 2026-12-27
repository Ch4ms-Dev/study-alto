// Continuous assessment (contrôle continu). Every weight is editable: published
// sources disagree on PE and conduct, so the student's Massar bulletin decides.
import { mark } from "./engine.mjs";
export const TEST_SHARE = 75;
export const ccSubjects = [
  ["math", "Mathematics", 7],
  ["pc", "Physics & Chemistry", 7],
  ["svt", "SVT", 5],
  ["french", "French", 4],
  ["english", "English", 2],
  ["philosophy", "Philosophy", 2],
  ["arabic", "Arabic", 2],
  ["islam", "Islamic Education", 2],
  ["sport", "Sport", 4],
  ["conduct", "Attendance & conduct", 1],
];
const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const share = (cc) => {
  const n = Number(cc?.share ?? TEST_SHARE);
  return n >= 0 && n <= 100 ? n / 100 : TEST_SHARE / 100;
};
export function coefficient(cc, id) {
  const raw = cc?.coef?.[id];
  const n = Number(String(raw ?? "").replace(",", "."));
  return raw !== undefined && raw !== "" && n >= 0 && n <= 20
    ? n
    : ccSubjects.find((x) => x[0] === id)?.[2] || 0;
}
// Tests alone, or activities alone, stand in for the subject until both exist.
export function subjectAverage(row, cc) {
  const tests = mean((row?.t || []).map(mark).filter((x) => x != null));
  const activity = mark(row?.a);
  if (tests == null || activity == null) return tests ?? activity;
  return tests * share(cc) + activity * (1 - share(cc));
}
export function semesterAverage(cc, term) {
  let sum = 0, weight = 0;
  for (const [id] of ccSubjects) {
    const v = subjectAverage(cc?.[term]?.[id], cc), k = coefficient(cc, id);
    if (v == null || !k) continue;
    sum += v * k;
    weight += k;
  }
  return weight ? sum / weight : null;
}
export function ccAverage(cc) {
  return mean(["s1", "s2"].map((t) => semesterAverage(cc, t)).filter((x) => x != null));
}
