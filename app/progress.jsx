"use client";
import { locale, tr } from "./i18n.mjs";
import React, { useState } from "react";
import { Download } from "lucide-react";
import { add, dur } from "./engine.mjs";
import {
  altitude,
  bySubject,
  TOUBKAL,
  camps,
  climb,
  csv,
  heatmap,
  neglected,
  perDay,
  readiness,
  recap,
  scores,
  streak,
  weeks,
} from "./stats.mjs";
import { Bar, fmt } from "./ui";
import { download } from "./offline";
const text = (n) => dur(n).trim() || tr("{0} min", 0);

const trail = [[22, 168], [84, 150], [128, 116], [186, 100], [214, 60], [262, 24]];
const place = (c) => {
  const a = trail[c.stage], b = trail[c.stage + 1] || a, k = b === a ? 0 : (c.share - camps[c.stage]) / (camps[c.stage + 1] - camps[c.stage]);
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
};
const line = (list) => "M" + list.map((x) => x.join(" ")).join("L");
const campNames = () => [tr("Base camp"), tr("First ascent"), tr("Mountain trail"), tr("High camp"), tr("Summit ridge"), tr("The summit")];
const sky = (h) => (h < 6 || h >= 21 ? "night" : h < 9 ? "dawn" : h < 17 ? "day" : "dusk");
// The mountain on the home page. The sky follows the clock; each camp can be tapped.
export function Altitude({ p, open }) {
  const c = climb(p), me = place(c), names = campNames(), [at, look] = useState(null);
  const metres = (share) => tr("{0} m", Math.round((TOUBKAL * share) / 100).toLocaleString(locale())).replace(" ", "\u00a0");
  const need = at === null ? 0 : Math.ceil((camps[at] * c.total) / 100 - 1e-9) - c.done;
  return (
    <div className={"scene " + sky(new Date().getHours())}>
      <div className="view" dir="ltr">
        <svg viewBox="0 0 284 196" aria-hidden="true">
          <circle className="sun" cx="58" cy="44" r="17" />
          <g className="stars">{[[20, 20], [92, 14], [120, 44], [150, 18], [186, 34], [30, 78], [214, 14], [76, 74]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.3" />)}</g>
          <g className="clouds"><path d="M96 58h34a7 7 0 0 0-3-13 11 11 0 0 0-20-2 8 8 0 0 0-11 15Z" /><path d="M176 30h26a5.500 5.500 0 0 0-2-10 8.500 8.500 0 0 0-15-1.500 6 6 0 0 0-9 11.500Z" /></g>
          <path className="far" d="M0 196V128L38 98L70 120L118 62L160 112L196 84L240 132L284 80V196Z" />
          <path className="near" d="M0 196V178L60 160L100 128L150 112L180 98L205 66L232 48L262 24L284 48V196Z" />
          <path className="snow" d="M262 24L284 48L272 46L262 58L252 46L240 50L232 48Z" />
          <path className="shade" d="M262 24L284 48V196H190L214 140L236 104Z" />
          <path className="todo" d={line(trail)} />
          <path className="gone" pathLength="1" d={line([...trail.slice(0, c.stage + 1), me])} />
          <path className="top" d="M262 24V6L275 11L262 16" />
        </svg>
        {trail.map(([x, y], i) => (
          <button key={i} className={"camp" + (i <= c.stage ? " reached" : "")} style={{ left: (100 * x) / 284 + "%", top: (100 * y) / 196 + "%" }} aria-pressed={at === i} aria-label={names[i] + ", " + metres(camps[i])} onClick={() => look(at === i ? null : i)}><i /></button>
        ))}
        <span className="me" aria-hidden="true" style={{ left: (100 * me[0]) / 284 + "%", top: (100 * me[1]) / 196 + "%" }}>{metres(c.share)}</span>
      </div>
      <div className="sceneText">
        <p role="status">
          {at === null
            ? <><b>{tr("You are at {0}", metres(c.share))}</b><small>{tr("{0} of {1} lessons finished", c.done, c.total)}</small><small>{tr("Tap a camp")}</small></>
            : <><b>{names[at]}{" · "}{metres(camps[at])}</b><small>{need > 0 ? tr("Lessons to finish to get there: {0}", need) : tr("Camp reached")}</small></>}
        </p>
        <button className="link" onClick={open}>{tr("See progress")}</button>
      </div>
    </div>
  );
}
export function Mountain({ p }) {
  const c = climb(p), names = campNames(), me = place(c);
  return (
    <section className="mountain">
      <h2>{tr("Your Alto mountain")}</h2>
      <svg viewBox="0 0 360 190" role="img" aria-label={tr("{0}: {1} of {2} lessons finished", names[c.stage], c.done, c.total)}>
        <path className="far" d="M0 190V128L38 98L70 120L118 62L160 112L196 84L240 132L290 74L330 104L360 86V190Z" />
        <path className="near" d="M0 190V178L60 160L100 128L150 112L180 98L205 66L232 48L262 24L284 52L300 60L322 104L360 142V190Z" />
        <path className="snow" d="M262 24L284 52L272 48L262 58L252 46L240 50L232 48Z" />
        <path className="todo" d={line(trail)} />
        <path className="gone" d={line([...trail.slice(0, c.stage + 1), me])} />
        {trail.map(([x, y], i) => <circle key={i} className={i <= c.stage ? "gone" : "todo"} cx={x} cy={y} r="4" />)}
        <g transform={`translate(${me[0]} ${me[1]})`}><path className="flag" d="M0 0V-22L15 -17L0 -12" /></g>
      </svg>
      <p><b>{names[c.stage]}</b>{" · "}{tr("{0} m", altitude(p).toLocaleString(locale()))}{" · "}{tr("{0} of {1} lessons finished with their exercises", c.done, c.total)}</p>
      <small className="block">{c.stage === 5 ? tr("You finished the programme. Keep it fresh with mixed quizzes and past papers.") : tr("Next: {0}. Lessons to finish: {1}", names[c.stage + 1], c.toNext)}</small>
      <small className="block">{tr("The summit is Toubkal, {0} m. Your altitude is the share of lessons finished.", TOUBKAL.toLocaleString(locale()))}</small>
    </section>
  );
}
export function Recap({ p, today, openSheet, openSubject, done }) {
  const r = recap(p, today), change = r.minutes - r.before;
  const next = r.hard || r.neglected;
  return (
    <section className="recap">
      <h2>{tr("Your last 7 days")}</h2>
      {!r.minutes ? <p>{tr("No study logged in the last 7 days. One short session is enough to start again.")}</p> : (
        <ul>
          <li>{tr("Studied: {0}, on {1} of 7 days.", text(r.minutes), r.days)}{" "}{r.before > 0 && change !== 0 && (change > 0 ? tr("That is {0} more than the 7 days before.", text(change)) : tr("That is {0} less than the 7 days before.", text(-change)))}</li>
          {r.planned > 0 && <li>{tr("Planned sessions done: {0} of {1}.", r.kept, r.planned)}</li>}
          {!!r.lessons.length && <li>{tr("Lessons worked on: {0}", r.lessons.map((l) => l.name).join(", "))}</li>}
        </ul>
      )}
      {next && (
        <p className="tip">
          <b>{tr("Next step")}</b>{": "}
          {r.hard
            ? tr("you found “{0}” hard. Go back to it first.", r.hard.name)
            : r.neglected.days == null
              ? tr("you have not logged {0} yet.", tr(r.neglected.s.name))
              : tr("your last {0} session was {1} days ago.", tr(r.neglected.s.name), r.neglected.days)}
          <button className="white" onClick={() => (r.hard ? openSheet(r.hard.sub, r.hard.id) : openSubject(r.neglected.s.id))}>{r.hard ? tr("Open the lesson") : tr("View lessons")}</button>
        </p>
      )}
      {done && <button onClick={done}>{tr("Got it")}</button>}
    </section>
  );
}
export default function Progress({ p, today, openSubject, openSheet, log }) {
  const done = weeks(p, today), now = done.at(-1), before = done.at(-2);
  const month = bySubject(p, add(today, -27), today);
  const top = Math.max(1, ...month.map((x) => x.n)), peak = Math.max(60, ...done.map((w) => w.studied));
  const marks = scores(p).slice(-12), left = neglected(p, today);
  const days = perDay(p), map = heatmap(p, today);
  const active = Array.from({ length: 28 }, (_, i) => add(today, -i)).filter((d) => days.has(d)).length;
  return (
    <>
      <div className="title row between">
        <div>
          <h1>{tr("Progress")}</h1>
          <p>{tr("Calculated from your own logs. Nothing here is estimated for you.")}</p>
        </div>
        {!!p.logs.length && (
          <button className="white" onClick={() => download("study-alto-log.csv", csv(p), "text/csv;charset=utf-8")}>
            <Download />{" "}{tr("Export log (CSV)")}
          </button>
        )}
      </div>
      <Mountain p={p} />
      {!p.logs.length ? (
        <section>
          <h2>{tr("Nothing logged yet")}</h2>
          <p>{tr("Log your first session to see your study time, marks and readiness.")}</p>
          <button onClick={log}>{tr("Log study")}</button>
        </section>
      ) : (
        <div className="stack">
          <section>
            <h2>{tr("This week")}</h2>
            <div className="weeklyTotals four">
              {[
                [tr("Studied"), text(now.studied)],
                [tr("Last week"), text(before.studied)],
                [tr("Current streak"), streak(p, today)],
                [tr("Days studied out of 28"), active],
              ].map(([n, v]) => (
                <div key={n}>
                  <small>{n}</small>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
            <small className="block">{tr("The streak counts days with a log. One rest day a week does not break it.")}</small>
          </section>
          <Recap {...{ p, today, openSheet, openSubject }} />
          <section>
            <h2>{tr("Readiness by subject")}</h2>
            <div className="paceGrid">
              {p.subjects.filter((s) => s.major).map((s) => {
                const r = readiness(p, s, today);
                return (
                  <div key={s.id}>
                    <h3>{tr(s.name)}</h3>
                    {r.value == null ? (
                      <p>{tr("Add two marks from the last 60 days to see a readiness figure.")}</p>
                    ) : (
                      <p className="bigNumber">{r.value}<small>/ 100</small></p>
                    )}
                    <Bar n={r.value ?? r.coverage} />
                    <p>{tr("Programme finished: {0}% · Lessons left: {1}", r.coverage, r.left)}</p>
                    {r.average != null && <p>{tr("Average of recent marks: {0}/20 ({1})", r.average.toFixed(1), r.marks)}</p>}
                    <button className="link" onClick={() => openSubject(s.id)}>{tr("View lessons")}</button>
                  </div>
                );
              })}
            </div>
            <small className="block">
              {tr("Half is the share of lessons finished with exercises. Half is the average of your last five marks. It describes your work so far and does not predict your exam result.")}
            </small>
          </section>
          <section>
            <h2>{tr("Study activity")}</h2>
            <div className="heat" role="img" aria-label={tr("Study minutes per day over the last 18 weeks")}>
              {map.map((w) => (
                <div key={w[0].day}>
                  {w.map((d) => (
                    <i key={d.day} data-level={d.future ? "x" : d.level} title={tr("{0} · {1} min", fmt(d.day), d.n)} />
                  ))}
                </div>
              ))}
            </div>
            <div className="row heatKey" aria-hidden="true">
              <small>0</small>
              {[0, 1, 2, 3, 4].map((n) => <i key={n} data-level={n} />)}
              <small>2 h+</small>
            </div>
          </section>
          <div className="grid">
            <section>
              <h2>{tr("Planned and studied")}</h2>
              {done.map((w) => (
                <div className="weekRow" key={w.start}>
                  <small>{fmt(w.start)}</small>
                  <div>
                    <Bar n={(100 * w.studied) / peak} />
                    <small className="block">
                      {text(w.studied)}
                      {!!w.sessions && <>{" "}{tr("· Planned sessions done: {0}/{1}", w.kept, w.sessions)}</>}
                    </small>
                  </div>
                </div>
              ))}
            </section>
            <section>
              <h2>{tr("Time by subject, last 28 days")}</h2>
              {month.map(({ s, n }) => (
                <div className="subjectRank flat" key={s.id}>
                  <div>
                    <div className="row between"><b>{tr(s.name)}</b><span>{text(n)}</span></div>
                    <Bar n={(100 * n) / top} />
                  </div>
                </div>
              ))}
              {left.map(({ s, days: n }) => (
                <p className="tip" key={s.id}>
                  <b>{tr(s.name)}</b>{": "}
                  {n == null ? <span>{tr("No study logged yet.")}</span> : <span>{tr("Days since your last session: {0}", n)}</span>}
                </p>
              ))}
            </section>
          </div>
          <section>
            <h2>{tr("Recent marks")}</h2>
            {marks.length ? (
              <div className="marks">
                {marks.map((m, i) => (
                  <div key={i}>
                    <b>{m.score}</b>
                    <span><i style={{ height: m.score * 5 + "%" }} /></span>
                    <small>{tr(p.subjects.find((s) => s.id === m.sub)?.name)}</small>
                    <small>{fmt(m.date)}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p>{tr("Add a practice score in Daily check-in to see marks here.")}</p>
            )}
          </section>
        </div>
      )}
    </>
  );
}
