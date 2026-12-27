"use client";
import { locale, tr } from "./i18n.mjs";
import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AlertTriangle, ArrowRight, Check, Layers, Lightbulb, MessageCircle, Palette, Play, Printer } from "lucide-react";
import { searchKey } from "./catalog.mjs";
import { checklist, finished, standing } from "./pacing.mjs";
import { deck } from "./guide.mjs";
import { chapterSheets, partsOf } from "./chapters.mjs";
import { Formula } from "./formula";
import Ways, { MixedQuiz, OneQuestion } from "./ways";
import { labFor } from "./lab.mjs";
import { altitude } from "./stats.mjs";
import { diagramFor } from "./diagrams.mjs";
import { artFor } from "./art.mjs";
import { LessonSets } from "./exercises";

// The lesson still reads without its tool, for example offline.
const Tool = lazy(() => import("./lab").then((m) => ({ default: m.Tool })).catch(() => ({ default: () => null })));
const Cours = lazy(() => import("./cours").catch(() => ({ default: () => null })));
let cache;
export const loadSheets = async () => (cache ||= chapterSheets((await import("./sheets.json")).default));
export function useSheets() {
  const [s, set] = useState(cache);
  useEffect(() => {
    loadSheets().then(set, () => {});
  }, []);
  return s;
}
// Saved after a short pause and when the page closes, not on every letter.
export function Note({ note = "", save }) {
  const [text, set] = useState(null), wait = useRef(), last = useRef();
  last.current = { text, note, save };
  function keep() {
    clearTimeout(wait.current);
    const { text: now, note: old, save: put } = last.current;
    if (now !== null && now !== old) put(now);
  }
  useEffect(() => () => keep(), []);
  return (
    <section className="lessonNote">
      <h2>{tr("My notes")}</h2>
      <textarea
        aria-label={tr("My notes")}
        dir="auto"
        maxLength="4000"
        placeholder={tr("What your teacher insisted on, an example that helped you, a question to ask…")}
        value={text ?? note}
        onChange={(e) => {
          set(e.target.value);
          clearTimeout(wait.current);
          wait.current = setTimeout(() => { keep(); set(null); }, 900);
        }}
        onBlur={() => { keep(); set(null); }}
      />
      <p className="printOnly" dir="auto">{text ?? note}</p>
      <small className="block noPrint">{tr("Saved with your plan. Only you can see them.")}</small>
    </section>
  );
}
// The lesson pages load only when a test quiz needs them.
export function TestQuiz(props) {
  const sheets = useSheets();
  return sheets ? <MixedQuiz sheets={sheets} {...props} /> : null;
}
const core = ["math", "pc", "svt"];
export function HomeQuestion({ p, ...props }) {
  const sheets = useSheets();
  const started = p.subjects.filter((s) => core.includes(s.id)).flatMap((s) => s.lessons.filter((l) => l.stage > 0 && sheets?.[l.id]).map((l) => ({ s, l })));
  return started.length ? <OneQuestion {...{ sheets, lessons: started }} {...props} /> : null;
}
// The summary of a lesson, or of one part of a longer chapter.
function Part({ sheet, tool }) {
  const H = sheet.name ? "h3" : "h2";
  return (
    <div className="chapterPart">
      {sheet.name && <h2 lang="fr" dir="ltr">{sheet.name}</h2>}
      <section>
        <H>{tr("The essentials")}</H>
        <ul lang="fr" dir="ltr">{sheet.points.map((x) => <li key={x}><Formula text={x} /></li>)}</ul>
      </section>
      {tool && <Suspense fallback={null}><Tool at={tool} /></Suspense>}
      {sheet.method?.length > 0 && (
        <section>
          <H>{tr("Method, step by step")}</H>
          <ol lang="fr" dir="ltr">{sheet.method.map((x) => <li key={x}><Formula text={x} /></li>)}</ol>
        </section>
      )}
      <div className="grid even">
        <section className="tipbox">
          <h3><Lightbulb />{" "}{tr("Trick")}</h3>
          <div lang="fr" dir="ltr"><Formula text={sheet.trick} /></div>
        </section>
        <section className="tipbox">
          <h3><AlertTriangle />{" "}{tr("Common trap")}</h3>
          <div lang="fr" dir="ltr"><Formula text={sheet.trap} /></div>
        </section>
      </div>
    </div>
  );
}
export default function Lessons({ p, update, today, sub, message, tutor, study, at, open, lab }) {
  const sheets = useSheets();
  const [find, search] = useState(""), [gain, climbed] = useState(null);
  const s = sub(at.sub) || sub("math") || p.subjects[0];
  const l = s.lessons.find((x) => x.id === at.lesson);
  const sheet = l && sheets?.[l.id];
  const now = standing(p, s, today)?.current;
  const mine = p.cards || [];
  const cards = sheet ? deck(sheet, s.id, l.id) : [];
  const missing = cards.filter((c) => !mine.some((x) => x.id === c.id));
  const change = (diff) =>
    update((plan) => ({ subjects: plan.subjects.map((x) => x.id !== s.id ? x : { ...x, lessons: x.lessons.map((y) => (y.id === l.id ? { ...y, ...diff } : y)) }) }));
  if (l) {
    const i = s.lessons.indexOf(l), next = s.lessons[i + 1];
    return (
      <article className="sheet">
        <button className="link noPrint" onClick={() => open({ sub: s.id })}>{tr("All lessons")}</button>
        <div className="sheetTop">
          <div>
            <div className="eyebrow">{tr(s.name)}</div>
            <h1 dir="auto">{l.name}</h1>
          </div>
          <span className={"briefArt c" + s.color} aria-hidden="true" style={{ "--art": `url("/art/${artFor(s.id, l.id)}.svg")` }} />
        </div>
        <div className="row wraprow noPrint">
          <button onClick={() => study(s.id, l.id)}><Play />{" "}{tr("Study this for 25 min")}</button>
          <button className="white" onClick={() => tutor(s.id, l.id)}><MessageCircle />{" "}{tr("Ask the coach")}</button>
          <button className="white" aria-pressed={finished(l)} onClick={() => {
            const done = finished(l), next = done ? { stage: 1, ex: false } : { stage: 2, ex: true };
            change(next);
            const after = { ...p, subjects: p.subjects.map((x) => (x.id === s.id ? { ...x, lessons: x.lessons.map((y) => (y.id === l.id ? { ...y, ...next } : y)) } : x)) };
            climbed(!done && core.includes(s.id) ? { id: l.id, up: altitude(after) - altitude(p), at: altitude(after) } : null);
          }}>
            <Check />{" "}{finished(l) ? tr("Finished") : tr("Mark as finished")}
          </button>
        </div>
        {gain?.id === l.id && (
          <div className="gain noPrint" role="status">
            <strong>{tr("+{0} m", gain.up)}</strong>
            <span>{tr("Lesson finished. You are at {0} m.", gain.at.toLocaleString(locale()))}</span>
          </div>
        )}
        {sheet ? (
          <>
            <Suspense fallback={null}><Cours id={l.id} /></Suspense>
            {(sheet.parts || [sheet]).map((x, n) => (
              <Part key={l.id + n} sheet={x} tool={!n && labFor(l.id)} />
            ))}
            <Ways key={l.id} {...{ p, update, today, s, l, sheet, sheets, message, lab }} />
            <section>
              <h2>{tr("Test yourself")}</h2>
              {sheet.cards.map(([q, a]) => (
                <details className="quiz" key={q} lang="fr" dir="ltr">
                  <summary><Formula text={q} /></summary>
                  <Formula text={a} />
                </details>
              ))}
              <button
                className="soft"
                disabled={!missing.length}
                onClick={() => {
                  update((plan) => ({ cards: [...(plan.cards || []), ...missing], decks: { ...plan.decks, [l.id]: today } }));
                  message(tr("Cards added"));
                }}
              >
                <Layers />{" "}{missing.length ? tr("Add to my flashcards") : tr("In your flashcards")}
              </button>
            </section>
            <small className="block">{tr("Written for Study Alto as a memory aid. Your teacher’s course comes first.")}</small>
          </>
        ) : (
          <section>
            {partsOf(l.id).length > 0 && <><h2>{tr("In this lesson")}</h2><ul dir="auto">{partsOf(l.id).map(([id, name]) => <li key={id}>{name}</li>)}</ul></>}
            <p>{sheets ? tr("No summary for this lesson yet. Use your own notes, or ask the coach.") : tr("Loading…")}</p>
          </section>
        )}
        {core.includes(s.id) && <section><h2>{tr("Exercises for this lesson")}</h2><LessonSets key={l.id} {...{ p, update, s, l, today, message }} /></section>}
        <Note key={"note" + l.id} note={l.note} save={(note) => change({ note })} />
        {checklist(l).length > 0 && (
          <section>
            <h2>{tr("You are ready when you can")}</h2>
            <ul lang="fr" dir="ltr">{checklist(l).map((x) => <li key={x}><Formula text={x} /></li>)}</ul>
          </section>
        )}
        {next && <button className="item noPrint" onClick={() => open({ sub: s.id, lesson: next.id })}><div className="grow"><small className="block">{tr("Next lesson")}</small><b dir="auto">{next.name}</b></div><ArrowRight className="flip" /></button>}
      </article>
    );
  }
  if (at.all && sheets)
    return (
      <article className="sheet">
        <button className="link noPrint" onClick={() => open({ sub: s.id })}>{tr("All lessons")}</button>
        <h1>{tr("Summary · {0}", tr(s.name))}</h1>
        <button className="noPrint" onClick={() => window.print()}><Printer />{" "}{tr("Print or save as PDF")}</button>
        {s.lessons.filter((x) => sheets[x.id]).map((x) => (
          <section key={x.id}>
            <h2 lang="fr">{x.name}</h2>
            <ul lang="fr" dir="ltr">{[...sheets[x.id].points, sheets[x.id].trick].map((t) => <li key={t}><Formula text={t} /></li>)}</ul>
          </section>
        ))}
      </article>
    );
  const key = searchKey(find);
  // The class's lesson comes first: it is the one most visits are for.
  const shown = s.lessons.filter((x) => [x.name, ...partsOf(x.id).map((y) => y[1])].some((y) => searchKey(y).includes(key))).sort((a, b) => (b.id === now?.id) - (a.id === now?.id));
  return (
    <>
      <div className="title">
        <h1>{tr("Lessons")}</h1>
        <p>{tr("One page per lesson: the essentials, a trick, a trap and quick questions.")}</p>
      </div>
      <div className="subjectPick" role="group" aria-label={tr("Subject")}>
        {p.subjects.filter((x) => core.includes(x.id)).concat(p.subjects.filter((x) => !core.includes(x.id))).map((x) => {
          const n = x.lessons.length, done = x.lessons.filter(finished).length, big = core.includes(x.id);
          return (
            <button key={x.id} className={"c" + (x.color ?? "x") + (big ? " big" : "")} aria-pressed={x.id === s.id} onClick={() => open({ sub: x.id })}>
              {big && <strong aria-hidden="true">{done}<small>/{n}</small></strong>}
              <span>{tr(x.name)}</span>
              {big && <i aria-hidden="true"><b style={{ width: (100 * done) / (n || 1) + "%" }} /></i>}
            </button>
          );
        })}
      </div>
      <section>
        {core.includes(s.id) && <button className="link" onClick={() => open({ sub: s.id, all: true })}><Printer />{" "}{tr("All summaries on one page")}</button>}
        <div><input type="search" aria-label={tr("Find a lesson")} placeholder={tr("Find a lesson")} value={find} onChange={(e) => search(e.target.value)} /></div>
        <div className={"lessonTiles c" + (s.color ?? "x")}>
          {shown.map((x) => {
            const here = x.id === now?.id, done = finished(x);
            return (
              <button className={"lessonTile" + (done ? " done" : "") + (here ? " here" : "")} key={x.id} onClick={() => open({ sub: s.id, lesson: x.id })}>
                {here && <span className="flag">{tr("Your class is here")}</span>}
                <span className="no" aria-hidden="true">{s.lessons.indexOf(x) + 1}</span>
                <span className="briefArt" aria-hidden="true" style={{ "--art": `url("/art/${artFor(s.id, x.id)}.svg")` }} />
                <b dir="auto">{x.name}</b>
                <small>
                  {done ? <Check aria-hidden="true" /> : diagramFor(x.id) && <Palette aria-label={tr("Has a diagram to colour")} />}
                  {done ? tr("Finished") : x.stage === 2 ? tr("Exercises left") : x.stage ? tr("In progress") : tr("Not started")}
                </small>
                <span className="pips" aria-hidden="true">{[1, 2, 3].map((n) => <i key={n} className={n <= (x.stage || 0) + (x.ex ? 1 : 0) ? "on" : ""} />)}</span>
              </button>
            );
          })}
        </div>
        {!shown.length && <p>{tr("Nothing found.")}</p>}
      </section>
    </>
  );
}
