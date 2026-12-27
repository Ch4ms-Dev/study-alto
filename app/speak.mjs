// Turns a lesson line with LaTeX into words a French voice can read.
const names = {
  alpha: "alpha", beta: "bêta", gamma: "gamma", theta: "thêta", lambda: "lambda", tau: "tau", varphi: "phi", phi: "phi", nu: "nu", omega: "oméga", Omega: "oméga", Delta: "delta", pi: "pi", rho: "rho", ell: "l", infty: "l’infini", mathbb: "", Phi: "phi",
  times: "fois", cdot: "fois", pm: "plus ou moins", neq: "différent de", leq: "inférieur ou égal à", le: "inférieur ou égal à", geq: "supérieur ou égal à", ge: "supérieur ou égal à", approx: "environ égal à", equiv: "congru à", ll: "très inférieur à", gg: "très supérieur à", iff: "équivaut à", to: "tend vers", mapsto: "donne", in: "appartient à", subset: "inclus dans", wedge: "vectoriel", perp: "perpendiculaire à", rightleftharpoons: "en équilibre avec", cap: "inter", ln: "L N de", log: "log de", sin: "sinus", cos: "cosinus", tan: "tangente", arg: "argument de", sum: "somme de", int: "intégrale de", lim: "limite de", quad: "", left: "", right: "", ddot: "",
};
function math(s) {
  s = s.replace(/\\text\{([^{}]*)\}/g, " $1 ").replace(/\{,\}/g, ",").replace(/\\[,;:! ]/g, " ").replace(/\\\|/g, " norme de ").replace(/°/g, " degrés ");
  s = s.replace(/\{\}\^(\{[^{}]*\}|\w)_(\{[^{}]*\}|\w)/g, " ").replace(/\{\}\^\{[^{}]*\}_\{[^{}]*\}/g, " ");
  s = s.replace(/\\lim_\{([^{}]*)\}/g, " limite quand $1 de ").replace(/\\int_(\{[^{}]*\}|\w)\^(\{[^{}]*\}|\w)/g, " intégrale de $1 à $2 de ");
  s = s.replace(/\[([^[\]]*)\]_(\{[^{}]*\}|\w)\^(\{[^{}]*\}|\w)/g, " $1 pris entre $2 et $3 ").replace(/\|([^|]+)\|/g, " valeur absolue de $1 ");
  // Innermost braces first, so nested fractions work.
  for (let i = 0, was; i < 12 && was !== s; i++) {
    was = s;
    s = s
      .replace(/\\frac\s*(\{[^{}]*\}|\d|\w)\s*(\{[^{}]*\}|\\[A-Za-z]+|\w)/g, " $1 sur $2 ")
      .replace(/\\sqrt\[([^\]]*)\]\s*(\{[^{}]*\}|\w)/g, " racine $1-ième de $2 ")
      .replace(/\\sqrt\s*(\{[^{}]*\}|\\?\w+)/g, " racine de $1 ")
      .replace(/\\(?:vec|overrightarrow)\s*(\{[^{}]*\}|\w)/g, " vecteur $1 ")
      .replace(/\\(?:bar|overline)\s*(\{[^{}]*\}|\w)/g, " $1 barre ")
      .replace(/\\ddot\s*(\{[^{}]*\}|\\?\w+)/g, " $1 seconde ")
      .replace(/\\dot\s*(\{[^{}]*\}|\\?\w+)/g, " $1 point ")
      .replace(/\^(?:\{2\}|2)/g, " au carré ")
      .replace(/\^(?:\{3\}|3)/g, " au cube ")
      .replace(/\^\{?([+-])\}?(?![\w\\])/g, (_, x) => (x === "+" ? " plus " : " moins "))
      .replace(/\^(\{[^{}]*\}|\\?\w+)/g, " puissance $1 ")
      .replace(/_(\{[^{}]*\}|\\?\w)/g, " $1 ")
      .replace(/\{([^{}\\^_]*)\}/g, "$1")
      .replace(/\\([A-Za-z]+)/g, (all, n) => (Object.hasOwn(names, n) ? " " + names[n] + " " : all));
  }
  return s
    .replace(/[{}\\]/g, " ").replace(/''/g, " seconde ").replace(/'/g, " prime ")
    .replace(/=/g, " égale ").replace(/</g, " inférieur à ").replace(/>/g, " supérieur à ")
    .replace(/\+/g, " plus ").replace(/[-−]/g, " moins ").replace(/[|_^]/g, " ").replace(/⇌/g, " en équilibre avec ");
}
export const spoken = (text) =>
  text.split("$").map((x, i) => (i % 2 ? math(x) : x)).join(" ").replace(/=/g, " égale ").replace(/\s+/g, " ").replace(/ ([.,)])/g, "$1").trim();
