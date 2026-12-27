"use client";
import { locale, tr } from "./i18n.mjs";
import React, { useState } from "react";
import { Check, ExternalLink, Star, Timer } from "lucide-react";
import exams from "./exams.json";
import { correction, matchingPapers, paperOptions, totalMark } from "./catalog.mjs";
import { iso, uid, mark } from "./engine.mjs";
import { exerciseDone, exerciseUndone, frequency, PAPER_MINUTES } from "./stats.mjs";
import { Bar, Btn, Modal, fmt, form } from "./ui";
const { years, sessions } = paperOptions(exams);

export default function Papers({
  p, update, sub, message, year, yr, examSub, es, topic, et, examSession, setExamSession, startTimer, addMistakes,
}) {
  const [show, setShow] = useState(""),
    [attempt, open] = useState(null),
    [mode, setMode] = useState("one"),
    [pick, setPick] = useState(null),
    [got, setGot] = useState({}),
    [freq, setFreq] = useState("pc");
  const saved = p.papers || {};
  const tries = (e) => saved[e.url]?.tries || [];
  const done = (e) => saved[e.url]?.exercises || [];
  const started = (e) => tries(e).length + done(e).length;
  const named = { P: tr("Problem"), R: tr("Knowledge questions"), C: tr("Chemistry"), O: tr("Waves"), N: tr("Nuclear physics"), E: tr("Electricity"), M: tr("Mechanics"), "4/5": tr("Exercise 4 or 5") };
  const exName = (n) => named[n] || tr("Exercise {0}", n);
  const numbers = (e) => e.marks.map(([n]) => n);
  const most = (e, n) => e.marks.find(([k]) => k === n)?.[1];
  const points = (n) => n.toLocaleString(locale());
  const isDone = (e, n) => done(e).some((x) => String(x.n) === n);
  const next = (e) => numbers(e).find((n) => !isDone(e, n)) ?? numbers(e)[0];
  const lessonsOf = (e) => (sub(e.subject)?.lessons || []).filter((l) => e.lessons.includes(l.original || l.name));
  const paperList = matchingPapers(exams, {
    year, subject: examSub, topic, session: examSession,
  }).filter(
    (e) =>
      !show ||
      (show === "star" ? saved[e.url]?.star : show === "done" ? started(e) : !started(e)),
  );
  const filtered = examSub || topic || year || examSession || show;
  function reset() {
    yr("");
    es("");
    et("");
    setExamSession("");
    setShow("");
  }
  const save = (e, diff) =>
    update({ papers: { ...saved, [e.url]: { ...saved[e.url], ...diff } } });
  const name = (e) => tr(sub(e.subject)?.name || e.subject);
  const sum = attempt && totalMark(attempt.marks, got);
  function start(e) {
    setPick(null);
    setGot({});
    open(e);
  }
  function log(ev) {
    const a = form(ev), e = attempt;
    const id = uid();
    const score = sum === null ? String(a.score).replace(",", ".") : String(sum);
    const parts = sum === null ? {} : { got: Object.fromEntries(Object.entries(got).filter(([, v]) => v !== "")) };
    // The attempt is also a study log, so progress and focus areas use the mark.
    update({
      papers: {
        ...saved,
        [e.url]: { ...saved[e.url], tries: [...tries(e), { id, date: a.date, score, minutes: +a.minutes, note: a.note.trim(), ...parts }] },
      },
      logs: [
        ...p.logs,
        { id, date: a.date, sub: e.subject, lesson: "", duration: +a.minutes, score, confidence: "", fromPlan: false,
          note: (tr("National ") + e.year + " " + e.session + (a.note.trim() ? " · " + a.note.trim() : "")).slice(0, 400) },
      ],
    });
    open(null);
    message(tr("Exam attempt saved"));
    addMistakes({ sub: e.subject, from: tr("National {0} {1}", e.year, tr(e.session)) });
  }
  function logExercise(ev) {
    const a = form(ev), e = attempt, n = pick ?? next(e);
    update(exerciseDone(p, e, { id: uid(), n, date: iso(new Date()), minutes: +a.minutes, lesson: a.lesson, mark: a.mark.trim() },
      [tr("National {0} {1}", e.year, tr(e.session)), exName(n)].join(" · ")));
    ev.target.reset();
    setPick(null);
    message(tr("{0} done", exName(n)));
  }
  const f = frequency(exams, freq);
  return (
    <>
      <section>
        <h2>{tr("National papers")}</h2>
        <p>
          {tr("Morocco · Sciences Physiques · French option · PDFs hosted by third-party archives")}
        </p>
        <div className="row filters">
          <select
            aria-label={tr("Exam subject")}
            value={examSub}
            onChange={(e) => {
              es(e.target.value);
              et("");
            }}
          >
            <option value="">{tr("All subjects")}</option>
            {["math", "pc", "svt"].map((id) => (
              <option key={id} value={id}>
                {tr(sub(id)?.name || id)}
              </option>
            ))}
          </select>
          <select
            aria-label={tr("Exam lesson")}
            value={topic}
            onChange={(e) => et(e.target.value)}
          >
            <option value="">{tr("All lessons")}</option>
            {[
              ...new Set(
                exams
                  .filter((e) => !examSub || e.subject === examSub)
                  .flatMap((e) => e.lessons),
              ),
            ]
              .sort()
              .map((n) => (
                <option key={n}>{n}</option>
              ))}
          </select>
        </div>
        <details className="moreFilters" open={!!(year || examSession || show) || undefined}>
          <summary>{tr("More filters")}</summary>
          <div className="row filters">
          <select
            aria-label={tr("Exam year")}
            value={year}
            onChange={(e) => yr(e.target.value)}
          >
            <option value="">{tr("All years")}</option>
            {years.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          <select
            aria-label={tr("Exam session")}
            value={examSession}
            onChange={(e) => setExamSession(e.target.value)}
          >
            <option value="">{tr("All sessions")}</option>
            {sessions.map((name) => (
              <option key={name} value={name}>{tr(name)}</option>
            ))}
          </select>
          <select
            aria-label={tr("My papers")}
            value={show}
            onChange={(e) => setShow(e.target.value)}
          >
            <option value="">{tr("Any status")}</option>
            <option value="star">{tr("Saved")}</option>
            <option value="done">{tr("Attempted")}</option>
            <option value="todo">{tr("Not attempted")}</option>
          </select>
          </div>
        </details>
        <div className="row between">
          <small role="status">
            {tr("{0} of {1} papers", paperList.length, exams.length)}
          </small>
          {filtered && (
            <button className="link" onClick={reset}>{tr("Reset filters")}</button>
          )}
        </div>
        <details className="graded">
          <summary>{tr("How you are graded")}</summary>
          <ul>
            <li>{tr("The paper is out of 20. Every exercise has its own points, written next to it.")}</li>
            <li>{tr("Points are given step by step, often 0.25 or 0.5 each. A right method with a wrong result still earns some.")}</li>
            <li>{tr("In mathematics, the official guides accept any correct method and count the steps of your answer.")}</li>
            <li>{tr("In physics and chemistry, the guides often give separate points to the method and to the result. Write the formula before the numbers.")}</li>
            <li>{tr("In SVT, any correct definition is accepted. Answer from the documents, then from your knowledge.")}</li>
          </ul>
        </details>
        {[...new Set(paperList.map((e) => e.year))].map((y) => (
        <div className="yearBlock" key={y}>
        <h3>{y}</h3>
        <div className="yearPapers">
        {paperList.filter((e) => e.year === y).sort((a, b) => a.subject.localeCompare(b.subject)).map((e) => {
          const best = tries(e).map((t) => mark(t.score)).filter((x) => x != null);
          const label = [name(e), e.year, tr(e.session)].join(" · ");
          return (
            <div className={"item paper c" + (sub(e.subject)?.color ?? "x") + (started(e) ? " tried" : "")} key={e.url}>
              <div className="grow">
                <b>
                  {name(e)} <span>{tr(e.session)}</span>
                </b>
                {e.note && <small className="block">{tr(e.note)}</small>}
                {!!tries(e).length && (
                  <small className="block">
                    {tr("Attempts: {0}", tries(e).length)}
                    {!!best.length && <>{" "}{tr("· Best mark {0}/20", Math.max(...best))}</>}
                  </small>
                )}
                {!!done(e).length && (
                  <small className="block">
                    {tr("Done: {0}", numbers(e).filter((n) => isDone(e, n)).map(exName).join(", "))}
                  </small>
                )}
                <details>
                  <summary>{tr("Points and {0} lessons", e.lessons.length)}</summary>
                  <p className="points">{e.marks.map(([n, x]) => <span key={n}>{exName(n)}{" "}<b>{points(x)}</b></span>)}</p>
                  <ul>
                    {e.lessons.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  {tries(e).map((t) => (
                    <small className="block" key={t.id}>
                      {fmt(t.date)} · {t.score ? t.score + "/20 · " : ""}{tr("{0} min", t.minutes)}
                      {t.got && " · " + Object.entries(t.got).map(([n, v]) => exName(n) + " " + v + "/" + points(most(e, n) ?? 0)).join(", ")}
                      {t.note && " · " + t.note}
                    </small>
                  ))}
                </details>
                {correction(e) ? (
                  <a className="link" aria-label={tr("Correction") + " · " + label} href={correction(e)} target="_blank" rel="noreferrer">{tr("Correction")}{" "}<ExternalLink /></a>
                ) : <small className="block">{tr("No correction found yet")}</small>}
              </div>
              <div className="row paperActions">
                <Btn
                  title={(saved[e.url]?.star ? tr("Remove from saved") : tr("Save paper")) + " · " + label}
                  aria-pressed={!!saved[e.url]?.star}
                  onClick={() => save(e, { star: !saved[e.url]?.star })}
                >
                  <Star fill={saved[e.url]?.star ? "currentColor" : "none"} />
                </Btn>
                <button className="soft" aria-label={tr("Attempt") + " · " + label} onClick={() => start(e)}>
                  <Timer />{" "}{tr("Attempt")}
                </button>
                <a
                  className="soft"
                  aria-label={tr("PDF · {0}", label)}
                  href={e.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  PDF <ExternalLink />
                </a>
              </div>
            </div>
          );
        })}
        </div>
        </div>
        ))}
        {!paperList.length && (
          <p>{tr("No papers match these filters. Reset filters to see all papers.")}</p>
        )}
      </section>
      <section className="freq">
        <div className="row between wraprow">
          <h2>{tr("What the national exam has asked")}</h2>
          <select aria-label={tr("Subject for topic frequency")} value={freq} onChange={(e) => setFreq(e.target.value)}>
            {["math", "pc", "svt"].map((id) => (
              <option key={id} value={id}>{tr(sub(id)?.name || id)}</option>
            ))}
          </select>
        </div>
        <p>
          {tr("Based on {0} papers in this catalogue, {1}–{2}. Past papers do not predict the next exam. Lessons were tagged by hand and some may be missing.", f.total, f.from, f.to)}
        </p>
        {f.rows.map((r) => (
          <button
            className="freqRow"
            key={r.name}
            onClick={() => {
              reset();
              es(freq);
              et(r.name);
              document.querySelector("[aria-label='Exam lesson'],.filters select")?.scrollIntoView({ block: "center" });
            }}
          >
            <span className="row between">
              <b dir="auto">{r.name}</b>
              <span>{r.n}/{f.total}</span>
            </span>
            <Bar n={(100 * r.n) / f.total} />
            <small dir="ltr">{r.years.join(" · ")}</small>
          </button>
        ))}
      </section>
      {attempt && (
        <Modal title={tr("Exam attempt")} close={() => open(null)}>
          <p>
            <b>{name(attempt)} · {attempt.year} · <span>{tr(attempt.session)}</span></b>
          </p>
          <div className="chips" role="group" aria-label={tr("What did you work on?")}>
            <button type="button" className="white" aria-pressed={mode === "one"} onClick={() => setMode("one")}>{tr("One exercise")}</button>
            <button type="button" className="white" aria-pressed={mode === "all"} onClick={() => setMode("all")}>{tr("The whole paper")}</button>
          </div>
          {mode === "one" ? (
          <>
          <a className="soft" href={attempt.url} target="_blank" rel="noreferrer">
            {tr("Open the paper")}{" "}<ExternalLink />
          </a>
          <form onSubmit={logExercise}>
            <fieldset className="exercises">
              <legend>{tr("Which exercise did you do?")}</legend>
              <div className="chips">
                {numbers(attempt).map((n) => (
                  <button type="button" className="white" key={n} aria-pressed={(pick ?? next(attempt)) === n}
                    aria-label={exName(n) + " " + tr("{0} pts", points(most(attempt, n))) + (isDone(attempt, n) ? " · " + tr("Done") : "")} onClick={() => setPick(n)}>
                    {isDone(attempt, n) && <Check />}{/^\d$/.test(n) ? n : exName(n)}<small>{" "}{tr("{0} pts", points(most(attempt, n)))}</small>
                  </button>
                ))}
              </div>
            </fieldset>
            <label>
              {tr("Lesson (optional)")}
              <select name="lesson">
                <option value="">{tr("Not sure")}</option>
                {lessonsOf(attempt).map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </label>
            <label>
              {tr("Minutes")}
              <input type="number" name="minutes" min="1" max="600" required defaultValue={30} />
            </label>
            <label>
              {tr("Your mark out of {0} (optional)", points(most(attempt, pick ?? next(attempt))))}
              <input key={pick ?? next(attempt)} name="mark" inputMode="decimal" autoComplete="off" onInput={(ev) => ev.target.setCustomValidity(Number.isNaN(totalMark([["x", most(attempt, pick ?? next(attempt))]], { x: ev.target.value })) ? tr("Use a number from {0} to {1}.", 0, points(most(attempt, pick ?? next(attempt)))) : "")} />
            </label>
            <button><Check />{" "}{tr("Mark {0} as done", exName(pick ?? next(attempt)))}</button>
          </form>
          {!!done(attempt).length && (
            <div className="exerciseLog">
              <h3>{tr("Exercises done")}</h3>
              {done(attempt).map((x) => (
                <div className="row between" key={x.id}>
                  <span>
                    <b>{exName(x.n)}</b>
                    <small className="block">{[fmt(x.date), x.mark && x.mark + "/" + points(most(attempt, String(x.n)) ?? 0), tr("{0} min", x.minutes), sub(attempt.subject)?.lessons.find((l) => l.id === x.lesson)?.name].filter(Boolean).join(" · ")}</small>
                  </span>
                  <button type="button" className="link" aria-label={tr("Remove") + " · " + exName(x.n)} onClick={() => update(exerciseUndone(p, attempt, x.id))}>{tr("Remove")}</button>
                </div>
              ))}
            </div>
          )}
          </>
          ) : (
          <>
          <p>{tr("The real exam lasts 3 hours. Open the paper, start the timer and put your notes away.")}</p>
          <div className="row wraprow">
            <a className="soft" href={attempt.url} target="_blank" rel="noreferrer">
              {tr("Open the paper")}{" "}<ExternalLink />
            </a>
            <button
              type="button"
              className="white"
              onClick={() => {
                startTimer({ sub: attempt.subject, lesson: "", focus: PAPER_MINUTES, rest: 15, paper: attempt.url });
                open(null);
              }}
            >
              <Timer />{" "}{tr("Start 3-hour timer")}
            </button>
          </div>
          <form onSubmit={log}>
            <h3>{tr("Record the result")}</h3>
            <div className="pair">
              <label>
                {tr("Date")}
                <input type="date" name="date" required max={iso(new Date())} defaultValue={iso(new Date())} />
              </label>
              <label>
                {tr("Minutes")}
                <input type="number" name="minutes" min="1" max="600" required defaultValue={PAPER_MINUTES} />
              </label>
            </div>
            <fieldset className="eachMark">
              <legend>{tr("Marks for each exercise (optional)")}</legend>
              <small className="block">{correction(attempt) ? tr("Compare with the correction and give yourself the points of each step.") : tr("No correction for this paper: ask your teacher for the points.")}</small>
              {numbers(attempt).map((n) => (
                <label key={n}>
                  <span>{exName(n)}</span>
                  <input value={got[n] ?? ""} inputMode="decimal" autoComplete="off" aria-invalid={Number.isNaN(totalMark([[n, most(attempt, n)]], got)) || undefined} onChange={(ev) => setGot({ ...got, [n]: ev.target.value })} />
                  <span>/ {points(most(attempt, n))}</span>
                </label>
              ))}
              <output>{sum === null ? "" : Number.isNaN(sum) ? tr("One of these marks is too high or not a number.") : tr("Total: {0} / 20", points(sum))}</output>
            </fieldset>
            {sum === null && <label>
              {tr("Mark out of 20 (optional)")}
              <input name="score" inputMode="decimal" pattern="(20([.,]0+)?|1?\d([.,]\d+)?)" title={tr("Use 0 to 20")} />
            </label>}
            <label>
              {tr("Note (optional)")}
              <textarea name="note" maxLength="300" />
            </label>
            <button disabled={Number.isNaN(sum)}>{tr("Save attempt")}</button>
          </form>
          </>
          )}
        </Modal>
      )}
    </>
  );
}
