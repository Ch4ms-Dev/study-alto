"use client";
import { tr } from "./i18n.mjs";
import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ExternalLink, Headphones, Square } from "lucide-react";
import { Formula } from "./formula";
import { keepMissed, Options, Drawing } from "./ways";
import { artFor } from "./art.mjs";
import { diagramFor } from "./diagrams.mjs";
import { partFor } from "./learn.mjs";
import { correction } from "./catalog.mjs";
import { Modal } from "./ui";

// What the coach says without any AI: lesson summaries, checked questions and
// official papers. Each card tells the thread when it is finished.
const French = ({ children }) => <div lang="fr" dir="ltr">{children}</div>;
const useFollow = (ref, on) => useEffect(() => { if (on) ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [on]);

// The lesson, one idea at a time.
export function Explained({ sheet, lesson, colours, voice, end }) {
  const ideas = (sheet.parts || [sheet]).flatMap((x) => [
    ...x.points.map((text, i) => ({ text, part: i ? "" : x.name })),
    { text: x.trick, kind: tr("Trick") },
    { text: x.trap, kind: tr("Common trap") },
  ]);
  const [n, more] = useState(1), last = useRef();
  const drawing = diagramFor(lesson), left = ideas.length - n;
  useFollow(last, n > 1 && n);
  return (
    <>
      {drawing && <Drawing id={drawing} colours={colours?.[drawing] || { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }} />}
      {ideas.slice(0, n).map((x, i) => (
        <div key={i} className={"idea" + (x.kind ? " hint" : "")}>
          {x.part && <h3 lang="fr" dir="ltr">{x.part}</h3>}
          {x.kind && <b>{x.kind}</b>}
          <French><Formula text={x.text} /></French>
        </div>
      ))}
      <div className="row wraprow" ref={last}>
        {left > 0 && <button onClick={() => { more(n + 1); if (left === 1) end(); }}>{tr("Got it, next")}{" "}<ArrowRight className="flip" /></button>}
        <button className="link" onClick={() => voice.say(ideas.slice(0, n).map((x) => (x.kind ? x.kind + ". " : "") + x.text))}>
          {voice.on ? <Square /> : <Headphones />}{" "}{voice.on ? tr("Stop") : tr("Listen")}
        </button>
        {left > 0 && <small className="count">{n} / {ideas.length}</small>}
      </div>
    </>
  );
}
// One question with its answers. A miss comes back tomorrow as a flashcard.
export function Asked({ c, update, today, end }) {
  const [picked, pick] = useState(null);
  return (
    <>
      <div className="ask" lang="fr" dir="ltr"><Formula text={c.q} /></div>
      <Options {...{ c, picked }} choose={(o) => {
        pick(o);
        if (o !== c.a) keepMissed(update, today, [c]);
        end(o === c.a);
      }} />
      <p role="status" className="verdict">{picked === null ? "" : picked === c.a ? tr("Correct.") : tr("Not quite. It will come back tomorrow as a flashcard.")}</p>
    </>
  );
}
// The method for an exercise, one step at a time, with the formulas on request.
export function Guided({ sheet, name, q, end }) {
  const parts = sheet.parts || [];
  const [at, choose] = useState(() => partFor(sheet, q));
  const [n, more] = useState(1), [help, show] = useState(false), last = useRef();
  useFollow(last, (n > 1 || help) && n + help);
  if (!at)
    return (
      <>
        <p>{tr("Which part is your exercise about?")}</p>
        <div className="picks" lang="fr" dir="ltr">{parts.map((x) => <button className="white" key={x.name} onClick={() => choose(x)}>{x.name}</button>)}</div>
      </>
    );
  const left = at.method.length - n;
  return (
    <>
      <p>{tr("This looks like {0}. Do each step on paper, then ask for the next one.", at.name || name)}</p>
      <ol className="way" lang="fr" dir="ltr">
        {at.method.slice(0, n).map((x, i) => <li key={i}><Formula text={x} /></li>)}
      </ol>
      {help && <div className="idea hint"><b>{tr("The essentials")}</b><French>{at.points.map((x) => <Formula key={x} text={x} />)}</French></div>}
      {!left && <div className="idea hint"><b>{tr("Before you finish, check this")}</b><French><Formula text={at.trap} /></French></div>}
      <div className="row wraprow" ref={last}>
        {left > 0 && <button onClick={() => { more(n + 1); if (left === 1) end(); }}>{tr("Done, next step")}{" "}<ArrowRight className="flip" /></button>}
        {!help && <button className="link" onClick={() => show(true)}>{tr("I’m stuck")}</button>}
      </div>
      <small className="block">{tr("This is the method from the lesson summary. The coach cannot check your result: compare it with the correction.")}</small>
    </>
  );
}
export function Papers({ list, name }) {
  return (
    <>
      <p>{tr("{0} national papers cover {1}.", list.length, name)}</p>
      {list.slice(0, 4).map((e) => (
        <div className="paperRow" key={e.url}>
          <b>{e.year}{" "}<small>{tr(e.session)}</small></b>
          <a href={e.url} target="_blank" rel="noreferrer" aria-label={`${tr("Paper")} ${e.year} ${tr(e.session)}`}>{tr("Paper")}{" "}<ExternalLink /></a>
          {correction(e) && <a href={correction(e)} target="_blank" rel="noreferrer" aria-label={`${tr("Correction")} ${e.year} ${tr(e.session)}`}>{tr("Correction")}</a>}
        </div>
      ))}
      {list.length > 4 && <small className="block">{tr("Filter the Exams page by this lesson to see them all.")}</small>}
    </>
  );
}
// Everything there is to set, in one place: the lesson first, the rest folded.
export function Topic({ p, s, lesson, review, pick, close, children }) {
  const [id, show] = useState(s.id), at = p.subjects.find((x) => x.id === id) || s;
  const again = new Set(review.filter((x) => x.s.id === id).slice(0, 3).map((x) => x.l.id));
  const list = [...at.lessons].sort((a, b) => again.has(b.id) - again.has(a.id));
  return (
    <Modal title={tr("What are we working on?")} close={close}>
      <div className="chips" role="group" aria-label={tr("Subject")}>
        {p.subjects.map((x) => <button key={x.id} className="white" aria-pressed={x.id === id} onClick={() => (x.lessons.length ? show(x.id) : pick(x.id, ""))}>{tr(x.name)}</button>)}
      </div>
      <div className="topics">
        {list.map((l) => (
          <button key={l.id} className="item" aria-pressed={l.id === lesson} onClick={() => pick(id, l.id)}>
            <span className="briefArt" aria-hidden="true" style={{ "--art": `url("/art/${artFor(id, l.id)}.svg")` }} />
            <b dir="auto">{l.name}</b>
            {again.has(l.id) && <small className="pill">{tr("To revisit")}</small>}
          </button>
        ))}
      </div>
      <details><summary>{tr("Answer settings")}</summary>{children}</details>
    </Modal>
  );
}
