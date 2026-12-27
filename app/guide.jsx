"use client";
import { tr } from "./i18n.mjs";
import React, { useState } from "react";
import { ArrowRight, Check, CalendarClock, HelpCircle } from "lucide-react";
import exams from "./exams.json";
import { dur, minutes, uid } from "./engine.mjs";
import { finished, markCovered, standing } from "./pacing.mjs";
import * as g from "./guide.mjs";
import { Modal, Tag, fmt, form } from "./ui";

// The one thing to do now, and what follows.
export function Path({ p, today, task, act, children }) {
  const steps = g.path(p, today), at = steps.find((x) => !x.done);
  const text = {
    cards: [tr("Warm up"), (n) => n ? tr("{0} flashcards to review", n) : tr("Flashcards reviewed")],
    study: [tr("Study"), () => task || tr("Choose a lesson and start a timer")],
    close: [tr("Wrap up"), () => tr("Say how it went, so tomorrow’s plan fits you")],
  };
  return (
    <section className="path">
      <div className="row between wraprow">
        <h2>{at ? tr("Your next step") : tr("Done for today")}</h2>
        <small>{tr("{0} of {1} done", steps.filter((x) => x.done).length, steps.length)}</small>
      </div>
      <ol>
        {steps.map((x, i) => (
          <li key={x.id} className={x.done ? "did" : x === at ? "now" : ""} aria-current={x === at ? "step" : undefined}>
            <span className="dot">{x.done ? <Check aria-label={tr("Done")} /> : i + 1}</span>
            <div className="grow">
              <b>{text[x.id][0]}</b>
              <small className="block" dir="auto">{text[x.id][1](x.n)}</small>
            </div>
            {x === at && <button className="sign" onClick={() => act(x.id)}>{tr("Start now")}</button>}
          </li>
        ))}
      </ol>
      {!at && <p>{tr("Well done. Rest is part of revision. Come back tomorrow.")}</p>}
      {children}
    </section>
  );
}
export function WelcomeBack({ p, today, update, message, study, plan }) {
  const days = g.away(p, today);
  if (days < 5 || p.restarted === today) return null;
  return (
    <section className="back">
      <h2>{tr("Good to see you again")}</h2>
      <p>{tr("You last studied {0} days ago. No need to catch up on everything today. We can clear the missed sessions, spread your flashcards over a week and begin with 15 minutes.", days)}</p>
      <div className="row wraprow">
        <button
          onClick={() => {
            const before = { events: p.events, cards: p.cards || [], restarted: p.restarted || "" };
            update(g.restart(p, today));
            message(tr("Fresh start. Your progress and marks are unchanged."), before);
            study();
          }}
        >
          {tr("Start again with 15 minutes")}
        </button>
        <button className="white" onClick={plan}>{tr("Make a catch-up plan")}</button>
      </div>
    </section>
  );
}
export function CatchUp({ p, today, sub, update, message, close }) {
  const [pace, set] = useState("steady");
  const list = g.backlog(p, today, exams);
  const { sessions, waiting } = g.catchUp(p, today, exams, pace, new Date(), (x) =>
    x.seen ? tr("In {0} of {1} past national papers.", x.seen, x.total) : tr("Needed for later lessons."));
  const names = { light: tr("Gentle · 20 min a day"), steady: tr("Steady · 45 min a day"), sprint: tr("Intensive · up to 90 min a day") };
  return (
    <Modal title={tr("Catch-up plan")} close={close}>
      {!list.length ? (
        <p>{tr("Nothing to catch up on. If this looks wrong, choose your class’s lesson under Where you stand, or tick off lessons in Programme.")}</p>
      ) : (
        <>
          <p>{tr("{0} earlier lessons are still open. We start with the ones that count most in the Bac, using coefficients and past papers.", list.length)}</p>
          <div className="choice stackrow" role="radiogroup" aria-label={tr("Pace")}>
            {Object.keys(g.paces).map((k) => (
              <button key={k} role="radio" aria-checked={pace === k} className={pace === k ? "" : "white"} onClick={() => set(k)}>{names[k]}</button>
            ))}
          </div>
          {sessions.map((e) => (
            <div className="item static" key={e.date + e.start}>
              <Tag s={sub(e.sub)} />
              <div className="grow">
                <b dir="auto">{e.title}</b>
                <small className="block">{fmt(e.date)} · {e.start} · {dur(minutes(e.end) - minutes(e.start))}</small>
                <small className="block">{e.reason}</small>
              </div>
            </div>
          ))}
          {!sessions.length && <p>{tr("No free time found in the next two weeks. Raise your daily limit in Settings or free some time in your timetable.")}</p>}
          {!!sessions.length && waiting > 0 && <small className="block">{tr("Lessons left for the next plan: {0}", waiting)}</small>}
          {!!sessions.length && (
            <button
              onClick={() => {
                const before = { events: p.events };
                update({ events: [...p.events, ...sessions.map((e) => ({ ...e, id: uid() }))] });
                message(tr("Study sessions added"), before);
                close();
              }}
            >
              <CalendarClock />{" "}{tr("Add {0} sessions to my timetable", sessions.length)}
            </button>
          )}
        </>
      )}
    </Modal>
  );
}
// Revision for one test: choose the lessons, see the sessions, then accept them.
export function Prep({ p, today, sub, exam, update, message, close, quiz }) {
  const s = sub(exam.sub), at = standing(p, s, today);
  const [ids, set] = useState(() => {
    const known = (exam.lessons || []).filter((id) => s.lessons.some((l) => l.id === id));
    if (known.length || !at?.current) return known;
    // A first guess: the class's lesson and the two before it.
    const i = at.order.indexOf(at.current);
    return at.order.slice(Math.max(0, i - 2), i + 1).map((l) => l.id);
  });
  const { sessions, left } = g.prepare(p, exam, ids, today);
  const name = exam.title || tr("{0} test", tr(s.name));
  const why = { learn: tr("Reread the lesson, then redo one exercise."), again: tr("Second look: start without your notes."), mix: tr("Exercises from every lesson, with a timer.") };
  const old = p.events.some((e) => !g.keepsPrep(exam, today)(e));
  return (
    <Modal title={tr("Prepare for {0}", name)} close={close}>
      <p><b>{fmt(exam.date)}</b>{" · "}{tr("Tick the lessons in the test. They are spread over your free time before that day.")}</p>
      <fieldset className="prepList">
        <legend>{tr("Lessons in the test")}</legend>
        {(at?.order || s.lessons).map((l) => (
          <label className="check" key={l.id}>
            <input type="checkbox" checked={ids.includes(l.id)} onChange={(e) => set(e.target.checked ? [...ids, l.id] : ids.filter((x) => x !== l.id))} />
            <span dir="auto">{l.name}{finished(l) && <small>{" · "}{tr("Finished")}</small>}</span>
          </label>
        ))}
      </fieldset>
      {sessions.map((e) => (
        <div className="item static" key={e.date + e.start}>
          <div className="grow">
            <b dir="auto">{e.name || tr("Mixed practice")}</b>
            <small className="block">{fmt(e.date)} · {e.start} · {dur(minutes(e.end) - minutes(e.start))}</small>
            <small className="block">{why[e.step]}</small>
          </div>
        </div>
      ))}
      {!!ids.length && !sessions.length && <p>{tr("No free time found before this test. Raise your daily limit in Settings or free some time in your timetable.")}</p>}
      {!!sessions.length && !!left.length && <p className="tip">{tr("Not enough free time for: {0}", left.map((l) => l.name).join(", "))}</p>}
      {!!sessions.length && old && <small className="block">{tr("This replaces the sessions planned earlier for this test.")}</small>}
      <div className="row wraprow">
        <button
          disabled={!sessions.length}
          onClick={() => {
            const before = { events: p.events };
            const fresh = sessions.map(({ name: lesson, step, ...e }) => ({ ...e, id: uid(), title: lesson || tr("Mixed practice"), reason: why[step] }));
            update({ events: [...p.events.filter(g.keepsPrep(exam, today)).map((e) => (e.id === exam.id ? { ...e, lessons: ids } : e)), ...fresh] });
            message(tr("Study sessions added"), before);
            close();
          }}
        >
          <CalendarClock />{" "}{tr("Add {0} sessions to my timetable", sessions.length)}
        </button>
        <button className="white" disabled={!ids.length} onClick={() => quiz(ids)}><HelpCircle />{" "}{tr("Quiz me on these lessons")}</button>
      </div>
    </Modal>
  );
}
// The day did not go as planned: use the time that is left, or move the rest.
export function Changed({ p, today, sub, update, message, close, cards, start, task }) {
  const due = g.path(p, today).find((x) => x.id === "cards" && !x.done)?.n || 0;
  const { moved, left, events } = g.postpone(p, today);
  return (
    <Modal title={tr("My day changed")} close={close}>
      <h3>{tr("I only have a little time")}</h3>
      {[10, 20, 40].map((n) => {
        const review = n === 10 && due > 0;
        return (
          <button className="item" key={n} onClick={() => { close(); review ? cards() : start(n); }}>
            <b>{tr("{0} min", n)}</b>
            <span className="grow" dir="auto">{review ? tr("Review your flashcards. Due today: {0}", due) : task || tr("Start a focus session")}</span>
            <ArrowRight className="flip" />
          </button>
        );
      })}
      <h3>{tr("I can’t study any more today")}</h3>
      {!moved.length && !left.length && <p>{tr("Nothing is left in today’s plan. Rest without guilt.")}</p>}
      {moved.map((e) => (
        <div className="item static" key={e.id}>
          <Tag s={sub(e.sub)} />
          <div className="grow"><b dir="auto">{e.title || tr(sub(e.sub)?.name)}</b><small className="block">{fmt(e.date)} · {e.start} · {dur(minutes(e.end) - minutes(e.start))}</small></div>
        </div>
      ))}
      {!!left.length && <p className="tip">{tr("No free time this week for: {0}", left.map((e) => e.title || tr(sub(e.sub)?.name)).join(", "))}</p>}
      {!!moved.length && (
        <button onClick={() => { const before = { events: p.events }; update({ events }); message(tr("Sessions moved"), before); close(); }}>
          <CalendarClock />{" "}{tr("Move to these times")}
        </button>
      )}
    </Modal>
  );
}
// First visit: three short questions, then the app is ready to use.
export function Setup({ p, today, update, close, message }) {
  const [step, go] = useState(0);
  const [data, set] = useState({ at: {}, covered: true, school: true, limit: Math.max(60, p.limit) });
  const main = p.subjects.filter((s) => ["math", "pc", "svt"].includes(s.id));
  function finish(extra) {
    const d = { ...data, ...extra };
    const classAt = { ...p.classAt, ...Object.fromEntries(Object.entries(d.at).filter(([, v]) => v)) };
    let subjects = p.subjects;
    if (d.covered)
      for (const s of main) {
        const x = standing({ ...p, classAt }, s, today);
        if (x?.current) subjects = markCovered(subjects, s.id, x.gaps);
      }
    const events = d.school
      ? [0, 1, 2, 3, 4].flatMap((day) => [[d.am, d.am2], [d.pm, d.pm2]].filter(([a, b]) => a && b && a < b)
          .map(([start, end]) => ({ id: uid(), kind: "School", day, start, end })))
      : [];
    update({ classAt, subjects, events: [...p.events, ...events], limit: d.limit, setup: today });
    message(tr("Your plan is ready"));
    close();
  }
  const next = (e) => {
    const a = form(e);
    if (step === 0) set({ ...data, at: Object.fromEntries(main.map((s) => [s.id, a[s.id]])), covered: a.covered === "on" });
    if (step === 1) set({ ...data, ...a, school: a.school === "on" });
    if (step < 2) return go(step + 1);
    finish({ limit: +a.limit });
  };
  return (
    <Modal title={tr("Let’s set up your plan")} close={() => { update({ setup: today }); close(); }}>
      <small>{tr("Step {0} of 3", step + 1)}</small>
      <form onSubmit={next} key={step}>
        {step === 0 && (
          <>
            <h3>{tr("Which lesson is your class on?")}</h3>
            {main.map((s) => {
              const x = standing(p, s, today);
              return (
                <label key={s.id}>
                  {tr(s.name)}
                  <select name={s.id} defaultValue={data.at[s.id] || ""}>
                    <option value="">{x.current ? tr("Not sure · probably {0}", x.current.name) : tr("Not sure")}</option>
                    {x.order.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
                  </select>
                </label>
              );
            })}
            <label className="check"><input type="checkbox" name="covered" defaultChecked={data.covered} />{tr("I understood the earlier lessons. Leave unticked if you need to catch up.")}</label>
          </>
        )}
        {step === 1 && (
          <>
            <h3>{tr("When are you at school?")}</h3>
            <p>{tr("Monday to Friday. You can change each day later in Timetable.")}</p>
            <div className="pair">
              <label>{tr("Morning from")}<input type="time" name="am" defaultValue="08:00" /></label>
              <label>{tr("Morning until")}<input type="time" name="am2" defaultValue="12:00" /></label>
              <label>{tr("Afternoon from")}<input type="time" name="pm" defaultValue="14:00" /></label>
              <label>{tr("Afternoon until")}<input type="time" name="pm2" defaultValue="18:00" /></label>
            </div>
            <label className="check"><input type="checkbox" name="school" defaultChecked />{tr("Add these hours to my timetable")}</label>
          </>
        )}
        {step === 2 && (
          <>
            <h3>{tr("How long do you want to study on a school day?")}</h3>
            <div className="radios minutes">
              {[30, 60, 90, 120].map((n) => <label className="check" key={n}><input type="radio" name="limit" value={n} defaultChecked={n === 60} />{dur(n)}</label>)}
            </div>
            <p>{tr("Start small. A plan you keep beats a plan you abandon.")}</p>
          </>
        )}
        <div className="row wraprow">
          <button>{step < 2 ? tr("Continue") : tr("Finish")}</button>
          {step > 0 && <button type="button" className="white" onClick={() => go(step - 1)}>{tr("Back")}</button>}
        </div>
      </form>
    </Modal>
  );
}
