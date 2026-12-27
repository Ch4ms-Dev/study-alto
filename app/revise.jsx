"use client";
import { tr } from "./i18n.mjs";
import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  Headphones,
  Coffee,
  Pause,
  Pencil,
  Play,
  Plus,
  Square,
  Download,
  Upload,
} from "lucide-react";
import { uid } from "./engine.mjs";
import { useSheets } from "./lessons";
import { MixedQuiz } from "./ways";
import {
  answers,
  dueCards,
  mastered,
  MAX_CARDS,
  parseCards,
  schedule,
  struggling,
  writeCards,
} from "./cards.mjs";
import * as focus from "./focus.mjs";
import { Formula } from "./formula";
import { useVoice } from "./ways";
import { chime, notify, unlockSound } from "./alerts";
import { Modal, Tag, form } from "./ui";
import { download } from "./offline";

export function useTimer(username) {
  const key = "alto-focus:" + username;
  const [t, set] = useState(null);
  const [now, tick] = useState(0);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved?.focus > 0 && saved.rest >= 0) set(saved);
    } catch {}
    tick(Date.now());
  }, []);
  useEffect(() => {
    if (!t?.since) return;
    const id = setInterval(() => tick(Date.now()), 500);
    return () => clearInterval(id);
  }, [t]);
  const save = (next) => {
    set(next);
    tick(Date.now());
    try {
      if (next) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
    } catch {}
  };
  useEffect(() => {
    if (t?.since == null || !now) return;
    const next = focus.advance(t, now);
    if (next !== t) save(next);
    else if (focus.over(t, now) && !t.rang) save({ ...t, rang: true });
    else return;
    if (t.sound !== false) chime();
    notify(next === t ? tr("Time is up. Log this session, then rest.") : next.phase === "rest" ? tr("Take a break") : tr("Back to focus"), "timer");
  }, [t, now]);
  return { t, now, save };
}
export function MiniTimer({ timer: { t, now }, open }) {
  if (!t) return null;
  const done = focus.over(t, now);
  return (
    <button className="miniTimer" onClick={open} aria-label={tr("Open focus timer")}>
      {t.phase === "rest" ? <Coffee /> : <Play />}
      <span>{done ? tr("Done") : focus.clock(focus.left(t, now))}</span>
    </button>
  );
}
function Timer({ timer: { t, now, save }, p, sub, subOpts, logStudy, message, launch }) {
  const [id, choose] = useState(launch?.sub || p.subjects[0].id);
  const [big, zoom] = useState(launch?.type === "focus" && !!t);
  const box = useRef();
  const over = t && focus.over(t, now);
  // Focus mode is a full-page dialog: it also works on iPhone, and keeps the screen on.
  useEffect(() => {
    const d = box.current;
    if (!big || !d) return;
    d.showModal();
    let lock;
    const hold = async () => {
      if (!document.hidden) lock = await navigator.wakeLock?.request("screen").catch(() => null);
    };
    hold();
    document.addEventListener("visibilitychange", hold);
    return () => {
      document.removeEventListener("visibilitychange", hold);
      lock?.release().catch(() => {});
      d.close();
    };
  }, [big, !t]);
  function finish() {
    const minutes = focus.studied(t, now);
    zoom(false);
    if (minutes < 1) {
      save(null);
      return message(tr("Less than a minute, so nothing to log"));
    }
    logStudy({ id: t.log, sub: t.sub, lesson: t.lesson, duration: minutes }, () => save(null));
  }
  if (!t)
    return (
      <section>
        <h2>{tr("Focus timer")}</h2>
        <p>{tr("Pick a subject and put your phone away. The timer keeps going if you lock the screen or refresh.")}</p>
        <form
          onSubmit={(e) => {
            const a = form(e);
            unlockSound();
            save(focus.start({ sub: id, lesson: a.lesson, focus: +a.focus, rest: +a.rest, rounds: +a.rounds, sound: a.sound === "on" }, Date.now()));
            zoom(true);
          }}
        >
          <label>
            {tr("Subject")}
            <select value={id} onChange={(e) => choose(e.target.value)}>{subOpts}</select>
          </label>
          <label>
            {tr("Lesson")}
            <select name="lesson">
              <option value="">{tr("General practice")}</option>
              {sub(id)?.lessons.map((l) => (
                <option key={l.id} value={l.id}>{l.name}</option>
              ))}
            </select>
          </label>
          <div className="pair">
            <label>
              {tr("Focus minutes")}
              <input type="number" name="focus" min="5" max="180" required defaultValue={p.focusLength || 25} />
            </label>
            <label>
              {tr("Break minutes")}
              <input type="number" name="rest" min="1" max="60" required defaultValue={5} />
            </label>
          </div>
          <label>
            {tr("Rounds")}
            <select name="rounds" defaultValue="4">
              {[1, 2, 3, 4, 6, 8].map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
          <small>{tr("Breaks start by themselves. After four rounds the break lasts 15 minutes. Only focus time is logged.")}</small>
          <label className="check"><input type="checkbox" name="sound" defaultChecked />{tr("Sound at the end of each round")}</label>
          <button><Play />{" "}{tr("Start timer")}</button>
        </form>
      </section>
    );
  const Box = big ? "dialog" : "section";
  return (
    <Box ref={box} className={"timerBox" + (big ? " focusMode" : "")} aria-label={tr("Focus timer")} onCancel={(e) => { e.preventDefault(); zoom(false); }}>
      <div className="eyebrow">
        {t.phase === "rest" ? tr("Break") : tr("Focus")}
        {t.rounds > 1 && " · " + tr("Round {0} of {1}", t.round, t.rounds)}
      </div>
      <h2>{tr(sub(t.sub)?.name)}</h2>
      {t.lesson && <p dir="auto">{sub(t.sub)?.lessons.find((l) => l.id === t.lesson)?.name}</p>}
      <div className="clockFace" role="timer" aria-live="off">{focus.clock(focus.left(t, now))}</div>
      <p role="status">
        {over ? (t.phase === "focus" ? tr("Time is up. Log this session, then rest.") : tr("Break over.")) : ""}
      </p>
      <div className="row wraprow">
        {(t.phase === "focus" || t.total > 0) && (
          <button onClick={finish}><Check />{" "}{tr("Finish and log")}</button>
        )}
        {!over && (
          <button className="white" onClick={() => save(t.since ? focus.pause(t, Date.now()) : focus.resume(t, Date.now()))}>
            {t.since ? <Pause /> : <Play />}
            {t.since ? tr("Pause") : tr("Resume")}
          </button>
        )}
        <button className="white" onClick={() => zoom(!big)}>{big ? tr("Leave focus mode") : tr("Focus mode")}</button>
        <button
          className="plain"
          onClick={() => {
            if (focus.studied(t, now) < 1 || confirm(tr("Discard this session without logging it?"))) save(null);
          }}
        >
          <Square /> {tr("Discard")}
        </button>
      </div>
    </Box>
  );
}
function Review({ ids, cards, today, answer, close, message }) {
  const voice = useVoice(message);
  const [queue, setQueue] = useState(ids);
  const [shown, show] = useState(false);
  const [count, add] = useState(0);
  const c = cards.find((x) => x.id === queue[0]);
  if (!c)
    return (
      <Modal title={tr("Review")} close={close}>
        <p role="status">{tr("Done. Cards reviewed: {0}", count)}</p>
        <button onClick={close}>{tr("Close")}</button>
      </Modal>
    );
  function reply(i) {
    answer(c, i);
    add(count + 1);
    show(false);
    setQueue(i === 0 ? [...queue.slice(1), c.id] : queue.slice(1));
  }
  return (
    <Modal title={tr("Review")} close={close}>
      <small>{tr("Cards left: {0}", queue.length)}</small>
      <div className={"flash" + (shown ? " turned" : " closed")} key={c.id + shown} onClick={() => show(true)}>
        <Formula text={c.q} />
        {shown && (
          <>
            <hr />
            <Formula text={c.a} />
          </>
        )}
      </div>
      <button className="link" onClick={() => voice.say(shown ? [c.q, c.a] : [c.q])}><Headphones />{" "}{voice.on ? tr("Stop") : tr("Listen")}</button>
      {shown ? (
        <>
          <p>{tr("How well did you remember it?")}</p>
          <div className="answers">
            {answers.map((a, i) => (
              <button key={a} className={i === 2 ? "" : "white"} onClick={() => reply(i)}>
                <span>{tr(a)}</span>
                <small>{tr("{0} d", schedule(c, i, today).gap)}</small>
              </button>
            ))}
          </div>
        </>
      ) : (
        <button autoFocus onClick={() => show(true)}>{tr("Show answer")}</button>
      )}
    </Modal>
  );
}
export default function Revise({ p, update, sub, subOpts, today, message, timer, logStudy, launch }) {
  const cards = p.cards || [];
  const [deck, pick] = useState(""),
    [m, open] = useState(() => (launch?.type === "cards" && dueCards(cards, today).length ? { type: "review", ids: dueCards(cards, today).map((c) => c.id) } : launch?.type === "mixed" ? { type: "mixed" } : null)),
    [id, choose] = useState("");
  const sheets = useSheets();
  const mix = p.subjects.filter((s) => !deck || s.id === deck).flatMap((s) => s.lessons.filter((l) => l.stage > 0 && sheets?.[l.id]).map((l) => ({ s, l })));
  const due = dueCards(cards, today, deck);
  const shown = cards.filter((c) => !deck || c.sub === deck);
  const lessonsOf = (s) => sub(s)?.lessons || [];
  function put(list, text) {
    if (cards.length + list.length > MAX_CARDS) return message(tr("You reached the limit of 1500 cards. Delete some first."));
    update({ cards: [...cards, ...list] });
    open(null);
    message(text);
  }
  return (
    <>
      <div className="title row between">
        <div>
          <h1>{tr("Revise")}</h1>
          <p>{tr("Test yourself with flashcards, or run a timed session.")}</p>
        </div>
      </div>
      <div className="grid">
        <div className="stack">
          <section>
            <div className="row between wraprow">
              <h2>{tr("Flashcards")}</h2>
              <select aria-label={tr("Deck")} value={deck} onChange={(e) => pick(e.target.value)}>
                <option value="">{tr("All subjects")}</option>
                {subOpts}
              </select>
            </div>
            <div className="weeklyTotals">
              {[[tr("Due today"), due.length], [tr("Known well"), shown.filter(mastered).length], [tr("Often forgotten"), shown.filter(struggling).length]].map(([n, v]) => (
                <div key={n}>
                  <small>{n}</small>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
            <div className="row wraprow deckActions">
              <button disabled={!due.length} onClick={() => open({ type: "review", ids: due.map((c) => c.id) })}>
                <Play />{" "}{tr("Review now")}
              </button>
              <button className="white" onClick={() => { choose(deck || p.subjects[0].id); open({ type: "card" }); }}>
                <Plus />{" "}{tr("Add card")}
              </button>
              <button className="white" onClick={() => { choose(deck || p.subjects[0].id); open({ type: "import" }); }}>
                <Upload />{" "}{tr("Import")}
              </button>
              {!!shown.length && (
                <button className="white" onClick={() => download("study-alto-cards.txt", writeCards(shown))}>
                  <Download />{" "}{tr("Export")}
                </button>
              )}
            </div>
            {!cards.length && (
              <p>{tr("No cards yet. Write a question on one side and the answer on the other. Cards you find hard come back sooner. Only you can see them.")}</p>
            )}
            {shown.slice(0, 60).map((c) => (
              <button className="item" key={c.id} onClick={() => { choose(c.sub); open({ type: "card", c }); }}>
                <Tag s={sub(c.sub)} />
                <div className="grow">
                  <b dir="auto"><Formula text={c.q} /></b>
                  <small className="block" dir="auto"><Formula text={c.a} /></small>
                </div>
                <Pencil />
              </button>
            ))}
            {shown.length > 60 && <small>{tr("Showing the first 60 cards. Choose a subject to narrow the list.")}</small>}
          </section>
        </div>
        <div className="stack">
          <section>
            <h2>{tr("Mixed quiz")}</h2>
            <p>{mix.length ? tr("Up to 10 questions from all the lessons you have started, in random order. Mistakes come back as flashcards. Lessons included: {0}", mix.length) : sheets ? tr("Mark a lesson as in progress or finished, and its questions will appear here.") : tr("Loading…")}</p>
            <button disabled={!mix.length} onClick={() => open({ type: "mixed" })}><Play />{" "}{tr("Start the quiz")}</button>
          </section>
          <Timer {...{ timer, p, sub, subOpts, logStudy, message, launch }} />
        </div>
      </div>
      {m?.type === "mixed" && mix.length > 0 && <MixedQuiz {...{ sheets, lessons: mix, update, today, close: () => open(null) }} />}
      {m?.type === "review" && (
        <Review
          ids={m.ids}
          cards={cards}
          today={today}
          message={message}
          close={() => open(null)}
          answer={(c, i) =>
            update((plan) => ({ cards: plan.cards.map((x) => (x.id === c.id ? schedule(x, i, today) : x)) }))
          }
        />
      )}
      {m?.type === "card" && (
        <Modal title={m.c ? tr("Edit card") : tr("Add card")} close={() => open(null)}>
          <form
            onSubmit={(e) => {
              const a = form(e);
              const card = { ...m.c, id: m.c?.id || uid(), sub: id, lesson: a.lesson, q: a.q.trim(), a: a.a.trim() };
              if (!m.c) return put([card], tr("Card added"));
              update({ cards: cards.map((x) => (x.id === card.id ? card : x)) });
              open(null);
              message(tr("Card saved"));
            }}
          >
            <label>
              {tr("Subject")}
              <select value={id} onChange={(e) => choose(e.target.value)}>{subOpts}</select>
            </label>
            <label>
              {tr("Lesson")}
              <select name="lesson" key={id} defaultValue={m.c?.lesson}>
                <option value="">{tr("General practice")}</option>
                {lessonsOf(id).map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </label>
            <label>
              {tr("Question")}
              <textarea name="q" dir="auto" required maxLength="600" defaultValue={m.c?.q} />
            </label>
            <label>
              {tr("Answer")}
              <textarea name="a" dir="auto" required maxLength="1200" defaultValue={m.c?.a} />
            </label>
            <small>{tr("Write formulas between dollar signs, for example $\\tau = RC$.")}</small>
            <button>{tr("Save card")}</button>
            {m.c && (
              <button
                type="button"
                className="danger"
                onClick={() => {
                  update({ cards: cards.filter((x) => x.id !== m.c.id) });
                  open(null);
                  message(tr("Card deleted"), { cards });
                }}
              >
                {tr("Delete card")}
              </button>
            )}
          </form>
        </Modal>
      )}
      {m?.type === "import" && (
        <Modal title={tr("Import cards")} close={() => open(null)}>
          <form
            onSubmit={(e) => {
              const a = form(e);
              const { cards: list, bad } = parseCards(a.text, id, a.lesson);
              if (!list.length) return open({ ...m, error: tr("No cards found. Put :: between the question and the answer.") });
              put(list, bad.length ? tr("Some lines had no answer and were skipped") : tr("Cards added"));
            }}
          >
            <label>
              {tr("Subject")}
              <select value={id} onChange={(e) => choose(e.target.value)}>{subOpts}</select>
            </label>
            <label>
              {tr("Lesson")}
              <select name="lesson" key={id}>
                <option value="">{tr("General practice")}</option>
                {lessonsOf(id).map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </label>
            <label>
              {tr("File from Anki or Quizlet (text export)")}
              <input
                type="file"
                accept=".txt,.csv,.tsv,text/plain"
                onChange={async (e) => {
                  const file = e.target.files[0], box = e.target.form.elements.text;
                  if (file && file.size <= 60000) box.value = await file.text();
                  else if (file) open({ ...m, error: tr("This file is too large. Import it in parts of 60 KB.") });
                }}
              />
            </label>
            <label>
              {tr("One card per line: question :: answer")}
              <textarea name="text" dir="auto" rows="8" required maxLength="60000" placeholder="Constante de temps du dipôle RC :: τ = RC" />
            </label>
            {m.error && <p className="tip" role="alert">{m.error}</p>}
            <button>{tr("Import cards")}</button>
          </form>
        </Modal>
      )}
    </>
  );
}
