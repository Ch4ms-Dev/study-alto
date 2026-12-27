// Turns corrections/<id>.md into public/corrections/<id>.pdf.
// node scripts/corrections.mjs [id…]   Needs Playwright with Chromium.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const root = new URL("..", import.meta.url).pathname;
const katex = (await import(pathToFileURL(root + "public/math/katex.mjs"))).default;
const exams = JSON.parse(readFileSync(root + "app/exams.json", "utf8"));
const subjects = { math: "Mathématiques", pc: "Physique-Chimie", svt: "Sciences de la vie et de la Terre" };
const safe = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Physics and biology write decimals with a comma (1,25); maths files keep theirs as {,} because (1,2) is a point there.
let decimals = false;
// \un{m.s^{-1}} is a unit, \ch{H_3O^+} a chemical formula, \nuc{35}{16}{S} a nucleus.
const macros = { "\\un": "\\,\\mathrm{#1}", "\\ch": "\\mathrm{#1}", "\\nuc": "{}^{#1}_{#2}\\mathrm{#3}" };
const math = (t, displayMode) => katex.renderToString((decimals ? t.replace(/(\d),(\d)/g, "$1{,}$2").replace(/\\cdot(?=\s*10)/g, "{\\cdot}") : t).replace(/(^|[ =])\]-/g, "$1]{-}"), { displayMode, throwOnError: true, strict: "ignore", macros: { ...macros } });
// **bold**, $inline$ and $$display$$.
const line = (t) => t.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g).map((x, i) => (i % 2 ? (x.startsWith("$$") ? math(x.slice(2, -2), true) : math("\\displaystyle " + x.slice(1, -1), false)) : safe(x).replace(/(\d) (?=(?:%|°C|°|[ghms]|mg|kg|mm|cm|km|mL|UA|Gt|ATP|min)(?![A-Za-zÀ-ÿ]))/g, "$1\u00a0"))).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const points = (n) => n && `<span class="pts">${n.trim().replace(".", ",")} pt${parseFloat(n.replace(",", ".")) >= 2 ? "s" : ""}</span>`;
// Curves: {"x":[a,b],"y":[a,b],"f":[["formula in x",[from,to],"name",[x,y]]],"p":[[x,y,"name"]],"seg":[[x,y,x,y]],"area":[["top","bottom",[a,b]]]}
let figure = 0;
function plot({ x, y, f = [], p = [], seg = [], area = [], size = 34, step = 1, w, h }) {
  figure++;
  const kx = w ? w / (x[1] - x[0]) : size, ky = h ? h / (y[1] - y[0]) : size, X = (v) => (v - x[0]) * kx, Y = (v) => (y[1] - v) * ky, W = X(x[1]), H = Y(y[0]);
  const fn = (s) => new Function("x", "const {exp,log,sqrt,abs,sin,cos,PI,E,pow}=Math;return " + s), n = (v) => v.toFixed(1);
  const curve = (g, [a, b]) => { let d = "", on = false; for (let i = 0; i <= 400; i++) { const u = a + ((b - a) * i) / 400, v = g(u), ok = Number.isFinite(v) && v > y[0] - 1 && v < y[1] + 1; if (ok) d += (on ? "L" : "M") + n(X(u)) + " " + n(Y(v)); on = ok; } return d; };
  const [sx, sy] = Array.isArray(step) ? step : [step, step], out = [], colours = ["#1f5fae", "#b23c0c", "#00785f", "#6b4aa8"];
  for (let v = Math.ceil(x[0] / sx) * sx; v <= x[1] + 1e-9; v += sx) out.push(`<path d="M${n(X(v))} 0V${n(H)}" stroke="#e3e3e3"/>`, Math.abs(v) > 1e-9 ? `<text x="${n(X(v))}" y="${n(Y(Math.max(0, y[0])) + 13)}" text-anchor="middle" fill="#555">${String(+v.toFixed(4)).replace(".", ",").replace("-", "−")}</text>` : "");
  for (let v = Math.ceil(y[0] / sy) * sy; v <= y[1] + 1e-9; v += sy) out.push(`<path d="M0 ${n(Y(v))}H${n(W)}" stroke="#e3e3e3"/>`, Math.abs(v) > 1e-9 ? `<text x="${n(X(Math.max(0, x[0])) - 5)}" y="${n(Y(v) + 4)}" text-anchor="end" fill="#555">${String(+v.toFixed(4)).replace(".", ",").replace("-", "−")}</text>` : "");
  for (const [s, r, [a, b]] of area) { const g = fn(s), k = fn(r), pts = Array.from({ length: 101 }, (_, i) => a + ((b - a) * i) / 100); out.push(`<path d="M${pts.map((u) => n(X(u)) + " " + n(Y(g(u)))).join("L")}L${pts.reverse().map((u) => n(X(u)) + " " + n(Y(k(u)))).join("L")}Z" fill="#1f5fae" opacity=".16"/>`); }
  out.push(`<path d="M0 ${n(Y(0))}H${n(W)}M${n(X(0))} ${n(H)}V0" stroke="#161616"/>`);
  for (const [a, b, c, d] of seg) out.push(`<path d="M${n(X(a))} ${n(Y(b))}L${n(X(c))} ${n(Y(d))}" stroke="#555" stroke-dasharray="4 3"/>`);
  const mirror = (g, [a, b]) => Array.from({ length: 401 }, (_, i) => a + ((b - a) * i) / 400).filter((u) => g(u) < x[1] && u < y[1]).map((u, i) => (i ? "L" : "M") + n(X(g(u))) + " " + n(Y(u))).join("");
  f.forEach(([s, r, name, at], i) => out.push(`<path d="${s === "INV" ? mirror(fn(f[0][0]), f[0][1]) : curve(fn(s), r || x)}" fill="none" stroke="${colours[i % 4]}" stroke-width="1.9" clip-path="url(#c${figure})"/>`, name ? `<text x="${n(X(at[0]))}" y="${n(Y(at[1]))}" fill="${colours[i % 4]}" font-weight="650">${name}</text>` : ""));
  for (const [a, b, name] of p) out.push(`<circle cx="${n(X(a))}" cy="${n(Y(b))}" r="3" fill="#161616"/>`, name ? `<text x="${n(X(a) + 6)}" y="${n(Y(b) - 6)}">${name}</text>` : "");
  return `<figure><svg viewBox="-24 -8 ${n(W + 34)} ${n(H + 26)}" width="${n(W + 34)}"><defs><clipPath id="c${figure}"><rect width="${n(W)}" height="${n(H)}"/></clipPath></defs>${out.join("")}</svg></figure>`;
}
export function html(text) {
  const out = [];
  let list = "", open = false;
  const close = () => { if (list) out.push(`</${list}>`); list = ""; };
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i];
    const head = t.match(/^(##?) (.*?)(?: \| ([\d.,]+))?$/);
    if (/^\s*$/.test(t)) { close(); continue; }
    if (t.startsWith("<svg")) { close(); let s = t; while (!s.includes("</svg>")) s += "\n" + lines[++i]; out.push(`<figure>${s}</figure>`); continue; }
    if (head) {
      close();
      if (open) out.push("</section>");
      open = head[1] === "##";
      if (open) out.push('<section>');
      out.push(open ? `<h3><span>${line(head[2])}</span>${points(head[3]) || ""}</h3>` : `<h2><span>${line(head[2])}</span>${points(head[3]) || ""}</h2>`);
      continue;
    }
    if (t.startsWith("@plot ")) { close(); out.push(plot(JSON.parse(t.slice(6)))); continue; }
    if (t.startsWith("|~")) {
      // Variation table: ^ puts a value at the top of its cell, _ at the bottom.
      close();
      const rows = [];
      for (; lines[i]?.startsWith("|"); i++) rows.push(lines[i].replace(/^\|~?/, "").replace(/\|\s*$/, "").split("|"));
      i--;
      out.push(`<table class="var">${rows.map((r) => `<tr>${r.map((c, n) => { const bar = c.trim().startsWith("//"); c = c.trim().replace(/^\/\//, ""); const v = n && /^[_^]/.test(c) ? c[0] : ""; return `<${n ? "td" : "th"}${v ? ` class="${v === "^" ? "up" : "down"}"` : ""}>${bar ? "<i></i> " : ""}${line(v ? c.slice(1) : c).replace(" // ", " <i></i> ")}</${n ? "td" : "th"}>`; }).join("")}</tr>`).join("")}</table>`);
      continue;
    }
    if (t.startsWith("|")) {
      close();
      const rows = [];
      while (lines[i]?.startsWith("|")) rows.push(lines[i++].slice(1, -1).split(/ \|(?= )/));
      i--;
      out.push(`<table>${rows.map((r, n) => `<tr>${r.map((c) => (n ? `<td>${line(c.trim())}</td>` : `<th>${line(c.trim())}</th>`)).join("")}</tr>`).join("")}</table>`);
      continue;
    }
    if (t.startsWith("- ")) { if (!list) { out.push("<ul>"); list = "ul"; } out.push(`<li>${line(t.slice(2))}</li>`); continue; }
    close();
    const box = { "=>": "result", "! ": "trap", "? ": "way" }[t.slice(0, 2)];
    if (box) out.push(`<div class="${box}">${{ trap: "<b>Attention</b> ", way: "<b>Méthode</b> ", result: "" }[box]}${line(t.slice(2).trim())}</div>`);
    else out.push(`<p>${line(t)}</p>`);
  }
  close();
  if (open) out.push("</section>");
  return out.join("\n");
}
const page = (e, body) => `<!doctype html><html lang="fr"><meta charset="utf-8"><base href="${pathToFileURL(root + "public/math/")}"><link rel="stylesheet" href="katex.min.css"><style>
@font-face{font-family:Bricolage;src:url(../bricolage.woff2);font-weight:200 800}
@page{size:A4;margin:17mm 17mm 18mm}
*{box-sizing:border-box}body{font:10.6pt/1.55 Bricolage,Arial,sans-serif;color:#161616;margin:0}
header{border-bottom:2.5pt solid #161616;padding-bottom:5mm;margin-bottom:5mm}
header small{font-size:9pt;color:#555}h1{font-size:25pt;line-height:1.08;margin:1.5mm 0 1.5mm;letter-spacing:-.02em}
.note{font-size:8.8pt;line-height:1.5;color:#444;margin:3mm 0 0}.note a{color:inherit}
h2{font-size:15pt;line-height:1.2;margin:8mm 0 3mm;padding-top:3mm;border-top:1pt solid #161616;display:flex;justify-content:space-between;gap:6mm;break-after:avoid}
header+h2{border-top:0;padding-top:0;margin-top:0}
h3{font-size:11.2pt;margin:5mm 0 1.5mm;display:flex;justify-content:space-between;gap:6mm;break-after:avoid}
.pts{white-space:nowrap;font-weight:600;font-size:9.4pt;color:#1f5fae}h2 .pts{font-size:11pt}
p,.katex-display{padding-top:.7mm}p{margin:1.3mm 0 1.6mm;orphans:2;widows:2}ul{margin:1.6mm 0;padding-left:5mm}li{margin:1mm 0}
.katex{font-size:1.1em}.katex-display{margin:2.2mm 0;break-inside:avoid}.katex .base{white-space:nowrap}
.result{margin:2.5mm 0;padding:2mm 3.5mm;border:1.1pt solid #161616;border-radius:2mm;break-inside:avoid;width:fit-content;max-width:100%}
.way{margin:2mm 0;padding:2mm 3.5mm;background:#eef4fb;border-radius:2mm;break-inside:avoid}.trap{margin:2mm 0;padding:2mm 3.5mm;background:#fcf0e8;border-radius:2mm;break-inside:avoid}
.way b:first-child{color:#1f5fae;margin-right:1mm}.trap b:first-child{color:#b23c0c;margin-right:1mm}
table{border-collapse:collapse;max-width:calc(100% - 1px);margin:3mm 0;break-inside:avoid}td,th{border:.7pt solid #999;padding:1.6mm 3mm;text-align:center;font-weight:400}th{background:#f3f3f3;font-weight:600}
table.var th,table.var td{border-width:.7pt 0;padding:1.4mm 4mm;background:none}table.var th{border-right-width:.7pt;font-weight:400}table.var td:last-child{border-right-width:.7pt}table.var th{border-left-width:.7pt}table.var .up{vertical-align:top;padding-bottom:9mm}table.var .down{vertical-align:bottom;padding-top:9mm}p:has(+.result),.katex-display:has(+.result){break-after:avoid}table.var td .katex{font-size:1.2em}
table.var i{display:inline-block;width:3px;height:1.4em;border:solid #161616;border-width:0 1px;vertical-align:middle}
figure{margin:3mm auto;text-align:center;break-inside:avoid}figure svg{max-width:100%;height:auto;font:11px Bricolage}
</style><header><small>Baccalauréat marocain · Sciences Physiques, option français</small><h1>${subjects[e.subject]}<br>${e.session === "Normal" ? "Session normale" : "Session de rattrapage"} ${e.year}</h1><div>Corrigé détaillé, méthode par méthode</div>
<p class="note">Rédigé par Claude, une IA, pour Study Alto. Ce n’est pas un document officiel : si ton professeur trouve autre chose, demande-lui pourquoi. Garde le <a href="${e.url}">sujet</a> à côté : les questions portent les mêmes numéros. Les points en bleu sont ceux du sujet.</p></header>${body}</html>`;
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const { chromium } = createRequire(import.meta.url)("playwright");
  const want = process.argv.slice(2), ids = readdirSync(root + "corrections").filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)).filter((x) => !want.length || want.includes(x));
  mkdirSync(root + "public/corrections", { recursive: true });
  const b = await chromium.launch(), p = await b.newPage();
  for (const id of ids) {
    const [, subject, year, s] = id.match(/^(math|pc|svt)-(\d{4})-(n|r)$/), e = exams.find((x) => x.subject === subject && x.year === +year && x.session === (s === "n" ? "Normal" : "Resit"));
    const text = readFileSync(root + `corrections/${id}.md`, "utf8"), file = root + `.wrangler/${id}.html`;
    const total = [...text.matchAll(/^# .* \| ([\d.,]+)$/gm)].reduce((n, m) => n + parseFloat(m[1].replace(",", ".")), 0), sub = [...text.matchAll(/^## .* \| ([\d.,]+)$/gm)].reduce((n, m) => n + parseFloat(m[1].replace(",", ".")), 0);
    if (total !== 20 || Math.abs(sub - 20) > 1e-9) console.log(id, "points:", total, sub);
    decimals = subject !== "math";
    writeFileSync(file, page(e, html(text)));
    await p.goto(pathToFileURL(file).href);
    await p.evaluate(() => document.fonts.ready);
    const wide = await p.evaluate(() => [...document.querySelectorAll("p,li,.result,.way,.trap,.katex-display")].filter((x) => x.scrollWidth > x.clientWidth + 2).map((x) => x.textContent.slice(0, 50)));
    await p.pdf({ path: root + `public/corrections/${id}.pdf`, preferCSSPageSize: true, printBackground: true, tagged: true, displayHeaderFooter: true, headerTemplate: "<i></i>", footerTemplate: `<div style="font:7.5pt Arial;color:#666;width:100%;padding:0 17mm;display:flex;justify-content:space-between"><span>Study Alto · ${subjects[subject]} ${year}${s === "r" ? " rattrapage" : ""}</span><span class="pageNumber"></span></div>`, margin: { top: "17mm", bottom: "18mm", left: "17mm", right: "17mm" } });
    console.log(id, "ok", wide.length ? "TOO WIDE " + JSON.stringify(wide) : "");
  }
  await b.close();
}
