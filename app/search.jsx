"use client";
import { tr } from "./i18n.mjs";
import React, { useState } from "react";
import exams from "./exams.json";
import { searchKey } from "./catalog.mjs";
import { Modal, fmt } from "./ui";

export default function Search({ p, close, go, nav, sub, openLesson, openSheet, showPaper, modal }) {
  const [q, type] = useState("");
  const words = searchKey(q).split(/\s+/).filter(Boolean);
  const hit = (...text) => {
    const key = searchKey(text.filter(Boolean).join(" "));
    return words.every((w) => key.includes(w));
  };
  const run = (f) => () => {
    close();
    f();
  };
  const groups = !words.length
    ? []
    : [
        [tr("Pages"), nav.map(([name], i) => [tr(name), i]).filter(([n]) => hit(n)).map(([n, i]) => [n, "", run(() => go(i))])],
        [tr("Lessons"), p.subjects.flatMap((s) => s.lessons.filter((l) => hit(l.name, s.name, tr(s.name))).map((l) => [l.name, tr(s.name), run(() => openLesson(s, l))]))],
        [tr("Exam papers"), exams.filter((e) => hit(sub(e.subject)?.name || e.subject, tr(sub(e.subject)?.name), e.year, e.session, tr(e.session), ...e.lessons)).map((e) => [tr(sub(e.subject)?.name || e.subject) + " " + e.year, tr(e.session), run(() => showPaper(e))])],
        [tr("Files"), p.files.filter((f) => hit(f.name)).map((f) => [f.name, "", run(() => go(4))])],
        [tr("Flashcards"), (p.cards || []).filter((c) => hit(c.q, c.a)).map((c) => [c.q, tr(sub(c.sub)?.name), run(() => go(8))])],
        [tr("My notes"), p.subjects.flatMap((s) => s.lessons.filter((l) => l.note && hit(l.note)).map((l) => [l.note.slice(0, 90), l.name, run(() => openSheet(s.id, l.id))]))],
        [tr("Study notes"), p.logs.filter((l) => l.note && hit(l.note)).map((l) => [l.note, fmt(l.date), () => modal({ type: "log", log: l })])],
      ].filter(([, rows]) => rows.length);
  return (
    <Modal title={tr("Search")} close={close}>
      <input
        autoFocus
        type="search"
        aria-label={tr("Search lessons, papers, files and cards")}
        placeholder={tr("Lesson, exam year, file, flashcard…")}
        value={q}
        maxLength="80"
        onChange={(e) => type(e.target.value)}
      />
      <div aria-live="polite" className="results">
        {!!words.length && !groups.length && <p>{tr("Nothing found.")}</p>}
        {groups.map(([name, rows]) => (
          <div key={name}>
            <h3>{name}</h3>
            {rows.slice(0, 6).map(([text, more, open], i) => (
              <button type="button" className="item" key={i} onClick={open}>
                <span className="grow" dir="auto">{text}</span>
                <small>{more}</small>
              </button>
            ))}
            {rows.length > 6 && <small>{tr("More results: {0}. Add a word to narrow them.", rows.length - 6)}</small>}
          </div>
        ))}
      </div>
    </Modal>
  );
}
