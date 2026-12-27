"use client";
import { locale, tr } from "./i18n.mjs";
import React, { useRef, useState } from "react";
import { Delete } from "lucide-react";
import { exact, powers, read } from "./lab.mjs";
import { Picks, show, texNumber } from "./labparts";
import { Tex } from "./formula";

// [what the key writes, what it shows, its spoken name]
const keys = () => [
  ["sin("], ["cos("], ["tan("], ["("], [")"],
  ["asin(", "sin⁻¹"], ["acos(", "cos⁻¹"], ["atan(", "tan⁻¹"], ["√(", "√", tr("Square root")], ["^", "xʸ", tr("Power")],
  ["ln("], ["log("], ["e^(", "eˣ", tr("Exponential")], ["²", "x²", tr("Squared")], ["!", "n!", tr("Factorial")],
  ["π"], ["e"], ["C", "nCp", tr("Combinations: 5C2")], ["A", "nAp", tr("Arrangements: 5A2")], ["%"],
  ["7"], ["8"], ["9"], ["back", <Delete key="d" aria-hidden="true" />, tr("Delete")], ["clear", "AC", tr("Clear")],
  ["4"], ["5"], ["6"], ["×"], ["÷"],
  ["1"], ["2"], ["3"], ["+"], ["−"],
  ["0"], [locale().startsWith("fr") ? "," : "."], ["E", "×10ˣ", tr("Times ten to the power")], ["Ans"], ["=", "=", tr("Equals")],
];
const constants = [
  ["c", "3.00E8", "m·s⁻¹"], ["h", "6.63E-34", "J·s"], ["e", "1.60E-19", "C"], ["G", "6.67E-11", "N·m²·kg⁻²"], ["Nₐ", "6.02E23", "mol⁻¹"], ["F", "9.65E4", "C·mol⁻¹"], ["Kₑ", "1E-14", "25 °C"],
];
const plain = (v) => v.replace(/E(-?\d+)/, (_, n) => "×10" + [...n].map((d) => (d === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[d])).join(""));
const science = (v, digits) => { const [a, k] = powers(v, digits); return texNumber(a, digits) + "\\times10^{" + k + "}"; };
const far = (v) => v !== 0 && (Math.abs(v) >= 1e7 || Math.abs(v) < 1e-4);
const saying = (v, digits) => { const [a, k] = powers(v, digits); return far(v) ? show(a, digits) + " × 10^" + k : show(v, digits); };

export default function Calculator() {
  const [text, type] = useState(""), [degrees, angle] = useState(false), [ans, keep] = useState(0), [past, log] = useState([]), [digits, round] = useState(4), [over, finish] = useState(false);
  const caret = useRef(null), field = useRef();
  const comma = locale().startsWith("fr"), options = { calc: true, degrees, ans, comma };
  const expression = read(text, options), value = expression?.f(), ok = Number.isFinite(value);
  const same = ok && exact(value);
  function equals() {
    if (!ok) return;
    keep(value);
    log((all) => [{ text, value, degrees, tex: expression.tex }, ...all].slice(0, 8));
    finish(true);
  }
  function press(k) {
    if (k === "=") return equals();
    if (k === "clear") { caret.current = null; finish(false); return type(""); }
    // After = a number starts again and a sign goes on from the answer.
    const fresh = over && k !== "back", from = fresh ? (/^[+−×÷^²!%]$/.test(k) ? "Ans" : "") : text;
    const at = fresh ? from.length : Math.min(caret.current ?? from.length, from.length);
    finish(false);
    // Delete takes away what one key wrote, such as "sin(".
    const cut = from.slice(0, at).match(/(?:a?sin|a?cos|a?tan|ln|log|√|e\^)\($|Ans$|.$/su)?.[0].length || 0;
    const next = k === "back" ? from.slice(0, at - cut) + from.slice(at) : from.slice(0, at) + k + from.slice(at);
    if (next.length > 80) return;
    caret.current = k === "back" ? at - cut : at + k.length;
    type(next);
  }
  return (
    <div className="calc">
      <div className="screen">
        <input
          ref={field} dir="ltr" value={text} maxLength="80" autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck="false" placeholder="2sin(30)+√3"
          aria-label={tr("Calculation")} aria-invalid={text.trim() && !expression ? true : undefined}
          onChange={(e) => { type(e.target.value); finish(false); caret.current = e.target.selectionStart; }}
          onSelect={(e) => { if (document.activeElement === e.target) caret.current = e.target.selectionStart; }}
          onKeyDown={(e) => e.key === "Enter" && equals()}
        />
        <div className="written">{expression ? <Tex say={text}>{expression.tex}</Tex> : text.trim() ? <small>{tr("Not complete yet")}</small> : null}</div>
        <output aria-live="polite" dir="ltr">
          {!expression ? "" : !ok ? tr("Not defined") : <Tex say={"= " + saying(value, digits)}>{"= " + (far(value) ? science(value, digits) : texNumber(value, digits))}</Tex>}
        </output>
        {ok && (same || (value !== 0 && !far(value) && !Number.isInteger(value))) && (
          <div className="also" dir="ltr">
            {same && <Tex say={tr("Exact form")}>{"= " + same}</Tex>}
            {!far(value) && powers(value)[1] !== 0 && <Tex say={tr("Scientific form")}>{"= " + science(value, digits)}</Tex>}
          </div>
        )}
      </div>
      <div className="keys" dir="ltr">
        {keys().map(([k, face, name]) => (
          <button key={k} type="button" aria-label={name} className={k === "=" ? "" : "white" + (/^[\d.,]$/.test(k) ? " digit" : "")} onClick={() => press(k)}>{face || k.replace("(", k.length > 1 ? "" : "(")}</button>
        ))}
      </div>
      <div className="calcSettings">
        <Picks name={tr("Angles")} value={degrees} set={angle} list={[[false, tr("Radians")], [true, tr("Degrees")]]} />
        <label>{tr("Significant figures")}<select value={digits} onChange={(e) => round(+e.target.value)}>{[2, 3, 4, 6, 10].map((n) => <option key={n}>{n}</option>)}</select></label>
        <label>{tr("Insert a constant")}
          <select value="" onChange={(e) => press(e.target.value)}>
            <option value="">{tr("Choose")}</option>
            {constants.map(([n, v, u]) => <option key={n} value={v}>{n} = {plain(v)} {u}</option>)}
          </select>
        </label>
      </div>
      {past.length > 0 && (
        <section className="past">
          <h3>{tr("Earlier results")}</h3>
          {past.map((x, i) => (
            <button key={past.length - i} type="button" className="item" onClick={() => { type(x.text); angle(x.degrees); caret.current = null; finish(false); }}>
              <Tex say={x.text + " = " + saying(x.value, digits)}>{x.tex + "=" + (far(x.value) ? science(x.value, digits) : texNumber(x.value, digits))}</Tex>
              <small>{x.degrees ? tr("Degrees") : tr("Radians")}</small>
            </button>
          ))}
        </section>
      )}
      <small className="block">{tr("Round at the end, not in the middle: Ans keeps every digit. In the exam, only a non-programmable calculator is allowed.")}</small>
    </div>
  );
}
