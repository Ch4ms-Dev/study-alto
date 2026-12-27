"use client";
import { tr } from "./i18n.mjs";
import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, ToggleLeft, ToggleRight } from "lucide-react";
import * as m from "./lab.mjs";
import { Facts, Note, Picks, Plot, Reader, show, Slider, texNumber, useValues } from "./labparts";
import { Tex } from "./formula";

// One loop with a switch K. Position 1 puts the generator in, position 2 closes the loop
// without it. The student turns K whenever they want and the circuit goes on from there.
// Units: V, kΩ, µF, ms, mA for RC; V, Ω, mH, ms, mA for RL.
const span = (ms) => (ms >= 1000 ? ["s", 1000] : ms < 1 ? ["µs", 0.001] : ["ms", 1]);
function Drawing({ on, turn, coil, current }) {
  return (
    <svg className="circuit" viewBox="0 0 320 156" role="img" aria-label={on ? tr("Circuit with K in position 1: the generator is connected") : tr("Circuit with K in position 2: the generator is disconnected")}>
      <g className="wire">
        <path d="M46 64V26H112M46 78V136H270V104M270 84V48H238M182 48H160M112 74H86V136" />
        <path d="M32 64H60M39 78H53" className="thick" />
        {coil ? <path d="M270 48c14 0 14 14 0 14c14 0 14 14 0 14c14 0 14 14 0 14c14 0 14 14 0 14" /> : <path d="M254 84H286M254 96H286M270 96V104" />}
        <rect x="182" y="38" width="56" height="20" />
      </g>
      {coil && <path className="gap" d="M270 50V102" />}
      <g className="blade" onClick={turn}>
        <rect x="98" y="12" width="76" height="76" fill="transparent" />
        <line x1="160" y1="48" x2="114" y2={on ? 27 : 73} />
        <circle cx="112" cy="26" r="4" /><circle cx="112" cy="74" r="4" /><circle cx="160" cy="48" r="4" />
      </g>
      {Math.abs(current) > 0.01 && <path className="flow" d={current > 0 ? "M168 36h10m-4 -4l4 4l-4 4" : "M178 36h-10m4 -4l-4 4l4 4"} />}
      <text x="16" y="75">E</text><text x="102" y="17">1</text><text x="102" y="94">2</text><text x="156" y="68">K</text><text x="205" y="32">R</text><text x="294" y="82">{coil ? "L, r" : "C"}</text>
    </svg>
  );
}
const ohms = [["Ω", 0.001, 10, 1000, 10], ["kΩ", 1, 0.1, 100, 0.1]], farads = [["nF", 0.001, 1, 1000, 1], ["µF", 1, 1, 1000, 1], ["mF", 1000, 0.1, 10, 0.1]];
const begin = { E: 6, R: 1, R2: 1, C: 100, U0: 0, Rl: 100, r: 10, L: 500, I0: 0, wide: 6 };
export default function Circuit({ first = "rc" }) {
  const [kind, pick] = useState(first), [v, put] = useValues(begin), [apart, split] = useState(false);
  const [part, move] = useState(0.2), [flips, turnAt] = useState([]), [from, begins] = useState(true), [curve, draw] = useState("u"), [tangent, touch] = useState(true), [kept, hold] = useState(null), [playing, play] = useState(false);
  const coil = kind === "rl", R2 = apart ? v.R2 : v.R;
  const tau = coil ? m.rl({ E: v.E, R: v.Rl, r: v.r, L: v.L }).tau : m.rc({ ...v, charge: true }).tau, tau2 = coil ? tau : R2 * v.C;
  const wide = v.wide * Math.max(tau, tau2), [unit, size] = span(wide / 3), x = [0, wide / size], t = part * wide;
  const law = m.switched({
    start: coil ? v.I0 : v.U0, on: from, flips: flips.map((f) => f * wide),
    yes: { end: coil ? (1000 * v.E) / (v.Rl + v.r) : v.E, tau }, no: { end: 0, tau: tau2 },
  });
  const now = law.part(t), on = now.on, source = (at) => (law.part(at).on ? v.E : 0);
  // Every quantity comes from the one that cannot jump.
  const i = coil ? law.at : (at) => (source(at) - law.at(at)) / (law.part(at).on ? v.R : R2);
  const uR = coil ? (at) => (v.Rl * law.at(at)) / 1000 : (at) => source(at) - law.at(at);
  const main = coil ? (at) => source(at) - uR(at) : law.at;
  const energy = coil ? (at) => (v.L * law.at(at) ** 2) / 2000 : (at) => (v.C * law.at(at) ** 2) / 2;
  const part1 = coil ? ["uL", "u_L"] : ["uC", "u_C"];
  const sets = {
    u: { name: tr("Voltages"), y: "u (V)", list: [[...part1, main], ["uR", "u_R", uR]] },
    i: { name: tr("Current"), y: "i (mA)", list: [["i", "i", i]] },
    ...(coil ? {} : { q: { name: tr("Charge"), y: "q (µC)", list: [["q", "q", (at) => v.C * law.at(at)]] } }),
    w: { name: tr("Energy"), y: "E (µJ)", list: [[coil ? "Em" : "Ee", coil ? "E_m" : "E_e", energy]] },
  };
  const shown = sets[curve] ? curve : "u", set = sets[shown], lead = shown === "u" && coil ? set.list[1] : set.list[0], f = lead[2];
  const trace = (g, a = 0, b = wide) => m.sample((s) => g(s * size), [a / size, b / size]);
  // The tangent meets the final value one τ later, wherever it is drawn.
  const smooth = shown === "i" ? coil : shown !== "w", h = wide * 1e-6;
  const slope = (f(t + h) - f(t)) / h, line = tangent && smooth && Math.abs(slope * wide) > 1e-6 && [[t / size, f(t)], [Math.min(wide, t + now.tau) / size, f(t) + slope * Math.min(wide - t, now.tau)]];
  const ghost = kept?.kind === kind && kept.curve === shown && kept;
  const curves = set.list.flatMap(([name, tex, g], n) => playing ? [{ name: name + "+", k: n + 1, faint: true, points: trace(g) }, { name, tex, k: n + 1, points: trace(g, 0, Math.max(h, t)) }] : [{ name, tex, k: n + 1, points: trace(g) }]);
  if (shown === "u") curves.push({ name: "E", tex: "E", k: 3, dash: true, points: [[0, v.E], [x[1], v.E]] });
  if (line && !playing) curves.push({ name: tr("Tangent"), k: 4, dash: true, points: line });
  if (ghost) curves.push({ name: ghost.name, k: 3, points: ghost.points.map(([a, b]) => [a / size, b]) });
  const all = curves.filter((c) => c.k !== 4).flatMap((c) => c.points.map((q) => q[1])), lo = Math.min(0, ...all), hi = Math.max(0, ...all), room = (hi - lo || 1) * 0.09;
  const clock = useRef(0);
  useEffect(() => {
    if (!playing) return;
    let id, last;
    const step = (now) => {
      clock.current = Math.min(1, clock.current + (last ? (now - last) / 9000 : 0));
      last = now;
      move(clock.current);
      if (clock.current >= 1) play(false);
      else id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [playing]);
  function start() {
    if (part >= 1) move(0);
    clock.current = part >= 1 ? 0 : part;
    play(!playing);
  }
  // Turning K at t = 0 changes how the story starts. Later turns are forgotten.
  function turn() {
    if (part < 0.005) { begins(!from); turnAt([]); }
    else turnAt((old) => [...old.filter((k) => k < part - 1e-6), part]);
  }
  const back = () => { play(false); move(0.2); turnAt([]); begins(true); hold(null); };
  const change = (id) => { back(); pick(id); };
  const time = (ms) => { const [u, k] = span(ms); return show(ms / k) + " " + u; };
  const quantity = coil ? "i" : "u_C", first_ = texNumber(now.end, 3), gap = now.from - now.end;
  const solution = Math.abs(gap) < 1e-9 ? `${quantity}(t)=${first_}` :
    `${quantity}(t)=${now.end ? first_ : ""}${gap < 0 ? "-" : now.end ? "+" : ""}${texNumber(Math.abs(gap), 3)}\\,e^{-\\frac{${now.t ? "t-" + texNumber(now.t / size, 3) : "t"}}{${texNumber(now.tau / size, 3)}}}`;
  const equation = coil ? `L\\,\\frac{di}{dt}+(R+r)\\,i=${on ? "E" : "0"}` : `${on || !apart ? "R" : "R'"}C\\,\\frac{du_C}{dt}+u_C=${on ? "E" : "0"}`;
  const K = on ? ToggleLeft : ToggleRight;
  return (
    <>
      <Picks name={tr("Circuit")} value={kind} set={change} list={[["rc", tr("RC circuit")], ["rl", tr("RL circuit")]]} />
      <Drawing {...{ on, turn, coil }} current={i(t) / ((1000 * v.E) / (coil ? v.Rl + v.r : 1000 * Math.min(v.R, R2)))} />
      <div className="row wraprow circuitKeys">
        <button type="button" onClick={turn}><K aria-hidden="true" />{" "}{on ? tr("Turn K to position 2") : tr("Turn K to position 1")}</button>
        <button type="button" className="white" onClick={start}>{playing ? <Pause /> : <Play />}{" "}{playing ? tr("Pause") : tr("Run the time")}</button>
        <button type="button" className="link" onClick={back}><RotateCcw />{" "}{tr("Start again")}</button>
      </div>
      <p role="status" className="phase"><b>{tr("K in position {0}", on ? 1 : 2)}</b>{" · "}{coil ? (on ? tr("The current builds up in the coil.") : tr("The coil gives its energy back.")) : law.at(t) < now.end - 1e-9 || (on && Math.abs(gap) < 1e-9) ? tr("The capacitor charges.") : tr("The capacitor discharges.")}</p>
      <Picks name={tr("Curve")} value={shown} set={draw} list={Object.entries(sets).map(([id, s]) => [id, s.name])} />
      <Plot
        label={tr("{0} against time", set.name)}
        {...{ x, y: [lo - (lo < 0 ? room : 0), hi + room], at: t / size, move: (s) => { play(false); move((s * size) / wide); } }}
        xName={"t (" + unit + ")"}
        yName={set.y}
        curves={curves}
        marks={set.list.map(([, , g], n) => ({ x: t / size, y: g(t), k: n + 1 }))}
      />
      <Reader name={tr("Read the curve")} x={x} at={t / size} move={(s) => { play(false); move((s * size) / wide); }} />
      <Facts
        rows={[
          ["t", time(t), "t"],
          [part1[0] + "(t)", show(main(t)) + " V", part1[1] + "(t)"],
          ["uR(t)", show(uR(t)) + " V", "u_R(t)"],
          ["i(t)", show(i(t)) + " mA", "i(t)"],
          !coil && ["q(t)", show(v.C * law.at(t)) + " µC", "q(t)=C\\,u_C"],
          [tr("Stored energy"), show(energy(t)) + " µJ", coil ? "E_m=\\tfrac12 L\\,i^2" : "E_e=\\tfrac12 C\\,u_C^2"],
          [coil ? "τ = L/(R+r)" : "τ = RC", time(now.tau), coil ? "\\tau=\\frac{L}{R+r}" : on || !apart ? "\\tau=RC" : "\\tau=R'C"],
          ["t½ = τ ln 2", time(now.tau * Math.LN2), "t_{1/2}=\\tau\\ln 2"],
          coil && ["I = E/(R+r)", show((1000 * v.E) / (v.Rl + v.r)) + " mA", "I=\\frac{E}{R+r}"],
        ]}
      />
      <div className="law">
        <b>{tr("What the course writes")}</b>
        <Tex say={tr("Differential equation of this phase")}>{equation}</Tex>
        <Tex say={tr("Solution of this phase with your values")}>{solution + "\\quad(\\text{" + (coil ? "mA" : "V") + "},\\ " + (unit === "µs" ? "\\mu\\text{s}" : "\\text{" + unit + "}") + ")"}</Tex>
      </div>
      <h3>{tr("Settings")}</h3>
      <Slider name="E" tex="E" unit="V" value={v.E} set={put("E")} min={1} max={24} step={0.5} least={0.1} most={1000} />
      {coil ? (
        <>
          <Slider name="R" tex="R" unit="Ω" value={v.Rl} set={put("Rl")} min={10} max={1000} step={10} least={1} most={1e6} />
          <Slider name={tr("Coil resistance r")} unit="Ω" value={v.r} set={put("r")} min={0} max={100} step={1} most={1e4} />
          <Slider name="L" tex="L" unit="mH" units={[["mH", 1, 10, 1000, 10], ["H", 1000, 0.1, 10, 0.1]]} value={v.L} set={put("L")} least={0.1} most={1e5} />
          <Slider name={tr("Current at t = 0")} unit="mA" value={v.I0} set={put("I0")} min={0} max={200} step={1} most={1e4} />
        </>
      ) : (
        <>
          <Slider name="R" tex="R" unit="kΩ" units={ohms} value={v.R} set={put("R")} least={0.001} most={1e4} />
          <label className="check"><input type="checkbox" checked={apart} onChange={(e) => split(e.target.checked)} />{tr("Another resistor R′ in position 2")}</label>
          {apart && <Slider name="R′" tex="R'" unit="kΩ" units={ohms} value={v.R2} set={put("R2")} least={0.001} most={1e4} />}
          <Slider name="C" tex="C" unit="µF" units={farads} value={v.C} set={put("C")} least={0.001} most={1e5} />
          <Slider name={tr("Voltage at t = 0")} unit="V" value={v.U0} set={put("U0")} min={-24} max={24} step={0.5} least={-1000} most={1000} />
        </>
      )}
      <Slider name={tr("Time shown, in τ")} value={v.wide} set={put("wide")} min={2} max={20} step={1} />
      <label className="check"><input type="checkbox" checked={tangent} onChange={(e) => touch(e.target.checked)} />{tr("Draw the tangent at the reader")}</label>
      <div className="row wraprow">
        <button type="button" className="white" onClick={() => hold({ kind, curve: shown, name: tr("Before: {0}", coil ? `R = ${show(v.Rl)} Ω, L = ${show(v.L)} mH` : `R = ${show(v.R)} kΩ, C = ${show(v.C)} µF`), points: m.sample(f, [0, wide]) })}>{tr("Keep this curve to compare")}</button>
        {ghost && <button type="button" className="link" onClick={() => hold(null)}>{tr("Remove it")}</button>}
      </div>
      <Note try={tr("Set the reader on t = τ. Which share of the final value do you read? Change R and check again.")}>
        {coil ? tr("Ideal generator and components, and K turns instantly. The current in the coil never jumps.") : tr("Ideal generator and components. The voltage of the capacitor never jumps, but the current does when K turns.")}
      </Note>
    </>
  );
}
