"use client";
import { locale, tr } from "./i18n.mjs";
import React, { useId, useState } from "react";
import * as m from "./lab.mjs";
import { Tex } from "./formula";

export const show = (x, digits = 4) => (x === null || !Number.isFinite(x) ? "–" : Number(x.toPrecision(digits)).toLocaleString(locale(), { maximumFractionDigits: 6 }));
// The same number written for a formula: 0,5 and 1 000 in French.
export const texNumber = (x, digits = 4) => show(x, digits).replace(",", "{,}").replace(/\s/g, "\\,");
export const Name = ({ tex, children }) => (tex ? <Tex say={children}>{tex}</Tex> : children);
// A slider with its number beside it. The number can be typed, and can go past the slider
// up to `most`. units = [[label, size, min, max, step]…] when the student can choose one.
export function Slider({ name, tex, unit = "", units, value, set, min, max, step, least = min, most = max }) {
  const [draft, type] = useState(null), [at, choose] = useState(() => Math.max(0, units?.findIndex(([n]) => n === unit) ?? 0));
  const u = units?.[at], size = u ? u[1] : 1, now = value / size;
  const [lo, hi, by] = u ? [u[2], u[3], u[4]] : [min, max, step];
  const typed = draft === null ? null : Number(draft.replace(",", ".").replace(/[−–]/g, "-"));
  const fits = (x) => Number.isFinite(x) && x * size >= least && x * size <= most;
  const wrong = draft !== null && (draft.trim() === "" || !fits(typed));
  return (
    <div className="labSlider">
      <div className="labName">
        <label>
          <span><Name tex={tex}>{name}</Name></span>
          <input type="text" dir="ltr" inputMode={least < 0 ? "text" : "decimal"} maxLength="12" autoComplete="off" aria-invalid={wrong || undefined}
            value={draft ?? String(Number(now.toPrecision(6))).replace(".", locale().startsWith("fr") ? "," : ".")}
            onChange={(e) => { type(e.target.value); const x = Number(e.target.value.replace(",", ".").replace(/[−–]/g, "-")); if (e.target.value.trim() && fits(x)) set(x * size); }}
            onBlur={() => type(null)} />
        </label>
        {units ? (
          <select dir="ltr" aria-label={tr("Unit of {0}", name)} value={at} onChange={(e) => { type(null); choose(+e.target.value); }}>
            {units.map(([n], i) => <option key={n} value={i}>{n}</option>)}
          </select>
        ) : unit && <span className="unit" dir="ltr">{unit}</span>}
      </div>
      <input type="range" dir="ltr" aria-label={name} min={lo} max={hi} step={by} value={Math.min(hi, Math.max(lo, now))} onChange={(e) => { type(null); set(Number(e.target.value) * size); }} />
      {wrong && <small role="status" className="block">{tr("Use a number from {0} to {1}.", show(least / size), show(most / size))}</small>}
    </div>
  );
}
// Curves share one axis. Moving over the drawing, or the slider under it, reads the values.
const W = 360, H = 250, L = 46, R = 10, T = 12, B = 34;
export function Plot({ label, x, y, curves, marks = [], shade, xName, yName, at, move }) {
  const clip = "c" + useId().replace(/\W/g, "");
  const X = (v) => L + ((v - x[0]) / (x[1] - x[0])) * (W - L - R), Y = (v) => H - B - ((v - y[0]) / (y[1] - y[0])) * (H - T - B);
  const path = (points) => m.pieces(points, y).map((p) => "M" + p.map(([a, b]) => X(a).toFixed(1) + " " + Math.max(-900, Math.min(1200, Y(b))).toFixed(1)).join("L")).join("");
  const read = (e) => {
    const box = e.currentTarget.getBoundingClientRect(), v = ((e.clientX - box.left) / box.width) * W;
    move(Math.max(x[0], Math.min(x[1], x[0] + ((v - L) / (W - L - R)) * (x[1] - x[0]))));
  };
  const small = (v) => Number(v.toPrecision(3)).toLocaleString(locale(), { maximumFractionDigits: 6 });
  return (
    <figure className="plot" dir="ltr">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} onPointerDown={move && read} onPointerMove={move && read}>
        <clipPath id={clip}><rect x={L} y={T} width={W - L - R} height={H - T - B} /></clipPath>
        {m.ticks(...x).map((v) => <g key={v}><line className={v === 0 ? "axis" : "gridline"} x1={X(v)} x2={X(v)} y1={T} y2={H - B} /><text x={X(v)} y={H - B + 14} textAnchor="middle">{small(v)}</text></g>)}
        {m.ticks(...y).map((v) => <g key={v}><line className={v === 0 ? "axis" : "gridline"} x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} /><text x={L - 5} y={Y(v) + 3.5} textAnchor="end">{small(v)}</text></g>)}
        <text x={W - R} y={H - 5} textAnchor="end">{xName}</text>
        <text x={L + 4} y={T + 9}>{yName}</text>
        <g clipPath={`url(#${clip})`}>
          {shade && <path className="shade" d={`M${X(shade[0][0])} ${Y(0)}L${shade.map(([a, b]) => X(a).toFixed(1) + " " + Math.max(-900, Math.min(1200, Y(b))).toFixed(1)).join("L")}L${X(shade.at(-1)[0])} ${Y(0)}Z`} />}
          {curves.map((c) => <path key={c.name} className={"curve s" + (c.k || 1) + (c.dash ? " dash" : "") + (c.faint ? " faint" : "")} d={path(c.points)} />)}
          {at != null && <line className="reader" x1={X(at)} x2={X(at)} y1={T} y2={H - B} />}
          {marks.map((p, i) => Number.isFinite(p.y) && <circle key={i} className={"s" + (p.k || 1)} cx={X(p.x)} cy={Y(p.y)} r="4.5" />)}
        </g>
      </svg>
      {curves.length > 1 && <figcaption>{curves.filter((c) => !c.faint).map((c) => <span key={c.name}><i className={"s" + (c.k || 1) + (c.dash ? " dash" : "")} /><Name tex={c.tex}>{c.name}</Name></span>)}</figcaption>}
    </figure>
  );
}
export const Reader = ({ name, x, at, move }) => (
  <label className="labSlider"><span>{name}</span><input type="range" dir="ltr" min={x[0]} max={x[1]} step={(x[1] - x[0]) / 400} value={at} onChange={(e) => move(Number(e.target.value))} /></label>
);
export const Facts = ({ rows }) => (
  <dl className="facts">{rows.filter(Boolean).map(([n, v, tex]) => <div key={n}><dt><Name tex={tex}>{n}</Name></dt><dd dir="auto">{v}</dd></div>)}</dl>
);
export const Picks = ({ name, list, value, set }) => (
  <div className="row wraprow choice" role="group" aria-label={name}>
    {list.map(([id, text]) => <button key={text} className={id === value ? "" : "white"} aria-pressed={id === value} onClick={() => set(id)}>{text}</button>)}
  </div>
);
export const useValues = (start) => {
  const [v, set] = useState(start);
  return [v, (k) => (x) => set((old) => ({ ...old, [k]: x }))];
};

export const Note = ({ try: task, children }) => (
  <div className="tip"><b>{tr("Try this")}</b><p>{task}</p><small className="block">{children}</small></div>
);
