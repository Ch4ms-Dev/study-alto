"use client";
import { tr } from "./i18n.mjs";
import React, { useState } from "react";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import exams from "./exams.json";
import series from "./series.json";
import { correction } from "./catalog.mjs";
import { uid } from "./engine.mjs";
import { exercisesFor, suggested } from "./exercises.mjs";
import { fmt, form, Modal } from "./ui";

const title = (x, i) =>
  x.kind === "paper" ? tr("National {0} {1}", x.paper.year, tr(x.paper.session)) :
  x.kind === "qcm" ? tr("Multiple-choice questions · {0}", x.by) :
  x.kind === "national" ? tr("National exam exercises · {0}", x.by) : tr("Exercise set {0} · {1}", i, x.by);
const Out = ({ href, name, children, className = "link" }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer" aria-label={children + " · " + name}>{children}{" "}<ExternalLink /></a>
);
// The links of one exercise, with its correction kept apart so it is not opened by accident.
function Links({ x, name }) {
  const e = x.paper;
  return (
    <div className="row wraprow links">
      <Out href={x.url} name={name} className="soft">{tr("Open the exercises")}</Out>
      {(e || x.solution) && <Out href={e ? correction(e) : x.solution} name={name}>{tr("Correction")}</Out>}
    </div>
  );
}
const about = (x) =>
  x.kind === "paper" ? tr("Do the exercise on this lesson, not the whole paper.") :
  x.inside ? tr("Correction in the same file: cover it first.") : x.solution ? "" : tr("No correction: check it with your teacher.");
// How it went feeds the focus areas, so the next suggestion changes with it.
function Finish({ x, name, s, l, update, today, message, close }) {
  function save(ev) {
    const a = form(ev);
    update((plan) => ({ logs: [...plan.logs, { id: uid(), date: today, sub: s.id, lesson: l.id, duration: +a.minutes, score: "", confidence: a.confidence, fromPlan: false, note: (l.name + " · " + name).slice(0, 400), set: x.url }] }));
    message(tr("{0} done", name));
    close();
  }
  return (
    <Modal title={tr("How did it go?")} close={close}>
      <p><b dir="auto">{l.name}</b><small className="block">{name}</small></p>
      <form onSubmit={save}>
        <label>{tr("Minutes")}<input type="number" name="minutes" min="1" max="600" required defaultValue={45} /></label>
        <label>{tr("Confidence")}
          <select name="confidence" required defaultValue="">
            <option value="" disabled>{tr("Choose")}</option>
            <option value="hard">{tr("Difficult")}</option>
            <option value="unsure">{tr("Unsure")}</option>
            <option value="strong">{tr("Confident")}</option>
          </select>
        </label>
        <button><Check />{" "}{tr("Save")}</button>
      </form>
    </Modal>
  );
}
export function LessonSets({ p, update, s, l, today, message, short }) {
  const [all, more] = useState(false), [at, finish] = useState(null);
  const list = exercisesFor(p, s, l, series, exams), sets = list.filter((x) => x.kind !== "paper");
  if (!list.length) return null;
  // Enough to start with, then everything there is.
  const least = short ? 3 : Math.max(4, sets.length ? sets.length + 1 : 0), shown = all ? list : list.slice(0, least);
  let n = 0;
  return (
    <>
      <div className="sets">
        {shown.map((x) => {
          const name = title(x, x.kind === "set" ? ++n : 0);
          return (
            <div className={"item set" + (x.done ? " done" : "")} key={x.url}>
              <div className="grow">
                <b>{x.done && <Check aria-hidden="true" />}{name}</b>
                <small className="block">{x.done ? tr("Done on {0}", fmt(x.done.date)) : about(x)}</small>
                <Links {...{ x, name }} />
              </div>
              {x.kind !== "paper" && (x.done
                ? <button className="link noPrint" aria-label={tr("Remove") + " · " + name} onClick={() => update((plan) => ({ logs: plan.logs.filter((y) => y.id !== x.done.id) }))}>{tr("Remove")}</button>
                : <button className="white noPrint" aria-label={tr("Mark as done") + " · " + name} onClick={() => finish({ x, name })}>{tr("Mark as done")}</button>)}
            </div>
          );
        })}
      </div>
      {list.length > shown.length && <button className="link noPrint" onClick={() => more(true)}>{tr("Show {0} more", list.length - shown.length)}</button>}
      <small className="block">{tr("Written by teachers and hosted on their own sites. Study Alto links to them and did not check every answer.")}</small>
      {at && <Finish {...{ ...at, s, l, update, today, message }} close={() => finish(null)} />}
    </>
  );
}
// What to practise now, with the reason taken from the student's own plan.
export function ForYou({ p, today, open, size = 3 }) {
  const list = suggested(p, today, series, exams, size);
  if (!list.length) return null;
  return (
    <section className="forYou">
      <h2>{size === 1 ? tr("Your next exercise") : tr("Exercises for you")}</h2>
      {list.map(({ s, l, reason, next }) => (
        <div className={"item pick c" + (s.color ?? "x")} key={l.id}>
          <div className="grow">
            <small className="block">{tr(s.name)}</small>
            <b dir="auto">{l.name}</b>
            <p>{reason}</p>
            <div className="row wraprow links">
              <Out href={next.url} name={l.name} className="soft">{title(next, 1).replace(/ 1 ·/, " ·")}</Out>
              <button className="link" aria-label={tr("All exercises") + " · " + l.name} onClick={() => open(s.id, l.id)}>{tr("All exercises")}{" "}<ArrowRight className="flip" /></button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
