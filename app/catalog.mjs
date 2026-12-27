export function searchKey(text) {
  return text.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export function paperOptions(papers) {
  return {
    years: [...new Set(papers.map(p => p.year))].sort((a, b) => b - a),
    sessions: [...new Set(papers.map(p => p.session))].sort(),
  };
}

export function matchingPapers(papers, { year, subject, topic, session }) {
  return papers.filter(p =>
    (!year || p.year === Number(year)) &&
    (!subject || p.subject === subject) &&
    (!topic || p.lessons.includes(topic)) &&
    (!session || p.session === session)
  );
}

// The mark out of 20 from the marks of each part. null while nothing is filled in.
// "4/5" is one part: the paper lets the student choose between two exercises.
export function totalMark(marks, got) {
  const given = marks.filter(([n]) => got[n] !== undefined && got[n] !== "");
  if (!given.length) return null;
  let sum = 0;
  for (const [n, most] of given) {
    const x = Number(String(got[n]).replace(",", "."));
    if (!Number.isFinite(x) || x < 0 || x > most) return NaN;
    sum += x;
  }
  return Math.round(sum * 100) / 100;
}

// The Study Alto correction when it is written, else one from a teacher.
// The ministry's own guide mostly lists points without the method, so it is not offered.
export const correction = (e) => (e.alto ? `/corrections/${e.alto}.pdf` : e.solution);
