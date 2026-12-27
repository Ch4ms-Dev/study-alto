// Exact worked solution for ax²+bx+c=0 with integer coefficients. Never evaluates user input.
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

function parse(input) {
  const clean = input
    .trim()
    .replace(/^(?:solve|r[ée]sou(?:dre|ds?|s))\s*:?\s*/i, "")
    .replace(/\s+/g, "")
    .replace(/−/g, "-")
    .replace(/\^2/g, "²");
  const m = clean.match(
    /^([+-]?\d{0,4})([xz])²(?:([+-]\d{0,4})\2)?([+-]\d{1,4})?=0[?.]?$/i,
  );
  if (!m) return null;
  const coef = (s) => (s === "" || s === "+" ? 1 : s === "-" ? -1 : Number(s));
  const a = coef(m[1]);
  return a ? { a, b: m[3] === undefined ? 0 : coef(m[3]), c: Number(m[4] || 0), v: m[2] } : null;
}

export function quadraticCheck(input, lang) {
  const q = parse(input);
  if (!q) return "";
  const { a, b, c, v } = q;
  const fr = lang === "French";
  const d = b * b - 4 * a * c;
  // Largest square factor: |d| = k² · m
  let k = 1;
  for (let i = 2; i * i <= Math.abs(d); i++)
    if (Math.abs(d) % (i * i) === 0) k = i;
  const m = d ? Math.abs(d) / (k * k) : 0;
  const rational = d >= 0 && (m === 1 || m === 0);
  // x = (p ± r·√m [i]) / den
  let p = -b, r = d ? k : 0, den = 2 * a;
  if (den < 0) [p, den] = [-p, -den];
  const g = gcd(gcd(p, r), den);
  [p, r, den] = [p / g, r / g, den / g];
  const over = (top) => (den === 1 ? top : "(" + top + ")/" + den);
  const fraction = (n) => {
    const h = gcd(n, den);
    return den / h === 1 ? String(n / h) : n / h + "/" + den / h;
  };
  let roots;
  if (d === 0) roots = v + " = " + fraction(p);
  else if (rational)
    roots = v + "₁ = " + fraction(p - r) + "\n" + v + "₂ = " + fraction(p + r);
  else {
    const rootPart =
      (r === 1 ? "" : r) + (d < 0 ? "i" : "") + (m === 1 ? "" : "√" + m);
    const top = (sign) =>
      p ? p + " " + sign + " " + rootPart : (sign === "-" ? "-" : "") + rootPart;
    roots = v + "₁ = " + over(top("-")) + "\n" + v + "₂ = " + over(top("+"));
  }
  const nature =
    d > 0
      ? fr ? "Deux solutions réelles" : "Two real solutions"
      : d === 0
        ? fr ? "Une solution double" : "One repeated solution"
        : fr ? "Deux solutions complexes conjuguées" : "Two complex conjugate solutions";
  return (
    "a = " + a + ", b = " + b + ", c = " + c +
    "\nΔ = b² − 4ac = " + d +
    "\n" + nature + "\n" + roots
  );
}
