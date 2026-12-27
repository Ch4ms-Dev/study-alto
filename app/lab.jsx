"use client";
import { locale, tr } from "./i18n.mjs";
import React, { useState } from "react";
import { ArrowRight, Atom, Calculator as Keys, Dna, FlaskConical, LineChart, Repeat, Send, Waves, Zap } from "lucide-react";
import * as m from "./lab.mjs";
import { Facts, Note, Picks, Plot, Reader, show, Slider, texNumber, useValues } from "./labparts";
import { Tex } from "./formula";
import Circuit from "./circuit";
import Calculator from "./calculator";

const equation = (k, c, n = show) => {
  const flat = Math.abs(k) < 1e-6, zero = Math.abs(c) < 1e-6;
  if (flat) return "y = " + n(zero ? 0 : c);
  const lead = Math.abs(k - 1) < 1e-9 ? "" : Math.abs(k + 1) < 1e-9 ? "-" : n(k);
  return "y = " + lead + "x" + (zero ? "" : (c < 0 ? (n === show ? " − " : "-") : n === show ? " + " : "+") + n(Math.abs(c)));
};
// The textbook writing of what is being typed.
const Written = ({ text, left, letter }) => {
  const tex = m.toTex(text, { x: letter, comma: locale().startsWith("fr") });
  return tex && <div className="written typed"><Tex say={text}>{left + "=" + tex}</Tex></div>;
};
const Examples = ({ list, letter, type, read = (x) => x }) => (
  <div className="row wraprow choice" role="group" aria-label={tr("Examples")}>
    {list.map((x) => <button key={x} className="white" dir="ltr" onClick={() => type(x)}><Tex say={x}>{m.toTex(read(x), { x: letter, comma: locale().startsWith("fr") })}</Tex></button>)}
  </div>
);
function Graph() {
  const [text, type] = useState("x^3-3x"), [mode, pick] = useState("tangent"), [wide, zoom] = useState(4), [centre, slide] = useState(0), [at, move] = useState(1), [b, end] = useState(2);
  const f = m.compile(text), x = [centre - wide, centre + wide], ok = f && m.sample(f, x).some((p) => Number.isFinite(p[1]));
  const pos = Math.max(x[0], Math.min(x[1], at)), to = Math.max(x[0], Math.min(x[1], b));
  const points = f ? m.sample(f, x) : [], y = m.frame([points]);
  const k = f && m.slope(f, pos), roots = f && m.zeros(f, x), close = f && m.touches(f, x), sum = f && m.area(f, pos, to);
  const line = (v) => f(pos) + k * (v - pos);
  return (
    <>
      <label><span dir="ltr">{tr("f(x) =")}</span><input dir="ltr" value={text} maxLength="80" autoCapitalize="none" autoCorrect="off" spellCheck="false" aria-invalid={!f} aria-describedby="labHelp" onChange={(e) => type(e.target.value)} /></label>
      <small className="block" id="labHelp">{f ? tr("You can write: x², x^3, √(x+1), ln(x), e^x, |x|, cos(x), 1/(x-1). Angles are in radians.") : tr("This expression is not complete. Example: (x+1)/(x-2)")}</small>
      <Written text={text} left="f(x)" letter="x" />
      <Examples list={["x^3-3x", "ln(x)/x", "(x+1)/(x-2)", "x e^(-x)", "√(x+2)"]} letter="x" type={type} />
      {f && !ok && <p role="status">{tr("This function has no value in the window. Move or widen it.")}</p>}
      {ok && (
        <>
          <Picks name={tr("Show")} value={mode} set={pick} list={[["tangent", tr("Tangent")], ["area", tr("Area")]]} />
          <Plot
            label={tr("Curve of {0}", text)}
            {...{ x, y, at: pos, move }}
            xName="x"
            yName="y"
            curves={[{ name: "f(x)", tex: "f(x)", points }, ...(mode === "tangent" && k !== null ? [{ name: tr("Tangent"), k: 2, points: m.sample(line, x, 2) }] : [])]}
            shade={mode === "area" && sum !== null && to !== pos ? m.sample(f, [Math.min(pos, to), Math.max(pos, to)], 160) : null}
            marks={[{ x: pos, y: f(pos) }]}
          />
          <Reader name={mode === "area" ? tr("From a") : tr("Point a")} {...{ x, at: pos, move }} />
          {mode === "area" && <Reader name={tr("To b")} x={x} at={to} move={end} />}
          <Facts
            rows={[
              ["a", show(pos), "a"],
              ["f(a)", Number.isFinite(f(pos)) ? show(f(pos)) : tr("Not defined"), "f(a)"],
              ...(mode === "tangent"
                ? [["f′(a) ≈", k === null ? tr("Not found: corner, vertical tangent or edge of the domain") : show(Math.abs(k) < 1e-6 ? 0 : k), "f'(a)\\approx"], k !== null && [tr("Tangent"), <Tex key="t" say={equation(k, line(0))}>{equation(k, line(0), texNumber)}</Tex>]]
                : [["b", show(to), "b"], ["∫ f(x) dx", sum === null ? tr("Could not be computed on this interval") : show(sum), "\\int_a^b f(x)\\,dx"]]),
              [tr("Zeros in the window (estimates)"), !roots ? tr("Too many to list") : roots.length ? roots.map((r) => show(r)).join(" ; ") : tr("None found")],
              close.length > 0 && close.length < 13 && [tr("Comes very close to the axis near"), close.map((r) => show(r)).join(" ; ")],
            ]}
          />
          <Slider name={tr("Width of the window")} value={wide} set={zoom} min={1} max={20} step={1} least={0.1} most={1000} />
          <Slider name={tr("Centre of the window")} value={centre} set={slide} min={-20} max={20} step={1} least={-1000} most={1000} />
        </>
      )}
      <Note try={tr("Find where the tangent of x^3-3x is horizontal. What does f do there?")}>{tr("Values are computed numerically and rounded. In an exam, the proof is yours.")}</Note>
    </>
  );
}
const asX = (text) => text.replace(/u(_?n)?/gi, "x");
function Sequence() {
  const [text, type] = useState("√(u+2)"), [first, set] = useState(0);
  const f = m.compile(asX(text)), r = f && m.iterate(f, first);
  const u = r?.terms || [], lo = Math.min(...u, 0), hi = Math.max(...u, 0), x = [lo - (hi - lo || 1) * 0.15, hi + (hi - lo || 1) * 0.15];
  const web = u.slice(0, -1).flatMap((a, i) => [[a, i ? a : 0], [a, u[i + 1]], [u[i + 1], u[i + 1]]]);
  const text2 = r && { limit: tr("Seems to converge to {0}", show(r.limit)), infinite: r.sign < 0 ? tr("Seems to tend to −∞") : tr("Seems to tend to +∞"), undefined: tr("A term leaves the domain of f"), unclear: tr("No limit found") }[r.end];
  return (
    <>
      <label>{tr("Next term, from u")}<input dir="ltr" value={text} maxLength="80" autoCapitalize="none" autoCorrect="off" spellCheck="false" aria-invalid={!f} onChange={(e) => type(e.target.value)} /></label>
      <Written text={asX(text)} left="u_{n+1}" letter="u_n" />
      <Examples list={["√(u+2)", "0.5u+1", "2u-1", "(u+3)/(u+1)", "u e^(-u)"]} letter="u_n" type={type} read={asX} />
      <Slider name={tr("First term u₀")} value={first} set={set} min={-5} max={5} step={0.5} least={-1e6} most={1e6} />
      {!f && <p role="status">{tr("This expression is not complete. Example: (u+3)/(u+1)")}</p>}
      {f && u.length > 1 && Number.isFinite(x[0] + x[1]) && (
        <Plot
          label={tr("Curve, line y = x and the terms of the sequence")}
          x={x}
          y={x}
          xName="uₙ"
          yName="uₙ₊₁"
          curves={[{ name: "f", points: m.sample(f, x) }, { name: "y = x", k: 3, dash: true, points: [[x[0], x[0]], [x[1], x[1]]] }, { name: tr("Terms"), k: 2, points: web }]}
          marks={u.slice(0, 8).map((v) => ({ x: v, y: v, k: 2 }))}
        />
      )}
      {f && <Facts rows={[[tr("What the terms suggest"), text2], ...u.slice(0, 8).map((v, i) => ["u" + [...String(i)].map((d) => "₀₁₂₃₄₅₆₇₈₉"[d]).join(""), show(v, 7), "u_{" + i + "}"])]} />}
      <Note try={tr("Keep the same rule and change u₀. Does the limit change?")}>{tr("The first terms suggest a limit. They do not prove it: show that the sequence is monotone and bounded.")}</Note>
    </>
  );
}
function Oscillator() {
  const [v, put] = useValues({ E: 6, R: 20, L: 100, C: 10 }), [part, move] = useState(0);
  const c = m.rlc(v), x = [0, 5 * c.T0], at = part * x[1], swing = c.regime === "pseudo";
  const name = { periodic: tr("Periodic"), pseudo: tr("Pseudo-periodic"), critical: tr("Critical"), aperiodic: tr("Aperiodic") }[c.regime];
  return (
    <>
      <Plot
        label={tr("Capacitor voltage against time")}
        {...{ x, y: [-v.E * 1.1, v.E * 1.1], at, move: (t) => move(t / x[1]) }}
        xName="t (ms)"
        yName="uC (V)"
        curves={[{ name: "uC(t)", tex: "u_C(t)", points: m.sample(c.u, x) }, ...(swing ? [{ name: tr("Envelope"), k: 2, dash: true, points: m.sample(c.envelope, x, 120) }] : [])]}
        marks={[{ x: at, y: c.u(at) }]}
      />
      <Reader name={tr("Read the curve")} {...{ x, at, move: (t) => move(t / x[1]) }} />
      <Facts rows={[[tr("Regime"), name], ["t", show(at) + " ms", "t"], ["uC(t)", show(c.u(at)) + " V", "u_C(t)"], ["T₀ = 2π√(LC)", show(c.T0) + " ms", "T_0=2\\pi\\sqrt{LC}"], swing && [tr("Pseudo-period T"), show(c.T) + " ms"], [tr("Critical resistance"), show(c.critical) + " Ω", "R_c=2\\sqrt{\\frac{L}{C}}"]]} />
      <Slider name={tr("Total resistance R")} unit="Ω" value={v.R} set={put("R")} min={0} max={500} step={5} most={1e6} />
      <Slider name="L" tex="L" unit="mH" value={v.L} set={put("L")} min={10} max={1000} step={10} least={0.01} most={1e5} />
      <Slider name="C" tex="C" unit="µF" units={[["nF", 0.001, 1, 1000, 1], ["µF", 1, 1, 100, 1]]} value={v.C} set={put("C")} least={0.0001} most={1e5} />
      <Slider name={tr("Starting voltage")} unit="V" value={v.E} set={put("E")} min={1} max={12} step={0.5} least={0.1} most={1000} />
      <Note try={tr("Raise R slowly from 0. At which value do the oscillations disappear?")}>{tr("The capacitor is charged first, then closed on the coil. R includes the coil’s resistance.")}</Note>
    </>
  );
}
function Throw() {
  const [v, put] = useValues({ v: 20, angle: 45, h: 0, g: 9.8 }), [part, move] = useState(0.5);
  const c = m.projectile(v), wide = Math.max(1, c.range * 1.05), x = [0, wide], at = Math.min(part * wide, c.range), t = at / (v.v * Math.cos((v.angle * Math.PI) / 180));
  return (
    <>
      <Plot
        label={tr("Path of the projectile")}
        {...{ x, y: [0, Math.max(1, c.top * 1.12)], at, move: (d) => move(d / wide) }}
        xName="x (m)"
        yName="y (m)"
        curves={[{ name: tr("Path"), points: m.sample(c.y, [0, c.range]) }]}
        marks={[{ x: at, y: c.y(at) }, { x: c.topX, y: c.top, k: 2 }]}
      />
      <Reader name={tr("Follow the projectile")} {...{ x, at, move: (d) => move(d / wide) }} />
      <Facts rows={[["t", show(t, 3) + " s", "t"], ["x", show(at, 3) + " m", "x(t)=v_0\\cos\\alpha\\;t"], ["y", show(Math.max(0, c.y(at)), 3) + " m", "y(t)"], [tr("Range"), show(c.range) + " m"], [tr("Highest point"), show(c.top) + " m"], [tr("Flight time"), show(c.time) + " s"]]} />
      <Slider name={tr("Speed v₀")} unit="m/s" value={v.v} set={put("v")} min={1} max={50} step={1} />
      <Slider name={tr("Angle α")} unit="°" value={v.angle} set={put("angle")} min={0} max={85} step={1} />
      <Slider name={tr("Starting height")} unit="m" value={v.h} set={put("h")} min={0} max={50} step={1} />
      <Slider name="g" tex="g" unit="m/s²" value={v.g} set={put("g")} min={1.6} max={10} step={0.1} />
      <Note try={tr("From the ground, compare the range for 30° and 60°. Then find the angle that throws farthest.")}>{tr("Air resistance is ignored and g is constant. The two drawing scales differ, so angles look distorted.")}</Note>
    </>
  );
}
const nuclei = [["C-14", 5730, "a"], ["I-131", 8.02, "d"], ["Cs-137", 30.1, "a"], ["Rn-222", 3.82, "d"], ["K-40", 1.25, "Ga"]];
function Decay() {
  const [id, pick] = useState("C-14"), [part, move] = useState(0.2);
  const [, half, u] = nuclei.find((n) => n[0] === id), unit = { a: tr("years"), d: tr("days"), Ga: tr("billion years") }[u];
  const c = m.decay({ half }), x = [0, 6 * half], at = part * x[1];
  return (
    <>
      <Picks name={tr("Nucleus")} value={id} set={pick} list={nuclei.map(([n]) => [n, n])} />
      <Plot
        label={tr("Share of nuclei left against time")}
        {...{ x, y: [0, 105], at, move: (t) => move(t / x[1]) }}
        xName={"t (" + unit + ")"}
        yName="N/N₀ (%)"
        curves={[{ name: "N/N₀", points: m.sample((t) => 100 * c.left(t), x) }]}
        marks={[1, 2, 3, 4, 5].map((n) => ({ x: n * half, y: 100 / 2 ** n, k: 2 })).concat({ x: at, y: 100 * c.left(at) })}
      />
      <Reader name={tr("Elapsed time")} {...{ x, at, move: (t) => move(t / x[1]) }} />
      <Facts rows={[["t", show(at) + " " + unit, "t"], [tr("Nuclei left"), show(100 * c.left(at), 3) + " %"], [tr("Half-life"), show(half) + " " + unit], ["λ = ln 2 / t½", show(c.lambda, 3) + " " + unit + "⁻¹", "\\lambda=\\frac{\\ln 2}{t_{1/2}}"], ["τ = 1/λ", show(c.tau, 3) + " " + unit, "\\tau=\\frac{1}{\\lambda}"]]} />
      <Note try={tr("A piece of wood keeps 30% of its carbon-14. Use the curve to estimate its age, then check with t = −ln(N/N₀)/λ.")}>{tr("Rounded half-lives. In an exercise, use the value given in the text. The orange points mark each half-life.")}</Note>
    </>
  );
}
function Titration() {
  const [acid, pick] = useState(4.8), [v, put] = useValues({ Ca: 0.1, Va: 20, Cb: 0.1 }), [part, move] = useState(0.25);
  const c = m.titration({ ...v, pKa: acid }), wide = Math.max(10, Math.ceil((c.Ve * 2) / 10) * 10), x = [0, wide], at = part * wide;
  return (
    <>
      <Picks name={tr("Acid")} value={acid} set={pick} list={[[4.8, tr("Ethanoic acid")], [3.8, tr("Methanoic acid")], [9.2, tr("Ammonium ion")], [null, tr("Strong acid (HCl)")]]} />
      <Plot
        label={tr("pH against the volume of base added")}
        {...{ x, y: [0, 14], at, move: (t) => move(t / wide) }}
        xName="VB (mL)"
        yName="pH"
        curves={[{ name: "pH", points: m.sample(c.pH, x, 600) }]}
        marks={[{ x: c.Ve, y: c.pHe, k: 2 }, ...(acid ? [{ x: c.Ve / 2, y: c.pH(c.Ve / 2), k: 2 }] : []), { x: at, y: c.pH(at) }]}
      />
      <Reader name={tr("Volume of base added")} {...{ x, at, move: (t) => move(t / wide) }} />
      <Facts
        rows={[
          ["VB", show(at, 3) + " mL", "V_B"], ["pH", show(c.pH(at), 3), "pH"],
          [tr("Equivalence"), "V = " + show(c.Ve) + " mL · pH = " + show(c.pHe, 3)],
          acid && [tr("Half-equivalence"), "pH ≈ pKa = " + show(acid)],
          [tr("Indicator that fits"), c.indicators.join(", ") || tr("None of the three usual ones")],
        ]}
      />
      <Slider name="CA" tex="C_A" unit="mol/L" value={v.Ca} set={put("Ca")} min={0.01} max={0.5} step={0.01} />
      <Slider name="VA" tex="V_A" unit="mL" value={v.Va} set={put("Va")} min={5} max={50} step={1} />
      <Slider name="CB" tex="C_B" unit="mol/L" value={v.Cb} set={put("Cb")} min={0.01} max={0.5} step={0.01} />
      <Note try={tr("Compare the pH at equivalence for the strong acid and for ethanoic acid. Why is one above 7?")}>{tr("Titration by a strong base such as sodium hydroxide, at 25 °C, with ideal dilute solutions. The orange points mark equivalence and half-equivalence.")}</Note>
    </>
  );
}
function Genetics() {
  const [two, pick] = useState(true), [v, put] = useValues({ a: "AB/ab", b: "ab/ab", a1: "A/a", b1: "A/a", d: 17 });
  const one = ["A/A", "A/a", "a/a"], pairs = ["AB/AB", "AB/ab", "Ab/aB", "AB/Ab", "AB/aB", "Ab/Ab", "aB/aB", "Ab/ab", "aB/ab", "ab/ab"];
  const [ka, kb, list] = two ? ["a", "b", pairs] : ["a1", "b1", one], r = v.d / 100;
  const pct = (o) => Object.entries(o).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1));
  const result = pct(m.cross(v[ka].split("/"), v[kb].split("/"), two ? r : 0));
  return (
    <>
      <Picks name={tr("Genes")} value={two} set={pick} list={[[false, tr("One gene")], [true, tr("Two genes")]]} />
      <div className="grid even">
        {[[ka, tr("Parent 1")], [kb, tr("Parent 2")]].map(([k, name]) => (
          <label key={k}>{name}<select dir="ltr" value={v[k]} onChange={(e) => put(k)(e.target.value)}>{list.map((g) => <option key={g} value={g}>{g.replace("/", " // ")}</option>)}</select></label>
        ))}
      </div>
      {two && <Slider name={tr("Recombined gametes")} unit="%" value={v.d} set={put("d")} min={0} max={50} step={1} />}
      {two && <small className="block">{v.d === 50 ? tr("Independent genes: all four gametes are equally frequent.") : v.d === 0 ? tr("Total linkage: no crossing-over between the two genes.") : tr("Linked genes, {0} cM apart.", v.d)}</small>}
      <table className="labTable">
        <caption>{tr("Expected offspring")}</caption>
        <thead><tr><th scope="col">{tr("Phenotype")}</th><th scope="col">{tr("Share")}</th><th aria-hidden="true" /></tr></thead>
        <tbody>{result.map(([g, n]) => <tr key={g}><th scope="row" dir="ltr">[{g}]</th><td>{show(n * 100)} %</td><td aria-hidden="true"><i style={{ width: n * 100 + "%" }} /></td></tr>)}</tbody>
      </table>
      <Facts rows={[[tr("Gametes of parent 1"), pct(m.gametes(v[ka].split("/"), two ? r : 0)).map(([g, n]) => g + " " + show(n * 100) + " %").join(" · ")], [tr("Gametes of parent 2"), pct(m.gametes(v[kb].split("/"), two ? r : 0)).map(([g, n]) => g + " " + show(n * 100) + " %").join(" · ")]]} />
      <Note try={tr("Cross AB // ab with ab // ab. Move the slider from 50 to 0 and watch the recombined phenotypes.")}>{tr("Capital letters are dominant alleles. Recombination applies to both parents, so do not use it for a male Drosophila, which has no crossing-over.")}</Note>
    </>
  );
}
const views = { calc: Calculator, graph: Graph, sequence: Sequence, rc: Circuit, rlc: Oscillator, throw: Throw, decay: Decay, titration: Titration, genetics: Genetics };
export function Tool({ at }) {
  const View = views[at];
  return <section className="lab noPrint"><h2>{tr("Change it and watch")}</h2><View /></section>;
}
export default function Lab({ at, open, sub, openSheet }) {
  const names = {
    calc: [tr("Calculator"), Keys, ""],
    graph: [tr("Function grapher"), LineChart, "math"], sequence: [tr("Recursive sequences"), Repeat, "math"],
    rc: [tr("RC and RL circuits"), Zap, "pc"], rlc: [tr("RLC oscillations"), Waves, "pc"], throw: [tr("Projectile"), Send, "pc"],
    decay: [tr("Radioactive decay"), Atom, "pc"], titration: [tr("Acid–base titration"), FlaskConical, "pc"], genetics: [tr("Genetic crosses"), Dna, "svt"],
  };
  const View = views[at];
  if (!View)
    return (
      <>
        <div className="title"><h1>{tr("Lab")}</h1><p>{tr("Change a value and watch what happens. Each tool follows the formulas of your course.")}</p></div>
        <button className="white calcOpen" onClick={() => open("calc")}><Keys />{" "}<span>{tr("Calculator")}</span></button>
        <div className="stack">
        {["math", "pc", "svt"].map((s) => (
          <section key={s}>
            <h2>{tr(sub(s)?.name)}</h2>
            <div className="ways">
              {Object.entries(names).filter(([, n]) => n[2] === s).map(([id, [name, I]]) => <button key={id} className="white" onClick={() => open(id)}><I /><span>{name}</span></button>)}
            </div>
          </section>
        ))}
        </div>
      </>
    );
  const s = sub(names[at][2]), lessons = (s?.lessons || []).filter((l) => m.labLessons[at].includes(l.id));
  return (
    <>
      <button className="link" onClick={() => open("")}>{tr("All tools")}</button>
      <div className="title"><h1>{names[at][0]}</h1></div>
      <section className="lab"><View /></section>
      {!!lessons.length && (
        <section>
          <h2>{tr("Lessons that use it")}</h2>
          {lessons.map((l) => <button key={l.id} className="item" onClick={() => openSheet(s.id, l.id)}><div className="grow"><b dir="auto">{l.name}</b></div><ArrowRight className="flip" /></button>)}
        </section>
      )}
    </>
  );
}
