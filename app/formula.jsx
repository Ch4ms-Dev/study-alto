"use client";
import React, { useEffect, useRef } from "react";

// Formulas as in a textbook, drawn by the bundled KaTeX.
let katex;
async function load() {
  if (!katex) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/math/katex.min.css";
    document.head.appendChild(link);
    katex = (await import(/* @vite-ignore */ new URL("/math/katex.mjs", location.href).href)).default;
  }
  return katex;
}
const options = { throwOnError: false, trust: false, errorColor: "#444", maxSize: 10, maxExpand: 500 };
// A formula that says something on its own gets its own line; a symbol stays in its sentence.
const full = /=|\\(?:iff|equiv|neq|leq?|geq?|approx|to|in|perp|Rightarrow|rightleftharpoons)(?![a-zA-Z])|<|>/;
const tall = /\\(?:d?frac|lim|sum|int|prod|sqrt|overrightarrow|binom|begin)/;
const alone = (tex, before, after) =>
  full.test(tex) && (tall.test(tex) || tex.length > 12) && /(?:^|[:;.,?])\s*$/.test(before) && /^\s*(?:$|[;.,])/.test(after);
// Shrinks a formula wider than the phone, down to a size that can still be read.
function fit(el) {
  el.style.fontSize = "";
  if (el.clientWidth && el.scrollWidth > el.clientWidth + 1) el.style.fontSize = Math.max(0.66, el.clientWidth / el.scrollWidth) + "em";
}
export function Formula({ text }) {
  const ref = useRef();
  useEffect(() => {
    let live = true, watch;
    const node = ref.current;
    node.textContent = text;
    if (!/[\\$]/.test(text)) return;
    async function render() {
      const k = await load();
      if (!live) return;
      const result = document.createDocumentFragment(), wide = [];
      const parts = text.split(/(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$|\$[^$\n]+\$)/g);
      parts.forEach((part, i) => {
        if (i % 2 === 0) {
          // The comma or semicolon after a formula on its own line has done its work.
          const mark = wide.last === i - 1 && part.match(/^\s*[;,.](?=\s|$)\s*/)?.[0];
          if (mark) {
            const el = document.createElement("span");
            el.className = "afterLine";
            el.textContent = mark;
            result.append(el, part.slice(mark.length));
          } else result.append(part);
          return;
        }
        const el = document.createElement("span");
        const cut = part[0] === "$" && !part.startsWith("$$") ? 1 : 2, tex = part.slice(cut, -cut);
        const shown = part.startsWith("\\[") || part.startsWith("$$");
        if (shown || alone(tex, parts[i - 1], parts[i + 1])) { el.className = "line"; wide.push(el); wide.last = i; }
        k.render(shown ? tex : "\\displaystyle " + tex, el, { ...options, displayMode: shown });
        result.appendChild(el);
      });
      node.replaceChildren(result);
      if (!wide.length) return;
      const refit = () => wide.forEach(fit);
      document.fonts?.ready.then(() => live && refit());
      watch = new ResizeObserver(refit);
      watch.observe(node);
    }
    render().catch(() => {});
    return () => {
      live = false;
      watch?.disconnect();
    };
  }, [text]);
  return <p ref={ref} dir="auto" className="formula" />;
}
// One formula inside a label or a value. say = the same thing in plain characters, for
// screen readers and until the drawing is ready.
export function Tex({ children: tex, say }) {
  const ref = useRef();
  useEffect(() => {
    let live = true;
    load().then((k) => {
      if (!live || !ref.current) return;
      k.render("\\displaystyle " + tex, ref.current, { ...options, output: "html" });
      ref.current.previousSibling.className = "unseen";
    }).catch(() => {});
    return () => { live = false; };
  }, [tex]);
  return <span className="tex"><span>{say}</span><span ref={ref} aria-hidden="true" dir="ltr" /></span>;
}
