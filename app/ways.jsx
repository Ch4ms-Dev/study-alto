"use client";
import { tr } from "./i18n.mjs";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, FlaskConical, Headphones, HelpCircle, Mic, Palette, Printer, Puzzle, RotateCcw, Square } from "lucide-react";
import { diagramFor, diagrams } from "./diagrams.mjs";
import { mixed, pool, quiz, shuffle } from "./learn.mjs";
import { labFor } from "./lab.mjs";
import { spoken } from "./speak.mjs";
import { add } from "./engine.mjs";
import { Formula } from "./formula";
import { Modal } from "./ui";

// Drawn formulas have no text for a screen reader, so buttons say them in words.
const sayable = (text) => (/[\\$]/.test(text) ? spoken(text) : undefined);
// Reads French text with the voice built into the device. Nothing is sent by us.
export function useVoice(message) {
  const [on, set] = useState(false);
  useEffect(() => () => globalThis.speechSynthesis?.cancel(), []);
  function stop() {
    speechSynthesis.cancel();
    set(false);
  }
  function say(texts) {
    if (!globalThis.speechSynthesis) return message(tr("This browser cannot read aloud."));
    if (on) return stop();
    const voices = speechSynthesis.getVoices();
    const voice = voices.find((v) => v.lang.toLowerCase().startsWith("fr"));
    if (voices.length && !voice) return message(tr("Install a French voice in your phone settings to listen."));
    speechSynthesis.cancel();
    texts.forEach((t, i) => {
      const u = new SpeechSynthesisUtterance(spoken(t));
      u.lang = "fr-FR";
      if (voice) u.voice = voice;
      u.rate = 0.92;
      if (i === texts.length - 1) u.onend = () => set(false);
      u.onerror = () => set(false);
      speechSynthesis.speak(u);
    });
    set(true);
  }
  return { on, say };
}
// Missed questions come back tomorrow as flashcards.
export function keepMissed(update, today, missed) {
  update((p) => {
    const mine = p.cards || [], due = add(today, 1);
    const list = missed.map((c) => ({ id: "sheet:" + c.lesson + ":" + c.n, sub: c.sub, lesson: c.lesson, q: c.q, a: c.a, due }));
    const ids = new Set(list.map((c) => c.id));
    return { cards: [...mine.map((c) => (ids.has(c.id) ? { ...c, due } : c)), ...list.filter((c) => !mine.some((x) => x.id === c.id))] };
  });
}
export const Options = ({ c, picked, choose }) => (
  <div className="options">
    {c.options.map((o) => (
      <button
        key={c.q + o}
        lang="fr"
        aria-label={sayable(o)}
        className={"white" + (picked === null ? "" : o === c.a ? " right" : o === picked ? " wrong" : "")}
        disabled={picked !== null}
        onClick={() => choose(o)}
      >
        <Formula text={o} />
      </button>
    ))}
  </div>
);
// make() returns a new round of questions. Each one carries its subject.
function Quiz({ title, make, update, today, close }) {
  const [round, again] = useState(0);
  const list = useMemo(make, [round]);
  const [i, next] = useState(0), [picked, pick] = useState(null), [missed, miss] = useState([]);
  const c = list[i];
  if (!c)
    return (
      <Modal title={title} close={close}>
        <p className="bigNumber" role="status">{list.length - missed.length} / {list.length}</p>
        {missed.map((m) => (
          <div className="missed" key={m.q} lang="fr" dir="ltr">{m.name && <small className="block">{m.name}</small>}<Formula text={m.q} /><b><Formula text={m.a} /></b></div>
        ))}
        <p>{missed.length ? tr("The ones you missed will come back tomorrow as flashcards.") : tr("All correct. Move on to an exercise.")}</p>
        <div className="row wraprow">
          <button onClick={() => { next(0); pick(null); miss([]); again(round + 1); }}><RotateCcw />{" "}{tr("Try again")}</button>
          <button className="white" onClick={close}>{tr("Close")}</button>
        </div>
      </Modal>
    );
  return (
    <Modal title={title} close={close}>
      <small>{tr("Question {0} of {1}", i + 1, list.length)}</small>
      <div className="quizBar" aria-hidden="true">{list.map((x, n) => <i key={n} className={n < i || (n === i && picked !== null) ? (missed.includes(x) ? "no" : "yes") : ""} />)}</div>
      <div className="flash" lang="fr" dir="ltr"><Formula text={c.q} /></div>
      <Options {...{ c, picked }} choose={(o) => {
        pick(o);
        if (o === c.a) return;
        miss([...missed, c]);
        keepMissed(update, today, [c]);
      }} />
      <p role="status">{picked === null ? "" : picked === c.a ? tr("Correct.") : tr("Not quite. The right answer is marked.")}{picked !== null && c.name && <small className="block" lang="fr">{c.name}</small>}</p>
      {picked !== null && <button autoFocus onClick={() => { next(i + 1); pick(null); }}>{tr("Continue")}</button>}
    </Modal>
  );
}
// One question at a time on the home page, from the lessons already started.
export function OneQuestion({ sheets, lessons, update, today, more }) {
  const [round, again] = useState(0), [picked, pick] = useState(null), [run, count] = useState(0);
  const c = useMemo(() => mixed(sheets, lessons, 1)[0], [round]);
  if (!c) return null;
  return (
    <section className="one">
      <div className="row between"><h2>{tr("One question")}</h2>{run > 1 && <span className="run" role="status">{tr("{0} in a row", run)}</span>}</div>
      <div className="ask" lang="fr" dir="ltr"><small>{c.name}</small><Formula text={c.q} /></div>
      <Options {...{ c, picked }} choose={(o) => {
        pick(o);
        if (o === c.a) return count(run + 1);
        count(0);
        keepMissed(update, today, [c]);
      }} />
      <p role="status" className="verdict">{picked === null ? "" : picked === c.a ? tr("Correct.") : tr("Not quite. It will come back tomorrow as a flashcard.")}</p>
      {picked !== null && (
        <div className="row wraprow">
          <button onClick={() => { pick(null); again(round + 1); }}>{tr("Another one")}</button>
          <button className="white" onClick={more}>{tr("Full quiz")}</button>
        </div>
      )}
    </section>
  );
}
export const MixedQuiz = ({ sheets, lessons, ...rest }) => (
  <Quiz title={tr("Mixed quiz")} make={() => mixed(sheets, lessons, 10)} {...rest} />
);
function Match({ sheets, s, l, close }) {
  const [round, again] = useState(0);
  const { left, right } = useMemo(() => {
    const list = pool(sheets, s, l.id, 5);
    return { left: shuffle(list), right: shuffle(list) };
  }, [round]);
  const [a, choose] = useState(null), [done, solve] = useState([]), [bad, wrong] = useState(null), [tries, count] = useState(0);
  const over = done.length === left.length;
  function answer(c) {
    if (!a) return;
    count(tries + 1);
    if (c.q === a.q) {
      solve([...done, c.q]);
      choose(null);
      wrong(null);
    } else wrong(c.q);
  }
  return (
    <Modal title={tr("Match the pairs")} close={close}>
      <p role="status">{over ? tr("Done in {0} tries for {1} pairs.", tries, left.length) : bad ? tr("Not that one. Try another answer.") : a ? tr("Now choose its answer.") : tr("Choose a question first.")}</p>
      <div className="match" lang="fr" dir="ltr">
        <div>{left.map((c) => <button key={c.q} aria-label={sayable(c.q)} className={"white" + (a === c ? " chosen" : "")} aria-pressed={a === c} disabled={done.includes(c.q)} onClick={() => { choose(c); wrong(null); }}><Formula text={c.q} /></button>)}</div>
        <div>{right.map((c) => <button key={c.q} aria-label={sayable(c.a)} className={"white" + (bad === c.q ? " wrong" : "")} disabled={done.includes(c.q) || !a} onClick={() => answer(c)}><Formula text={c.a} /></button>)}</div>
      </div>
      {over && (
        <div className="row wraprow">
          <button onClick={() => { solve([]); count(0); again(round + 1); }}><RotateCcw />{" "}{tr("Play again")}</button>
          <button className="white" onClick={close}>{tr("Close")}</button>
        </div>
      )}
    </Modal>
  );
}
// Explain the lesson with the notes closed, then compare with the essentials.
// The recording lives in this window only: it is never saved or sent.
function Explain({ sheet, l, close, message }) {
  const [state, go] = useState("ready"), [url, play] = useState(""), [text, write] = useState(""), [said, tick] = useState([]);
  const rec = useRef(), limit = useRef(), link = useRef("");
  const free = () => {
    clearTimeout(limit.current);
    rec.current?.stream.getTracks().forEach((t) => t.stop());
  };
  useEffect(() => () => { free(); URL.revokeObjectURL(link.current); }, []);
  async function record() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = (rec.current = new MediaRecorder(stream)), parts = [];
      r.ondataavailable = (e) => parts.push(e.data);
      r.onstop = () => {
        free();
        URL.revokeObjectURL(link.current);
        link.current = URL.createObjectURL(new Blob(parts, { type: r.mimeType }));
        play(link.current);
        go("check");
      };
      r.start();
      go("recording");
      limit.current = setTimeout(() => r.state === "recording" && r.stop(), 180000);
    } catch {
      message(tr("The microphone is not available. Write your explanation instead."));
    }
  }
  return (
    <Modal title={tr("Explain it")} close={close}>
      <p>{tr("Close your notes. Explain this lesson as if to a friend, aloud or in writing. Then see what you forgot.")}</p>
      <h3 dir="auto">{l.name}</h3>
      {state !== "check" ? (
        <>
          <button className={state === "recording" ? "recording" : ""} onClick={() => (state === "recording" ? rec.current.stop() : record())}>
            {state === "recording" ? <Square /> : <Mic />}{" "}{state === "recording" ? tr("Stop recording") : tr("Record my voice")}
          </button>
          {state === "ready" && (
            <>
              <label>{tr("Or write what you remember")}<textarea rows="5" dir="auto" maxLength="3000" value={text} onChange={(e) => write(e.target.value)} /></label>
              <button className="white" disabled={text.trim().length < 10} onClick={() => go("check")}>{tr("Compare")}</button>
            </>
          )}
          <small className="block">{tr("Your voice stays on this device and disappears when you close this window. Three minutes at most.")}</small>
        </>
      ) : (
        <>
          {url && <audio controls src={url} aria-label={tr("My explanation")} />}
          {text && <blockquote dir="auto">{text}</blockquote>}
          <h3>{tr("Tick what you said")}</h3>
          {sheet.points.map((x, i) => (
            <label className="check point" key={x}>
              <input type="checkbox" checked={said.includes(i)} onChange={(e) => tick(e.target.checked ? [...said, i] : said.filter((n) => n !== i))} />
              <span lang="fr" dir="ltr"><Formula text={x} /></span>
            </label>
          ))}
          <p role="status">{said.length === sheet.points.length ? tr("You remembered everything important.") : tr("{0} of {1} key points. Read the others once, then explain again tomorrow.", said.length, sheet.points.length)}</p>
          <button onClick={() => { play(""); write(""); tick([]); go("ready"); }}><RotateCcw />{" "}{tr("Try again")}</button>
        </>
      )}
    </Modal>
  );
}
const paints = ["#f2a65a", "#6fb3d9", "#8fc77c", "#e58aa8", "#c9a7ea", "#f4d35e", "#7fd1c2", "#d98c6a"];
const paintNames = ["Orange", "Blue", "Green", "Rose", "Violet", "Yellow", "Turquoise", "Brown"];
export function Drawing({ id, colours = {}, act, label }) {
  const d = diagrams[id];
  return (
    <svg className="diagram" viewBox="0 0 400 300" role={act ? "group" : "img"} aria-label={label || d.title}>
      {d.parts.map(([name, path, w], i) => {
        const c = paints[colours[i]] || (w ? "#b9b9b9" : "#fff");
        return (
          <path
            key={name}
            d={path}
            fill={c}
            stroke={w ? c : "#222"}
            strokeWidth={w || 1.6}
            strokeLinejoin="round"
            {...(act ? { role: "button", tabIndex: 0, "aria-label": act.label(name, i), onClick: () => act.do(i), onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act.do(i); } } } : {})}
          />
        );
      })}
    </svg>
  );
}
function Colour({ id, p, update, close }) {
  const d = diagrams[id], mine = p.colours?.[id] || {};
  const [paint, choose] = useState(0), [order, start] = useState(null), [n, next] = useState(0), [found, find] = useState({}), [slips, slip] = useState(0), [hint, tell] = useState("");
  const set = (i) => update((plan) => ({ colours: { ...plan.colours, [id]: { ...plan.colours?.[id], [i]: paint } } }));
  const target = order?.[n], over = order && n >= order.length;
  function guess(i) {
    if (over || found[i] !== undefined) return;
    if (i === target) {
      find({ ...found, [i]: n % paints.length });
      next(n + 1);
      tell("");
    } else {
      slip(slips + 1);
      tell(tr("That is: {0}", d.parts[i][0]));
    }
  }
  return (
    <Modal title={d.title} close={close}>
      <div className="row wraprow choice">
        <button className={order ? "white" : ""} aria-pressed={!order} onClick={() => start(null)}>{tr("Colour")}</button>
        <button className={order ? "" : "white"} aria-pressed={!!order} onClick={() => { start(shuffle(d.parts.map((_, i) => i))); next(0); find({}); slip(0); tell(""); }}>{tr("Name the parts")}</button>
      </div>
      {order && <p className="ask" role="status">{over ? tr("All {0} parts found, with {1} mistakes.", order.length, slips) : <>{tr("Tap: {0}", d.parts[target][0])}{hint && <small className="block">{hint}</small>}</>}</p>}
      <Drawing id={id} colours={order ? found : mine} act={{ do: order ? guess : set, label: (name, i) => (order ? tr("Part {0}", i + 1) : name) }} />
      {!order && (
        <>
          <div className="paints" role="radiogroup" aria-label={tr("Colour")}>
            {paints.map((c, i) => <button key={c} role="radio" aria-checked={paint === i} aria-label={tr(paintNames[i])} title={tr(paintNames[i])} style={{ background: c }} onClick={() => choose(i)}>{paint === i && <Check />}</button>)}
          </div>
          <div className="legend" lang="fr" dir="ltr">
            {d.parts.map(([name], i) => <button key={name} className="plain" onClick={() => set(i)}><i style={{ background: paints[mine[i]] || "transparent" }} />{name}</button>)}
          </div>
          <small className="block">{tr("Choose a colour, then tap a part or its name. Simplified drawing, not to scale.")}</small>
        </>
      )}
    </Modal>
  );
}
export default function Ways({ p, update, today, s, l, sheet, sheets, message, lab }) {
  const [m, open] = useState(null);
  const voice = useVoice(message);
  const drawing = diagramFor(l.id), close = () => open(null);
  const list = [
    [voice.on ? Square : Headphones, voice.on ? tr("Stop") : tr("Listen"), () => voice.say([l.name + ".", ...sheet.points, "Astuce. " + sheet.trick, "Attention. " + sheet.trap])],
    [HelpCircle, tr("Quick quiz"), () => open("quiz")],
    [Puzzle, tr("Match the pairs"), () => open("match")],
    [Mic, tr("Explain it"), () => open("explain")],
    ...(labFor(l.id) ? [[FlaskConical, tr("Try it in the lab"), () => lab(labFor(l.id))]] : []),
    ...(drawing ? [[Palette, tr("Colour the diagram"), () => open("colour")]] : []),
    [Printer, tr("Print or save as PDF"), () => {
      document.querySelectorAll(".sheet details").forEach((d) => (d.open = true));
      window.print();
    }],
  ];
  return (
    <section className="noPrint">
      <h2>{tr("Ways to learn it")}</h2>
      <div className="ways">
        {list.map(([I, name, go]) => <button key={name} className="white" onClick={go}><I /><span>{name}</span></button>)}
      </div>
      {m === "quiz" && <Quiz title={tr("Quick quiz")} make={() => quiz(sheets, s, l.id).map((c) => ({ ...c, sub: s.id }))} {...{ update, today, close }} />}
      {m === "match" && <Match {...{ sheets, s, l, close }} />}
      {m === "explain" && <Explain {...{ sheet, l, close, message }} />}
      {m === "colour" && <Colour {...{ id: drawing, p, update, close }} />}
    </section>
  );
}
