"use client";
import React, { useEffect, useRef } from "react";
import { Activity, Atom, Book, Feather, Languages as LanguagesIcon, Leaf, Radical, X } from "lucide-react";
import { language, languages, locale, setLanguage, tr } from "./i18n.mjs";
import { date } from "./engine.mjs";
const icons = {
  math: Radical,
  pc: Atom,
  svt: Leaf,
  english: LanguagesIcon,
  philosophy: Feather,
  sport: Activity,
};
export const stages = ["Not started", "In progress", "Finished"];
export const fmt = (s, long = false) =>
  date(s).toLocaleDateString(
    locale(),
    long
      ? { weekday: "long", day: "numeric", month: "long", year: "numeric" }
      : { weekday: "short", day: "numeric", month: "short" },
  );
export const form = (e) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget));
};
export function Btn({ title, children, ...props }) {
  return (
    <button
      type="button"
      className="icon"
      aria-label={title}
      title={title}
      {...props}
    >
      {children}
    </button>
  );
}
export function Tag({ s }) {
  const I = icons[s?.id] || Book;
  return (
    <span className={"tile c" + (s?.color ?? 0)}>
      <I />
    </span>
  );
}
export function Bar({ n }) {
  return (
    <div className="bar">
      <i style={{ width: n + "%" }} />
    </div>
  );
}
export function Modal({ title, close, children }) {
  const titleId = React.useId();
  const ref = useRef();
  useEffect(() => {
    let d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-labelledby={titleId}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="inner">
        <div className="row between dialogHead">
          <h2 id={titleId}>{title}</h2>
          <Btn title={tr("Close")} onClick={close}>
            <X />
          </Btn>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Languages() {
  return (
    <div className="langs" role="group" aria-label={tr("Language")}>
      {languages.map(([id, name, short]) => (
        <button
          type="button"
          key={id}
          lang={id}
          className={language() === id ? "" : "white"}
          aria-pressed={language() === id}
          aria-label={name}
          onClick={() => language() !== id && setLanguage(id)}
        >
          <span className="full">{name}</span>
          <span className="short">{short}</span>
        </button>
      ))}
    </div>
  );
}
