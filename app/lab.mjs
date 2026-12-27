// Calculations for the lab. No interface text here, so every rule can be tested alone.
export const labLessons = {
  calc: [],
  graph: ["math0", "math3", "math7", "math9", "math11"],
  sequence: ["math5"],
  rc: ["pc9", "pc10"],
  rlc: ["pc11"],
  throw: ["pc18"],
  decay: ["pc5", "svt9"],
  titration: ["pc13", "pc14"],
  genetics: ["svt4", "svt5"],
};
export const labFor = (lesson) => Object.keys(labLessons).find((k) => labLessons[k].includes(lesson));

// ---- Functions typed by the student. Parsed here: typed text is never run as code.
const known = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, exp: Math.exp, abs: Math.abs, log: Math.log10, ln: Math.log };
const constants = { pi: Math.PI, e: Math.E };
const written = { asin: "\\arcsin", acos: "\\arccos", atan: "\\arctan", pi: "\\pi" };
function tokens(text, calc) {
  // 1.6E-19 is one number, as on a calculator. A small e stays the constant.
  const s = text.replace(/(\d)\s*E\s*(?=[-+−]?\d)/g, "$1#").toLowerCase().replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/(\d),(\d)/g, "$1.$2")
    .replace(/²/g, "^2").replace(/³/g, "^3").replace(/π/g, "pi").replace(/√/g, "sqrt");
  const rule = calc
    ? /\s*(?:((?:\d+\.?\d*|\.\d+)(?:#[-+]?\d+)?)|(sqrt|asin|acos|atan|sin|cos|tan|exp|abs|log|ln|pi|ans|e|c|a)|([-+*/^()|!%]))/y
    : /\s*(?:((?:\d+\.?\d*|\.\d+)(?:#[-+]?\d+)?)|(sqrt|asin|acos|atan|sin|cos|tan|exp|abs|log|ln|pi|x|e)|([-+*/^()|]))/y;
  const out = [];
  let end = 0;
  while (s.slice(end).trim()) {
    rule.lastIndex = end;
    const m = rule.exec(s);
    if (!m) return null;
    end = rule.lastIndex;
    out.push(m[1] ? { n: Number(m[1].replace("#", "e")), w: m[1] } : { t: m[2] || m[3] });
  }
  return out;
}
const factorial = (n) => { if (!Number.isInteger(n) || n < 0 || n > 170) return NaN; let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
// Ordered choices of p among n, then the unordered ones.
const arrange = (n, p) => { if (![n, p].every(Number.isInteger) || n < 0 || p < 0 || p > 1000) return NaN; let r = 1; for (let i = 0; i < p; i++) r *= n - i; return r; };
const choose = (n, p) => { if (![n, p].every(Number.isInteger) || n < 0 || p < 0 || n > 1000) return NaN; let r = 1; for (let i = 1; i <= Math.min(p, n - p); i++) r = Math.round((r * (n - i + 1)) / i); return p > n ? 0 : r; };
// Reads an expression once and gives { f, tex }: the function and its textbook writing.
// With calc, x is not allowed but Ans, !, %, nCp and nAp are, and angles may be in degrees.
export function read(text, { calc = false, degrees = false, ans = 0, x: letter = "x", comma = false } = {}) {
  const list = text.length <= 80 ? tokens(text, calc) : null;
  if (!list?.length) return null;
  const unit = degrees ? Math.PI / 180 : 1;
  // sin(π) is 0 on paper, not 1.2e-16.
  const clean = (y) => (Math.abs(y) > 1e15 ? NaN : Math.round(y * 1e15) / 1e15);
  const call = (name) => {
    const f = known[name];
    if (!calc) return f;
    if (["sin", "cos", "tan"].includes(name)) return (v) => clean(f(v * unit));
    if (["asin", "acos", "atan"].includes(name)) return (v) => f(v) / unit;
    return f;
  };
  // in: the same writing without its outer brackets, for fractions, powers and roots.
  const node = (f, tex, bare = tex) => ({ f, tex, bare });
  const number = (w) => { const [m, k] = w.split("#"); return (comma ? m.replace(".", "{,}") : m) + (k ? "\\times10^{" + Number(k) + "}" : ""); };
  let i = 0, bars = false;
  const at = (t) => list[i]?.t === t, need = (t) => { if (!at(t)) throw 0; i++; };
  function sum() {
    let a = product();
    while (at("+") || at("-")) {
      const plus = list[i++].t === "+", l = a, r = product();
      a = node(plus ? (x) => l.f(x) + r.f(x) : (x) => l.f(x) - r.f(x), l.tex + (plus ? "+" : "-") + r.tex);
    }
    return a;
  }
  function product() {
    let a = signed();
    for (;;) {
      const t = list[i]?.t, l = a;
      if (t === "*" || t === "/") {
        i++;
        const r = signed();
        a = t === "*" ? node((x) => l.f(x) * r.f(x), l.tex + "\\times " + r.tex) : node((x) => l.f(x) / r.f(x), "\\frac{" + l.bare + "}{" + r.bare + "}");
      } else if (t && (t === "(" || (t === "|" && !bars) || /^[a-z]/.test(t))) {
        const r = power(); // 2x, x(x+1), 3ln(x)
        a = node((x) => l.f(x) * r.f(x), l.tex + " " + r.tex);
      } else return a;
    }
  }
  function signed() {
    if (at("-")) { i++; const a = signed(); return node((x) => -a.f(x), "-" + a.tex); }
    if (at("+")) { i++; return signed(); }
    return power();
  }
  function power() {
    const a = marked();
    if (!at("^")) return a;
    i++;
    const n = signed();
    return node((x) => a.f(x) ** n.f(x), "{" + a.tex + "}^{" + n.bare + "}");
  }
  // 5!, 20%, 5C2 and 5A2
  function marked() {
    let a = atom();
    while (calc && (at("!") || at("%") || at("c") || at("a"))) {
      const t = list[i++].t, l = a;
      if (t === "!") a = node((x) => factorial(l.f(x)), l.tex + "!");
      else if (t === "%") a = node((x) => l.f(x) / 100, l.tex + "\\%");
      else {
        const r = atom(), go = t === "c" ? choose : arrange;
        a = node((x) => go(l.f(x), r.f(x)), t.toUpperCase() + "_{" + l.bare + "}^{" + r.bare + "}");
      }
    }
    return a;
  }
  function atom() {
    const k = list[i++];
    if (!k) throw 0;
    if (k.n !== undefined) return node(() => k.n, number(k.w));
    if (k.t === "x") return node((x) => x, letter);
    if (k.t === "ans") return node(() => ans, "\\text{Ans}");
    if (Object.hasOwn(constants, k.t)) return node(() => constants[k.t], written[k.t] || k.t);
    if (k.t === "(") {
      const was = bars;
      bars = false;
      const a = sum();
      bars = was;
      need(")");
      return node(a.f, "\\left(" + a.tex + "\\right)", a.tex);
    }
    if (k.t === "|" && !bars) {
      bars = true;
      const a = sum();
      need("|");
      bars = false;
      return node((x) => Math.abs(a.f(x)), "\\left|" + a.tex + "\\right|");
    }
    if (!Object.hasOwn(known, k.t)) throw 0;
    const f = call(k.t), name = written[k.t] || "\\" + k.t;
    const tex = (a) => (k.t === "sqrt" ? "\\sqrt{" + a.bare + "}" : k.t === "exp" ? "e^{" + a.bare + "}" : k.t === "abs" ? "\\left|" + a.bare + "\\right|" : name + (a.tex.startsWith("\\left") ? "\\mathopen{}" : " ") + a.tex);
    if (!at("^")) { const a = at("(") ? atom() : power(); return node((x) => f(a.f(x)), tex(a)); }
    i++; // cos²(x)
    const n = atom(), a = atom();
    return node((x) => f(a.f(x)) ** n.f(x), (k.t.length < 5 && !["abs", "exp", "sqrt"].includes(k.t) ? name + "^{" + n.bare + "}" + (a.tex.startsWith("\\left") ? "\\mathopen{}" : " ") + a.tex : "\\left(" + tex(a) + "\\right)^{" + n.bare + "}"));
  }
  try {
    const all = sum();
    return i === list.length ? { f: all.f, tex: all.tex } : null;
  } catch {
    return null;
  }
}
// Returns a function of x, or null when the text is not a valid expression.
export const compile = (text) => read(text)?.f || null;
export const toTex = (text, options) => read(text, options)?.tex || null;
// ---- The calculator's answer in three writings.
const fraction = (v, most) => {
  let [a, b, c, d] = [0, 1, 1, 0], x = Math.abs(v);
  for (let k = 0; k < 24; k++) {
    const n = Math.floor(x + 1e-9);
    [a, b, c, d] = [c, d, n * c + a, n * d + b];
    if (d > most || c > 1e9) return null;
    if (Math.abs(c / d - Math.abs(v)) <= 1e-13 * Math.max(1, Math.abs(v))) return [Math.sign(v) * c, d];
    x = 1 / (x - n);
  }
  return null;
};
// 0.5 is 1/2, 1.0471975… is π/3, 0.7071067… is √2/2. null when no simple writing fits.
export function exact(v) {
  if (!Number.isFinite(v) || Number.isInteger(v) || Math.abs(v) < 1e-6 || Math.abs(v) > 1e6) return null;
  const over = (sign, top, q) => sign + (q === 1 ? top : "\\frac{" + top + "}{" + q + "}");
  const sign = v < 0 ? "-" : "", r = fraction(Math.abs(v), 9999);
  if (r) return over(sign, String(r[0]), r[1]);
  const p = fraction(Math.abs(v) / Math.PI, 60);
  if (p && p[0] < 1000) return over(sign, (p[0] === 1 ? "" : p[0]) + "\\pi", p[1]);
  const s = fraction(v * v, 999);
  if (!s || s[0] > 9999) return null;
  // √(a/b) = √(ab)/b, then the squares come out.
  let inside = s[0] * s[1], out = 1, q = s[1];
  for (let k = Math.floor(Math.sqrt(inside)); k > 1; k--) if (inside % (k * k) === 0) { inside /= k * k; out *= k; }
  for (let k = Math.min(out, q); k > 1; k--) if (out % k === 0 && q % k === 0) { out /= k; q /= k; }
  return over(sign, (out === 1 ? "" : out) + "\\sqrt{" + inside + "}", q);
}
// [mantissa, power of ten]. With three = true the power is a multiple of 3, as for units.
export function powers(v, digits = 4, three = false) {
  if (!v || !Number.isFinite(v)) return [v, 0];
  const [m, k] = v.toExponential(digits - 1).split("e").map(Number);
  const back = three ? ((k % 3) + 3) % 3 : 0;
  return [Number((m * 10 ** back).toPrecision(digits)), k - back];
}
export const sample = (f, [a, b], n = 480) => Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return [x, f(x)]; });
// A window that shows the shape: the few extreme values near a vertical asymptote are cut.
export function frame(lists) {
  const y = lists.flat().map((p) => p[1]).filter(Number.isFinite).sort((a, b) => a - b);
  if (!y.length) return [-1, 1];
  const q = (r) => y[Math.round(r * (y.length - 1))], cut = y.at(-1) - y[0] > 8 * (q(0.95) - q(0.05));
  let lo = cut ? q(0.05) : y[0], hi = cut ? q(0.95) : y.at(-1);
  if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
  const pad = (hi - lo) * 0.08;
  return [lo - pad, hi + pad];
}
// Splits a curve where it leaves its domain or jumps across the whole window.
export function pieces(points, [lo, hi]) {
  const out = [[]];
  points.forEach((p, i) => {
    const was = points[i - 1];
    const jump = was && ((was[1] > hi && p[1] < lo) || (was[1] < lo && p[1] > hi));
    if (!Number.isFinite(p[1]) || jump) out.push([]);
    if (Number.isFinite(p[1])) out.at(-1).push(p);
  });
  return out.filter((x) => x.length > 1);
}
export function ticks(a, b, n = 5) {
  const raw = (b - a) / n, unit = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map((k) => k * unit).find((s) => s >= raw);
  const out = [];
  for (let k = Math.ceil(a / step - 1e-9); k * step <= b + step * 1e-9; k++) out.push(Number((k * step).toPrecision(12)));
  return out;
}
// Follows a sign change to a zero (x) or to a jump (null).
function settle(f, l, r) {
  let a = f(l);
  const size = Math.max(Math.abs(a), Math.abs(f(r)));
  for (let k = 0; k < 80; k++) {
    const m = (l + r) / 2, y = f(m);
    if (y === 0) return m;
    if (!Number.isFinite(y)) return null;
    if (y > 0 === a > 0) { l = m; a = y; } else r = m;
  }
  return Math.abs(f(l)) <= size && Math.abs(f(l)) < 1e-6 * (1 + size) ? (l + r) / 2 : null;
}
// Only sign changes and exact zeros. See touches() for the rest.
export function zeros(f, range) {
  const p = sample(f, range, 1200), out = [], near = (range[1] - range[0]) * 1e-4;
  const add = (x) => x !== null && !out.some((y) => Math.abs(x - y) < near) && out.push(Math.abs(x) < near * 1e-3 ? 0 : x);
  for (let i = 0; i < p.length; i++) {
    const [x, y] = p[i], next = p[i + 1];
    if (y === 0) add(x);
    else if (next && next[1] && y > 0 !== next[1] > 0 && Number.isFinite(y) && Number.isFinite(next[1])) add(settle(f, x, next[0]));
    if (out.length > 12) return null; // too many to list, as for sin(20x)
  }
  return out.sort((a, b) => a - b);
}
// Places where the curve comes to the axis without crossing it. A computer cannot tell
// a double root from a very small minimum, so these are never listed as zeros.
export function touches(f, range) {
  const p = sample(f, range, 1200), out = [], near = (range[1] - range[0]) * 1e-4;
  for (let i = 1; i < p.length - 1; i++) {
    const y = Math.abs(p[i][1]), sign = Math.sign(p[i][1]);
    if (!sign || ![p[i - 1], p[i + 1]].every((q) => Math.sign(q[1]) === sign && Math.abs(q[1]) >= y)) continue;
    let l = p[i - 1][0], r = p[i + 1][0];
    for (let k = 0; k < 80; k++) { const a = l + (r - l) / 3, b = r - (r - l) / 3; Math.abs(f(a)) < Math.abs(f(b)) ? (r = b) : (l = a); }
    const x = (l + r) / 2;
    if (Math.abs(f(x)) < 1e-10 && !out.some((v) => Math.abs(v - x) < near)) out.push(Math.abs(x) < near * 1e-3 ? 0 : x);
  }
  return out;
}
// The derivative at x, or null when the two sides or two step sizes disagree:
// a corner, a vertical tangent, an edge of the domain, or a curve too fine to follow.
export function slope(f, x) {
  const y = f(x), h = 1e-5 * Math.max(1, Math.abs(x));
  const sides = [h, h / 4].flatMap((d) => [(f(x + d) - y) / d, (y - f(x - d)) / d]);
  if (![y, ...sides].every(Number.isFinite)) return null;
  if (Math.max(...sides) - Math.min(...sides) > 0.01 * (1 + Math.abs(sides[0]) + Math.abs(sides[1]))) return null;
  return (sides[0] + sides[1]) / 2;
}
// Simpson's rule at two finenesses. They disagree near an asymptote: then no answer.
export function area(f, a, b) {
  const run = (n) => {
    let s = 0;
    for (let i = 0; i <= n; i++) s += f(a + ((b - a) * i) / n) * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2);
    return (s * (b - a)) / n / 3;
  };
  const one = run(1000), two = run(2310);
  return Number.isFinite(one) && Number.isFinite(two) && Math.abs(one - two) <= 1e-3 * (1 + Math.abs(two)) ? two : null;
}
// u(n+1) = f(u(n)): the terms, and what 5000 steps suggest. A picture is not a proof.
export function iterate(f, first, n = 12) {
  const terms = [first];
  while (terms.length <= n && Number.isFinite(terms.at(-1)) && Math.abs(terms.at(-1)) < 1e9) terms.push(f(terms.at(-1)));
  if (!Number.isFinite(terms.at(-1))) return { terms: terms.slice(0, -1), end: "undefined" };
  let u = terms.at(-1), was;
  for (let k = 0; k < 5000; k++) {
    was = u;
    u = f(u);
    if (!Number.isFinite(u) && !(Math.abs(u) === Infinity)) return { terms, end: "undefined" };
    if (Math.abs(u) > 1e9) return { terms, end: "infinite", sign: Math.sign(u) };
    if (Math.abs(u - was) < 1e-12 * (1 + Math.abs(u))) return { terms, end: "limit", limit: Math.abs(u) < 1e-9 ? 0 : u };
  }
  return { terms, end: "unclear" };
}

// ---- Physics. Units: V, kΩ, µF, mH, ms, mA unless a comment says otherwise.
export function rc({ E, R, C, charge }) {
  const tau = R * C, k = (t) => Math.exp(-t / tau);
  return { tau, start: ((charge ? 1 : -1) * E) / R, u: (t) => (charge ? E * (1 - k(t)) : E * k(t)), i: (t) => ((charge ? 1 : -1) * E * k(t)) / R };
}
// A switch moved back and forth. The quantity (uC, or i in a coil) never jumps: each part
// starts where the last one stopped and goes towards its own final value.
// flips = the times when the switch changes position; on = its first position.
export function switched({ start, on, yes, no, flips = [] }) {
  const parts = [{ t: 0, from: start, on, ...(on ? yes : no) }];
  const after = (x, t) => x.end + (x.from - x.end) * Math.exp(-(t - x.t) / x.tau);
  for (const t of flips) { const last = parts.at(-1), now = !last.on; parts.push({ t, from: after(last, t), on: now, ...(now ? yes : no) }); }
  const part = (t) => parts.findLast((x) => x.t <= t) || parts[0];
  return { parts, part, at: (t) => after(part(t), t), rate: (t) => { const x = part(t); return (x.end - after(x, t)) / x.tau; } };
}
// R and r in Ω, L in mH.
export function rl({ E, R, r, L }) {
  const tau = L / (R + r), max = (1000 * E) / (R + r);
  return { tau, max, i: (t) => max * (1 - Math.exp(-t / tau)) };
}
// Capacitor charged to E, then closed on a coil. R in Ω, L in mH, C in µF, t in ms.
export function rlc({ E, R, L, C }) {
  const w0 = 1 / Math.sqrt(L * 1e-3 * C * 1e-6), k = R / (2 * L * 1e-3), critical = 2 * Math.sqrt((L * 1e-3) / (C * 1e-6));
  const gap = (k - w0) / w0, regime = R === 0 ? "periodic" : Math.abs(gap) < 1e-3 ? "critical" : gap < 0 ? "pseudo" : "aperiodic";
  const w = Math.sqrt(Math.abs(w0 * w0 - k * k));
  const u = (ms) => {
    const t = ms / 1000;
    if (regime === "critical") return E * Math.exp(-k * t) * (1 + k * t);
    if (regime === "aperiodic") return (E / 2) * ((1 + k / w) * Math.exp((w - k) * t) + (1 - k / w) * Math.exp(-(w + k) * t));
    return E * Math.exp(-k * t) * (Math.cos(w * t) + (k / w) * Math.sin(w * t));
  };
  const swings = regime === "periodic" || regime === "pseudo";
  return { regime, critical, T0: (2000 * Math.PI) / w0, T: swings ? (2000 * Math.PI) / w : null, u, envelope: (ms) => E * Math.exp((-k * ms) / 1000) };
}
// Launch from height h, no air resistance. SI units, angle in degrees.
export function projectile({ v, angle, h, g }) {
  const a = (angle * Math.PI) / 180, vx = v * Math.cos(a), vy = v * Math.sin(a), time = (vy + Math.sqrt(vy * vy + 2 * g * h)) / g;
  return { time, range: vx * time, top: h + (vy * vy) / (2 * g), topX: (vx * vy) / g, y: (x) => h + (vy / vx) * x - (g * x * x) / (2 * vx * vx) };
}
export function decay({ half }) {
  const lambda = Math.LN2 / half;
  return { lambda, tau: 1 / lambda, left: (t) => Math.exp(-lambda * t), age: (share) => -Math.log(share) / lambda };
}
// ---- Chemistry at 25 °C: an acid titrated by a strong base. mol/L and mL. pKa null = strong acid.
export const indicators = [["Hélianthine", 3.1, 4.4], ["Bleu de bromothymol", 6, 7.6], ["Phénolphtaléine", 8.2, 10]];
export function titration({ Ca, Va, Cb, pKa }) {
  const Ka = pKa === null ? null : 10 ** -pKa;
  // Charge balance: [Na+] + [H3O+] = [OH-] + [A-]. The difference falls as pH rises.
  const pH = (Vb) => {
    const V = Va + Vb, sodium = (Cb * Vb) / V, acid = (Ca * Va) / V;
    let lo = 0, hi = 14;
    for (let k = 0; k < 60; k++) {
      const m = (lo + hi) / 2, h = 10 ** -m;
      sodium + h - 1e-14 / h - (Ka === null ? acid : (acid * Ka) / (Ka + h)) > 0 ? (lo = m) : (hi = m);
    }
    return (lo + hi) / 2;
  };
  const Ve = (Ca * Va) / Cb, pHe = pH(Ve);
  return { pH, Ve, pHe, indicators: indicators.filter(([, a, b]) => pHe >= a && pHe <= b).map((x) => x[0]) };
}
// ---- Genetics. A parent is two chromosomes, such as ["AB", "ab"]. r is the share of recombined gametes.
export function gametes([one, two], r) {
  const out = {}, add = (g, n) => n > 0 && (out[g] = (out[g] || 0) + n);
  if (one.length === 1) { add(one, 0.5); add(two, 0.5); return out; }
  add(one, (1 - r) / 2);
  add(two, (1 - r) / 2);
  add(one[0] + two[1], r / 2);
  add(two[0] + one[1], r / 2);
  return out;
}
// Capital letters are dominant. Returns the share of each phenotype.
export function cross(first, second, r) {
  const out = {};
  for (const [a, n] of Object.entries(gametes(first, r)))
    for (const [b, m] of Object.entries(gametes(second, r))) {
      const seen = [...a].map((c, i) => (c < "a" || b[i] < "a" ? c.toUpperCase() : c)).join("");
      out[seen] = (out[seen] || 0) + n * m;
    }
  return out;
}
