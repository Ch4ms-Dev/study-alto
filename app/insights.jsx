import { tr } from "./i18n.mjs";
import React, { useState } from "react";
import {
  calculate,
  weights,
  mark,
  weaknesses,
  suggest,
  energy,
  list,
  minutes,
  dur,
  iso,
  add,
} from "./engine.mjs";
import { ccAverage, ccSubjects, coefficient, semesterAverage, subjectAverage, TEST_SHARE } from "./assessment.mjs";
import { daysBetween, missed, national as nationalDate } from "./stats.mjs";
import { dueCards } from "./cards.mjs";
import { standing, checklist, finished, sources, markCovered } from "./pacing.mjs";
import exams from "./exams.json";
import { matchingPapers } from "./catalog.mjs";
import { Formula } from "./formula";
import { artFor } from "./art.mjs";
import { BookOpen, Play, Shuffle, Plus, Clock3, BatteryMedium, ExternalLink, PenLine, MessageCircle } from "lucide-react";

export function Energy({ p, today, update }) {
  return (
    <label className="energy">
      <BatteryMedium />
      <span>{tr("Energy")}</span>
      <select
        aria-label={
          today === iso(new Date()) ? tr("Energy today") : tr("Energy for {0}", today)
        }
        value={energy(p, today)}
        onChange={(e) =>
          update({ energy: { ...p.energy, [today]: e.target.value } })
        }
      >
        {["Low", "Normal", "High"].map((t) => (
          <option key={t} value={t}>{tr(t)}</option>
        ))}
      </select>
    </label>
  );
}
export function Brief({ p, sub, today, saveEvent, edit, go, tutor, modal, start, openSheet }) {
  const [choice, setChoice] = useState(0);
  const now = new Date();
  const clock = now.getHours() * 60 + now.getMinutes();
  const booked = list(p, today).filter(
    (e) => e.kind === "Study" && !e.done && minutes(e.end) > clock,
  );
  const options = [];
  const excluded = [...p.skips];
  for (let i = 0; i < p.subjects.length; i++) {
    const next = suggest({ ...p, skips: excluded }, today, now)[0];
    if (!next) break;
    excluded.push(today + next.sub);
    options.push(next);
  }
  const preview = !options.length && !booked.length;
  if (preview) {
    const day = add(today, 1),
      omitted = [...p.skips];
    for (let i = 0; i < p.subjects.length; i++) {
      const idea = suggest({ ...p, skips: omitted }, day, now)[0];
      if (!idea) break;
      omitted.push(day + idea.sub);
      options.push(idea);
    }
  }
  const initial = booked[0] || options[0];
  const alternatives = initial ? [...booked, ...options] : [];
  if (initial) {
    const s = sub(initial.sub);
    const subject = tr(s?.name || "Study");
    const lesson = s?.lessons.find((l) => l.id === initial.lesson);
    const alternative =
      energy(p, initial.date) === "Low"
        ? tr("Draw a quick concept map and check one gap.")
        : tr("Close your notes and explain the main idea aloud. Then check what you missed.");
    alternatives.push({
      ...initial,
      title: lesson ? tr("Recall {0}", lesson.name) : tr("Active recall · {0}", subject),
      reason: alternative,
    });
  }
  const pick = alternatives.length
    ? alternatives[choice % alternatives.length]
    : null;
  const s = sub(pick?.sub);
  const count = p.logs
    .filter((l) => l.date === today)
    .reduce((sum, l) => sum + l.duration, 0);
  const next = suggest(p, add(today, 1), now)[0];
  const lesson = s?.lessons.find((l) => l.id === pick?.lesson);
  const steps = checklist(lesson);
  const paper =
    lesson &&
    matchingPapers(exams, {
      subject: s.id,
      topic: lesson.original || lesson.name,
    })[choice % 3];
  return (
    <section className={"brief c" + (s?.color ?? "x")}>
      <span className="briefArt" aria-hidden="true" style={{ "--art": `url("/art/${artFor(s?.id, pick?.lesson)}.svg")` }} />
      <div className="briefBody" aria-live="polite">
        <div className="eyebrow">
          <Clock3 />
          {pick
            ? (pick.id ? tr("Scheduled") : preview ? tr("Tomorrow") : tr("Recommended")) +
              "  ·  " +
              pick.start +
              " – " +
              pick.end
            : count
              ? tr("{0} studied today", dur(count).trim())
              : tr("Today")}
        </div>
        <h2>
          {pick
            ? tr(s?.name || tr("Study session"))
            : count
              ? tr("Time to rest")
              : tr("Keep the rest of today free")}
        </h2>
        {pick ? (
          <p>
            {preview ? tr("Keep the rest of today free. ") : ""}
            <strong>
              {pick.title}
              {/[.!?]$/.test(pick.title) ? "" : "."}
            </strong>{" "}
            {pick.reason}
          </p>
        ) : (
          <p>
            {next
              ? tr("Tomorrow, start with {0} at {1}. {2}.", tr(sub(next.sub)?.name), next.start, next.title)
              : tr("There’s no open slot left within your study limits. Check your week before adding more.")}
          </p>
        )}
        {steps.length > 0 && (
          <div className="steps">
            <b>
              {finished(lesson)
                ? tr("Check you still can:")
                : lesson.stage === 2
                  ? tr("Do exercises without notes until you can:")
                  : tr("Read the course, then close it and check you can:")}
            </b>
            <small className="block">{tr("Suggested practice · check with your teacher")}</small>
            <ol lang="fr">
              {steps.map((x) => (
                <li key={x}><Formula text={x} /></li>
              ))}
            </ol>
            {paper && (
              <a href={paper.url} target="_blank" rel="noreferrer">
                {tr("Test yourself: national {0} {1}", paper.year, tr(paper.session))}
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        )}
        <div className="row wraprow">
          {pick ? (
            <>
              <button className="white" onClick={() => start(pick.sub, pick.lesson || "", minutes(pick.end) - minutes(pick.start))}>
                <Play />
                {tr("Start now")}
              </button>
              {lesson && (
                <button className="white" onClick={() => openSheet(pick.sub, pick.lesson)}>
                  <BookOpen />
                  {tr("Open the lesson")}
                </button>
              )}
              <button
                className="white"
                onClick={() => {
                  if (pick.id) edit(pick);
                  else {
                    saveEvent(pick);
                    setChoice(0);
                  }
                }}
              >
                {pick.id ? <PenLine /> : <Plus />}
                {pick.id ? tr("Edit session") : tr("Add to plan")}
              </button>
              <button
                className="white"
                onClick={() => tutor(pick.sub, pick.lesson || "", "", pick)}
              >
                <MessageCircle />
                {tr("Coach me")}
              </button>
              <button className="plain" onClick={() => setChoice((n) => n + 1)}>
                <Shuffle />
                {tr("Change task")}
              </button>
            </>
          ) : (
            <>
              <button onClick={() => go(1)}>{tr("View timetable")}</button>
              <button
                className="white"
                onClick={() => modal({ type: "settings" })}
              >
                {tr("Study limits")}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
export function Pace({ p, update, today, go, catchUp }) {
  const rows = p.subjects
    .map((s) => ({ s, x: standing(p, s, today) }))
    .filter((r) => r.x);
  return (
    <section className="pace">
      <div className="row between">
        <h2>{tr("Where you stand")}</h2>
        <div className="row wraprow">
          {rows.some((r) => r.x.gaps.length) && (
            <button className="link" onClick={catchUp}>{tr("Make a catch-up plan")}</button>
          )}
          <button className="link" onClick={() => go(2)}>
            {tr("Tick off finished lessons")}
          </button>
        </div>
      </div>
      <div className="paceGrid">
        {rows.map(({ s, x }) => (
          <div key={s.id}>
            <h3>{tr(s.name)}</h3>
            {x.current ? (
              <>
                <p>
                  <small>{x.chosen ? tr("Your class lesson") : tr("Estimated lesson this week")}</small>
                  <b lang="fr">{x.current.name}</b>
                </p>
                <p>
                  {tr("You finished {0} of {1} lessons up to here.", x.done, x.due)}
                </p>
                {x.gaps.length > 0 && (
                  <button
                    className="link"
                    onClick={() => {
                      if (
                        confirm(
                          tr("Mark {0} earlier {1} lessons as finished, exercises included?", x.gaps.length, tr(s.name)) + "\n\n" +
                          x.gaps.map(l => "• " + l.name).join("\n"),
                        )
                      )
                        update({ subjects: markCovered(p.subjects, s.id, x.gaps) });
                    }}
                  >
                    {tr("I’ve already done the earlier ones")}
                  </button>
                )}
                {x.gaps.length > 0 && (
                  <p>
                    <small>{tr("Oldest gap — start catching up here")}</small>
                    <b lang="fr">{x.gaps[0].name}</b>
                  </p>
                )}
              </>
            ) : (
              <p>{tr("Choose the lesson your class is on.")}</p>
            )}
            <label>
              {tr("My class is on")}
              <select
                aria-label={tr("My class is on") + " · " + tr(s.name)}
                value={x.chosen ? x.current.id : ""}
                onChange={(e) =>
                  update({
                    classAt: { ...p.classAt, [s.id]: e.target.value },
                  })
                }
              >
                <option value="">
                  {x.calendarActive ? tr("Follow estimated schedule") : tr("Not set")}
                </option>
                {x.order.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
            </label>
            <small className="source">
              {x.chosen ? tr("Set by you") : x.calendarActive || s.id === "svt"
                ? tr(sources[s.id]) : tr("No schedule for this date. Choose a lesson above.")}
            </small>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Countdown({ p, today, go, retime }) {
  const days = daysBetween(today, nationalDate.start);
  const late = missed(p, today), cards = dueCards(p.cards, today).length;
  return (
    <div className="glance">
      {days >= 0 && (
        <div>
          <strong>{days}</strong>
          <span>{tr("days to the national exam")}</span>
          <small>{tr("1–3 June 2027 (to be confirmed)")}</small>
        </div>
      )}
      <button onClick={() => go(8)}>
        <strong>{cards}</strong>
        <span>{tr("flashcards due today")}</span>
        <small>{cards ? tr("Review now") : tr("Open Revise")}</small>
      </button>
      {late.length ? (
        <button onClick={() => retime(late[0])}>
          <strong>{late.length}</strong>
          <span>{tr("missed sessions this week")}</span>
          <small>{tr("Find a new time")}</small>
        </button>
      ) : (
        <button onClick={() => go(9)}>
          <strong>0</strong>
          <span>{tr("missed sessions this week")}</span>
          <small>{tr("See progress")}</small>
        </button>
      )}
    </div>
  );
}
function Continuous({ p, update }) {
  const cc = p.cc || {};
  const [term, choose] = useState("s1");
  const number = /^\d{0,2}([.,]\d{0,2})?$/;
  const save = (diff) => update({ cc: { ...cc, ...diff } });
  const row = (id) => cc[term]?.[id] || {};
  const put = (id, diff) =>
    save({ [term]: { ...cc[term], [id]: { ...row(id), ...diff } } });
  const input = (label, value, change, extra = {}) => (
    <label>
      <small>{label}</small>
      <input
        aria-label={extra.name}
        inputMode="decimal"
        placeholder="—"
        value={value ?? ""}
        aria-invalid={!!value && !extra.free && mark(value) == null}
        onChange={(e) => number.test(e.target.value) && change(e.target.value)}
      />
    </label>
  );
  const s1 = semesterAverage(cc, "s1"), s2 = semesterAverage(cc, "s2"), all = ccAverage(cc);
  const show = (n) => (n == null ? "—" : n.toFixed(2));
  return (
    <section className="cc">
      <div className="row between wraprow">
        <h2>{tr("Continuous assessment")}</h2>
        <div className="weekTabs">
          {[["s1", tr("Semester 1")], ["s2", tr("Semester 2")]].map(([k, n]) => (
            <button key={k} type="button" aria-pressed={term === k} className={term === k ? "" : "white"} onClick={() => choose(k)}>
              {n}
            </button>
          ))}
        </div>
      </div>
      <p>{tr("Enter your class marks. Leave a box empty if you have no mark yet.")}</p>
      {ccSubjects.map(([id, english]) => {
        const name = tr(english);
        const r = row(id), v = subjectAverage(r, cc);
        return (
          <fieldset key={id + term}>
            <legend>{name}</legend>
            {id === "conduct"
              ? input(tr("Mark"), r.a, (a) => put(id, { a }), { name })
              : (
                <>
                  {[0, 1, 2].map((i) =>
                    <React.Fragment key={i}>
                      {input(tr("Test {0}", i + 1), r.t?.[i], (x) => {
                        const list = [r.t?.[0] || "", r.t?.[1] || "", r.t?.[2] || ""];
                        list[i] = x;
                        put(id, { t: list });
                      }, { name: tr("{0} · Test {1}", name, i + 1) })}
                    </React.Fragment>
                  )}
                  {input(tr("Activities"), r.a, (a) => put(id, { a }), { name: tr("{0} · Activities", name) })}
                </>
              )}
            {input(tr("Coef."), cc.coef?.[id] ?? String(coefficient(cc, id)), (x) => save({ coef: { ...cc.coef, [id]: x } }), { name: tr("{0} · Coefficient", name), free: true })}
            <output aria-label={tr("{0} · Average", name)}>{show(v)}</output>
          </fieldset>
        );
      })}
      <label className="shareField">
        {tr("Written tests count for (%)")}
        <input
          type="number"
          min="0"
          max="100"
          value={cc.share ?? TEST_SHARE}
          onChange={(e) => save({ share: e.target.value })}
        />
      </label>
      <div className="weeklyTotals" aria-live="polite">
        {[[tr("Semester 1"), s1], [tr("Semester 2"), s2], [tr("Continuous average"), all]].map(([n, v]) => (
          <div key={n}><small>{n}</small><strong>{show(v)}</strong></div>
        ))}
      </div>
      <button
        disabled={all == null}
        onClick={() => update({ grades: { ...p.grades, school: all.toFixed(2) } })}
      >
        {tr("Use in my Bac estimate")}
      </button>
      <small className="block">
        {tr("Check the coefficients against your Massar bulletin. Sources disagree about sport and conduct, and some subjects split tests and activities differently. You can change every weight here.")}
      </small>
    </section>
  );
}
export function Weaknesses({ p, today, modal, tutor, openLesson }) {
  const flags = weaknesses(p, today);
  const [all, expand] = useState(false);
  return (
    <section className="weak">
      <div className="row between">
        <h2>{tr("Focus areas")}</h2>
        <button className="link" onClick={() => modal({ type: "log" })}>
          {tr("Log result")}
        </button>
      </div>
      {!flags.length ? (
        <p>
          {tr("Use Daily check-in to rate a lesson or log a practice score. Topics that need another look will appear here.")}
        </p>
      ) : (
        <>
          {flags
            .slice(0, all ? undefined : 3)
            .map(({ s, l, severity, reason }) => (
              <div className="concern" key={s.id + l.id}>
                <small>
                  {tr(s.name)} · {severity >= 3 ? tr("Priority review") : tr("Follow-up")}
                </small>
                <b dir="auto">{l.id ? l.name : tr("General practice")}</b>
                <p>{reason}</p>
                <div className="row">
                  <button className="link" onClick={() => tutor(s.id, l.id)}>
                    {tr("Ask coach")}
                  </button>
                  {l.id && (
                    <button className="link" onClick={() => openLesson(s, l)}>
                      {tr("View lesson")}
                    </button>
                  )}
                </div>
              </div>
            ))}
          {flags.length > 3 && (
            <button className="plain" onClick={() => expand(!all)}>
              {all ? tr("Show fewer") : tr("View all {0}", flags.length)}
            </button>
          )}
        </>
      )}
      <details>
        <summary>{tr("How topics are flagged")}</summary>
        <p>
          {tr("We use the latest rated check-in for each lesson from the past six weeks. A score below 12/20, low confidence, repeated unfinished sessions or open exercises prompts a review. Recheck after practice to update the list. Unstarted lessons and grade simulations don’t count as weaknesses.")}
        </p>
      </details>
    </section>
  );
}
const names = {
  math: "Mathematics",
  pc: "Physics & Chemistry",
  svt: "SVT",
  english: "English",
  philosophy: "Philosophy",
};
export function Grades({ p, update }) {
  const g = p.grades || {},
    { national, overall, weight, needed } = calculate(g);
  const field = (k, label) => (
    <label className="mark" key={k}>
      <span>
        {tr(label)}
        {weights[k] && <small>× {weights[k]}</small>}
      </span>
      <input
        aria-label={tr(label)}
        value={g[k] ?? ""}
        inputMode="decimal"
        placeholder="—"
        onChange={(e) => {
          const v = e.target.value;
          if (/^\d{0,2}([.,]\d{0,3})?$/.test(v))
            update({ grades: { ...g, [k]: v } });
        }}
      />
      {g[k] && mark(g[k]) == null && <small role="alert">{tr("Use 0 to 20")}</small>}
    </label>
  );
  const score = (n) => (n == null ? "—" : n.toFixed(2));
  return (
    <>
      <div className="title row between">
        <div>
          <h1>{tr("Grade calculator")}</h1>
          <p>
            {tr("Sciences Physiques · Moroccan school candidates · Marks out of 20")}
          </p>
        </div>
        <button
          className="white"
          onClick={() => {
            if (confirm(tr("Clear only the marks in the calculator?")))
              update({ grades: {} });
          }}
        >
          {tr("Clear marks")}
        </button>
      </div>
      <div className="grid">
        <div className="stack">
          <section>
            <h2>{tr("School & regional marks")}</h2>
            <p>{tr("Enter the averages on your report, or use estimates.")}</p>
            {field("regional", tr("Regional exam · 25%"))}
            {field("school", tr("Continuous assessment · 25%"))}
          </section>
          <Continuous {...{ p, update }} />
          <section>
            <h2>{tr("National exam · 50%")}</h2>
            <p>{tr("Each subject is weighted by its coefficient.")}</p>
            {Object.keys(weights).map((k) => field(k, names[k]))}
            <div className="row between resultline">
              <span>{tr("Weighted average")}</span>
              <b>{score(national)} / 20</b>
            </div>
          </section>
        </div>
        <div className="stack">
          <section className="result">
            <div className="eyebrow">{tr("Estimated Bac average")}</div>
            <div className="bigNumber">
              {score(overall)} <small>/ 20</small>
            </div>
            <p>
              {overall == null
                ? tr("Complete all seven marks to see your estimate. Blank marks stay out of the calculation.")
                : tr("This estimate uses the entered marks. Your official result may differ.")}
            </p>
            <small>
              {tr("25% regional + 25% continuous assessment + 50% national")}
            </small>
          </section>
          <section>
            <h2>{tr("Target average")}</h2>
            {field("target", tr("My goal"))}
            {needed == null ? (
              <p>
                {tr("Enter your goal, regional mark and continuous assessment to see the national average you need.")}
              </p>
            ) : (
              <p aria-live="polite">
                {needed > 20 ? (
                  tr("That goal would require {0}/20 nationally. Try a lower target.", score(needed))
                ) : needed <= 0 ? (
                  tr("Your school and regional marks already cover this numerical target.")
                ) : (
                  <>
                    {tr("Aim for")}
                    <b>
                      {(Math.ceil(needed * 100 - 1e-8) / 100).toFixed(2)}/20
                    </b>{" "}{tr("on the national exam.")}
                    {overall != null &&
                      (overall >= mark(g.target)
                        ? tr(" Your estimate meets this goal.")
                        : " " + tr("Your current estimate is {0} points short.", score(mark(g.target) - overall)))}
                  </>
                )}
              </p>
            )}
          </section>
          <section>
            <h2>{tr("Calculation")}</h2>
            <p>
              {tr("Multiply each national mark by its coefficient and divide the sum by 23. The target calculation assumes your regional and school averages stay fixed.")}
            </p>
            <a
              href="https://kresco.ma/ar/calcul-moyenne-bac"
              target="_blank"
              rel="noreferrer"
            >
              {tr("Bac coefficients")}{" "}<ExternalLink />
            </a>
          </section>
        </div>
      </div>
    </>
  );
}
