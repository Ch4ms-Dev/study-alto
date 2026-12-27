"use client";
import { tr } from "./i18n.mjs";
import React, { useState } from "react";
import { Check, Plus, RotateCcw, Trash2 } from "lucide-react";
import { uid } from "./engine.mjs";
import { Modal, Tag, fmt, form } from "./ui";

const causes = ["Method", "Calculation", "Course not known", "Misread the question", "Ran out of time"];
// Saving a mistake with its correction also makes a flashcard, so it comes back.
export function MistakeForm({ p, update, sub, subOpts, today, message, start = {}, done }) {
  const [id, choose] = useState(start.sub || "math");
  const [n, count] = useState(0);
  return (
    <form
      key={n}
      onSubmit={(e) => {
        const a = form(e), key = uid();
        const x = { id: key, date: today, sub: id, lesson: a.lesson, cause: a.cause, what: a.what.trim(), fix: a.fix.trim(), from: start.from || "" };
        update((plan) => ({
          mistakes: [...(plan.mistakes || []), x],
          ...(x.fix ? { cards: [...(plan.cards || []), { id: "mistake:" + key, sub: id, lesson: x.lesson, q: x.what, a: x.fix }] } : {}),
        }));
        message(x.fix ? tr("Mistake saved. It will come back as a flashcard.") : tr("Mistake saved"));
        count(n + 1);
        if (!start.from) done();
      }}
    >
      {start.from && <p>{start.from}</p>}
      <div className="pair">
        <label>
          {tr("Subject")}
          <select value={id} onChange={(e) => choose(e.target.value)}>{subOpts}</select>
        </label>
        <label>
          {tr("Lesson")}
          <select name="lesson" key={id} defaultValue={start.lesson}>
            <option value="">{tr("General practice")}</option>
            {sub(id)?.lessons.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
        </label>
      </div>
      <label>
        {tr("What went wrong?")}
        <textarea name="what" dir="auto" required maxLength="600" />
      </label>
      <label>
        {tr("What is the right way? (optional)")}
        <textarea name="fix" dir="auto" maxLength="1200" />
      </label>
      <label>
        {tr("Why did it happen?")}
        <select name="cause">{causes.map((c) => <option key={c} value={c}>{tr(c)}</option>)}</select>
      </label>
      <button>{tr("Save mistake")}</button>
      {start.from && <button type="button" className="white" onClick={done}>{n ? tr("Done") : tr("No mistakes to add")}</button>}
    </form>
  );
}
export default function Mistakes({ p, update, sub, subOpts, today, message, openSheet }) {
  const [add, open] = useState(false), [show, set] = useState("open");
  const all = p.mistakes || [];
  const list = all.filter((x) => (show === "open" ? !x.done : x.done)).sort((a, b) => b.date.localeCompare(a.date));
  const rank = Object.entries(all.reduce((o, x) => ({ ...o, [x.cause]: (o[x.cause] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1])[0];
  const put = (id, diff) => update((plan) => ({ mistakes: plan.mistakes.map((x) => (x.id === id ? { ...x, ...diff } : x)) }));
  return (
    <>
      <div className="title row between">
        <div>
          <h1>{tr("Mistake notebook")}</h1>
          <p>{tr("Write down what went wrong once. It comes back as a flashcard until you know it.")}</p>
        </div>
        <button onClick={() => open(true)}><Plus />{" "}{tr("Add mistake")}</button>
      </div>
      <section>
        <div className="row wraprow choice">
          <button className={show === "open" ? "" : "white"} aria-pressed={show === "open"} onClick={() => set("open")}>{tr("To fix")}</button>
          <button className={show === "done" ? "" : "white"} aria-pressed={show === "done"} onClick={() => set("done")}>{tr("Fixed")}</button>
        </div>
        {all.length > 2 && <p>{tr("Most frequent cause: {0} ({1} of {2}).", tr(rank[0]), rank[1], all.length)}</p>}
        {!list.length && <p>{show === "open" ? tr("Nothing to fix. After your next exercise or exam paper, add what you got wrong.") : tr("Nothing here yet.")}</p>}
        {list.map((x) => (
          <div className="mistake" key={x.id}>
            <Tag s={sub(x.sub)} />
            <div className="grow">
              <b dir="auto">{x.what}</b>
              {x.fix && <p dir="auto">{x.fix}</p>}
              <small className="block">{[fmt(x.date), tr(x.cause), x.from].filter(Boolean).join(" · ")}</small>
              {x.lesson && <button className="link" onClick={() => openSheet(x.sub, x.lesson)}>{tr("Open the lesson")}</button>}
            </div>
            <button className="icon" aria-label={x.done ? tr("Move back to fix") : tr("Mark as fixed")} title={x.done ? tr("Move back to fix") : tr("Mark as fixed")} onClick={() => put(x.id, { done: x.done ? "" : today })}>
              {x.done ? <RotateCcw /> : <Check />}
            </button>
            <button
              className="icon"
              aria-label={tr("Delete mistake")}
              title={tr("Delete mistake")}
              onClick={() => {
                const before = { mistakes: p.mistakes, cards: p.cards || [] };
                update({ mistakes: all.filter((y) => y.id !== x.id), cards: before.cards.filter((c) => c.id !== "mistake:" + x.id) });
                message(tr("Mistake deleted"), before);
              }}
            >
              <Trash2 />
            </button>
          </div>
        ))}
      </section>
      {add && (
        <Modal title={tr("Add mistake")} close={() => open(false)}>
          <MistakeForm {...{ p, update, sub, subOpts, today, message, done: () => open(false) }} />
        </Modal>
      )}
    </>
  );
}
