"use client";
import React, { lazy, Suspense, useState as state, useEffect, useRef } from "react";
import {
  Shuffle,
  FlaskConical,
  Layers,
  ChartNoAxesColumn,
  Search as SearchIcon,
  NotebookPen,
  Sun,
  UserRound,
  BookMarked,
  Users,
  Calculator,
  MessageCircle,
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  GraduationCap,
  FolderOpen,
  Settings,
  PenLine,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock3,
  Check,
  X,
  Pencil,
  ExternalLink,
  CalendarClock,
  CloudCheck,
  RefreshCw,
} from "lucide-react";
import {
  uid,
  iso,
  date,
  add,
  dow,
  minutes,
  time,
  dur,
  pct,
  total,
  seed,
  list,
  conflict,
  suggest,
  dayBudget,
  week,
  spaced,
} from "./engine.mjs";
import syllabus from "./syllabus.json";
import sources from "./sources.json";
import exams from "./exams.json";
import { searchKey } from "./catalog.mjs";
import Library from "./library";
import Lessons, { HomeQuestion, loadSheets, TestQuiz } from "./lessons";
import Mistakes, { MistakeForm } from "./mistakes";
import { CatchUp, Changed, Path, Prep, Setup, WelcomeBack } from "./guide";
import { backlog, deck, newDecks, reminders, unprepared } from "./guide.mjs";
import { askPermission, fresh, notify as alertStudent, unlockSound } from "./alerts";
import { MAX_CARDS } from "./cards.mjs";
import Tutor from "./tutor";
import Papers from "./papers";
import { ForYou } from "./exercises";
import Revise, { MiniTimer, useTimer } from "./revise";
import Progress, { Altitude, Recap } from "./progress";
// The lab is a separate download: many visits never open it.
const Lab = lazy(() => import("./lab").catch(() => ({ default: () => <p role="alert">{tr("The lab could not load. Check your connection, then reload the page.")}</p> })));
import Search from "./search";
import { backup, merge, readBackup } from "./store.mjs";
import { partsOf, upgrade } from "./chapters.mjs";
import { PLAN_BYTES, planSize } from "./plan.mjs";
import Clashes from "./clashes";
import { ics, csv } from "./stats.mjs";
import { start as startFocus } from "./focus.mjs";
import { download, dropCopy, dropOthers, otherCopies, readCopy, wantsCopy, writeCopy } from "./offline";
import { Brief, Countdown, Energy, Weaknesses, Grades, Pace } from "./insights";
import { Signout, Friends } from "./account";
import { api, bind } from "./client";
import { locale, tr } from "./i18n.mjs";
import {
  Bar,
  Btn,
  Languages,
  Modal,
  Tag,
  fmt,
  form,
  stages,
} from "./ui";
const nav = [
  ["Overview", LayoutDashboard],
  ["Timetable", CalendarDays],
  ["Programme", BookOpen],
  ["Exams", GraduationCap],
  ["Library", FolderOpen],
  ["Grades", Calculator],
  ["AI coach", MessageCircle],
  ["Friends", Users],
  ["Revise", Layers],
  ["Progress", ChartNoAxesColumn],
  ["Lessons", BookMarked],
  ["Mistakes", NotebookPen],
  ["Lab", FlaskConical],
];
// Screen numbers are fixed. Five areas, each opening on its first screen.
const areas = [
  ["Today", Sun, [0]],
  ["Plan", CalendarDays, [1, 2]],
  ["Learn", BookOpen, [10, 8, 12, 6, 4]],
  ["Exams", GraduationCap, [3, 11, 5]],
  ["Me", UserRound, [9, 7]],
];
const blocks = [
  ["glance", "Countdown and reminders"],
  ["pace", "Where you stand"],
  ["schedule", "Schedule"],
  ["deadlines", "Coming up"],
  ["history", "Study log"],
  ["progress", "Year progress"],
  ["weak", "Focus areas"],
];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const kinds = [
  "Study",
  "Extra class",
  "Exam",
  "Deadline",
  "Commitment",
  "School",
];
const num = (s) => date(s).getDate();
const blank = () => ({
  sub: "math",
  date: iso(new Date()),
  kind: "Study",
  start: "17:00",
  end: "17:30",
});
function Month({ p, day, today, select, sub }) {
  const first = day.slice(0, 8) + "01", from = add(first, -dow(first));
  const next = (n) => iso(new Date(+day.slice(0, 4), +day.slice(5, 7) - 1 + n, 1, 12));
  return (
    <>
      <div className="row between">
        <Btn title={tr("Previous month")} onClick={() => select(next(-1))}><ChevronLeft /></Btn>
        <b>{date(day).toLocaleDateString(locale(), { month: "long", year: "numeric" })}</b>
        <Btn title={tr("Next month")} onClick={() => select(next(1))}><ChevronRight /></Btn>
      </div>
      <div className="month">
        {days.map((d) => <small key={d}>{tr(d)}</small>)}
        {Array.from({ length: 42 }, (_, i) => add(from, i)).map((d) => {
          const all = list(p, d).filter((e) => e.kind !== "School"), exam = all.find((e) => ["Exam", "Deadline"].includes(e.kind));
          return (
            <button
              key={d}
              className={"plain" + (d.slice(0, 7) !== day.slice(0, 7) ? " out" : "") + (d === today ? " now" : "") + (exam ? " exam" : "")}
              aria-pressed={d === day}
              aria-label={fmt(d) + (all.length ? " · " + all.map((e) => e.title || tr(sub(e.sub)?.name || e.kind)).join(", ") : "")}
              onClick={() => select(d)}
            >
              <b>{num(d)}</b>
              <span>{all.slice(0, 4).map((e) => <i key={e.id} className={"c" + (sub(e.sub)?.color ?? "x") + (e.done ? " doneDot" : "")} />)}</span>
            </button>
          );
        })}
      </div>
      <small className="block">{tr("Dots are study sessions in the subject’s colour. A frame marks an exam or deadline.")}</small>
    </>
  );
}
const setItem = (a, v) =>
  a.some((x) => x.id === v.id)
    ? a.map((x) => (x.id === v.id ? v : x))
    : [...a, v];

const endpoint = "/api/store";
// Saving is described by a code. Only these sentences are translated.
const saying = (code) => ({
  saving: tr("Saving…"),
  offline: tr("Offline. Changes stay on this device until you reconnect."),
  network: tr("Changes unsaved. Check your connection and retry."),
  server: tr("Changes unsaved. The server could not take them right now. Retry in a moment."),
  size: tr("Changes unsaved. Your plan is larger than the server can store. Download a backup, then delete old flashcards, logs or mistakes."),
  refused: tr("Changes unsaved. The server refused the last change. Download a backup, then undo it or reload."),
  conflict: tr("Changes unsaved. Another device keeps saving at the same time. Retry in a moment."),
  load: tr("Load failed"),
})[code] || "";
// What a refused backup got wrong.
const wrong = (part) => ({
  file: tr("This is not a Study Alto backup."),
  version: tr("This backup was made by a newer version of Study Alto."),
  size: tr("With your uploaded files, this backup is larger than the server can store."),
})[part] || tr("Part of this backup is damaged: {0}.", { subjects: tr("Lessons"), events: tr("Timetable"), logs: tr("Study log"), files: tr("Library"), cards: tr("Flashcards"), mistakes: tr("Mistakes"), settings: tr("Settings"), reminders: tr("Reminders") }[part] || part);
// Plans saved by an older version, on any device, get the current chapters.
const renew = (plan) => upgrade(plan, syllabus);
export default function Planner({ username, account = "", offline }) {
  const [p, set] = state(null),
    [status, saveStatus] = state(""),
    [tab, navTo] = state(0),
    [today, setToday] = state(""),
    [day, select] = state(""),
    [m, modal] = state(null),
    [subject, choose] = state("math"),
    [filter, filterBy] = state("All"),
    [search, find] = state(""),
    [year, yr] = state(""),
    [examSession, setExamSession] = state(""),
    [examSub, es] = state(""),
    [topic, et] = state(""),
    [notice, notify] = state("");
  const [, refresh] = state(0);
  const [focus, setFocus] = state({});
  const [sheet, openAt] = state({});
  const [tool, openTool] = state("");
  const [launch, setLaunch] = state(null);
  const [month, byMonth] = state(false);
  const rev = useRef(0),
    pending = useRef(null),
    saving = useRef(false),
    timer = useRef(),
    current = useRef(null),
    base = useRef(null), // the plan as the server last had it
    keep = useRef(false), // the student's choice, whatever happened to the last write
    sent = useRef([]), // plans sent without an answer: the server may have them
    left = useRef(false);
  const [copy, setCopy] = state("off"); // off, ok or failed: the copy on this device
  const focusTimer = useTimer(username);
  function store() {
    if (!keep.current) return setCopy("off");
    const ok = writeCopy(account, {
      username,
      revision: rev.current,
      base: pending.current ? base.current : null,
      data: current.current,
      dirty: !!pending.current,
    });
    setCopy(ok ? "ok" : "failed");
  }
  function removeCopy() {
    keep.current = false;
    setCopy("off");
    if (dropCopy(account, username)) message(tr("Offline copy removed from this device"));
    else alert(tr("This browser could not remove the copy. Clear this site’s data in the browser settings."));
  }
  const saveBackup = () => download("study-alto-backup-" + today + ".json", backup(current.current), "application/json");
  // Joins this device's plan with the server's. Double edits wait in the plan for a choice.
  function join(old, mine, theirs) {
    const found = [], plan = merge(old, mine, theirs, found);
    if (!found.length) return plan;
    return { ...plan, clashes: [...(plan.clashes || []), ...found.map((c) => ({ id: c.at.join("/") + ":" + rev.current, ...c }))] };
  }
  // Forgets the plan on this device, for signing out.
  function leave() {
    left.current = true;
    pending.current = null;
    keep.current = false;
    dropCopy(account, username);
  }
  async function settle() {
    if (pending.current || saving.current)
      await Promise.race([flush(), new Promise((done) => setTimeout(done, 6000))]);
    return !pending.current;
  }
  useEffect(() => {
    const root = document.documentElement.dataset;
    const dark = matchMedia("(prefers-color-scheme: dark)");
    const bar = document.querySelector('meta[name="theme-color"]');
    const paint = () => {
      root.theme = p?.theme === "auto" ? (dark.matches ? "night" : "paper") : p?.theme || "paper";
      bar?.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--paper").trim());
    };
    paint();
    dark.addEventListener("change", paint);
    root.colours = p?.plain ? "off" : "on";
    return () => {
      dark.removeEventListener("change", paint);
      delete root.theme;
      delete root.colours;
      bar?.setAttribute("content", "#ffffff");
    };
  }, [p?.theme, p?.plain]);
  // Lesson cards arrive by themselves after the student has studied a lesson.
  useEffect(() => {
    if (!p || !today) return;
    const some = p.logs.some((l) => l.lesson && !p.decks?.[l.lesson]);
    if (!some || p.manualCards) return;
    loadSheets().then((sheets) => {
      const now = current.current, ids = newDecks(now, today, sheets);
      const mine = now.cards || [];
      const list = ids
        .flatMap((id) => deck(sheets[id], now.subjects.find((s) => s.lessons.some((l) => l.id === id))?.id, id))
        .filter((c) => c.sub && !mine.some((x) => x.id === c.id))
        .map((c) => ({ ...c, due: add(today, 1) })); // first test tomorrow, so today can still be finished
      if (!ids.length || mine.length + list.length > MAX_CARDS) return;
      update({ cards: [...mine, ...list], decks: { ...now.decks, ...Object.fromEntries(ids.map((id) => [id, today])) } });
      if (list.length) message(tr("Flashcards added for the lessons you studied"), { cards: mine });
    }, () => {});
  }, [p?.logs, today, p?.manualCards]);
  // Checked every 30 seconds with the clock.
  useEffect(() => {
    if (!p?.reminders?.on || !today) return;
    for (const r of reminders(p, today, new Date().toTimeString().slice(0, 5))) {
      if (!fresh(r.key)) continue;
      const name = r.e && (r.e.title || tr(p.subjects.find((s) => s.id === r.e.sub)?.name));
      const text = r.type === "cards" ? tr("{0} flashcards to review", r.n) : r.type === "exam" ? tr("{0} in {1} d", name, r.days) : tr("{0} starts at {1}", name, r.e.start);
      alertStudent(text, r.key).then((shown) => shown || message(text));
    }
  });
  // The group sees the timer only if the student turned the study room on.
  const running = focusTimer.t?.since != null && focusTimer.t.phase === "focus" && !focusTimer.t.rang;
  useEffect(() => {
    if (!p?.room || offline) return;
    const t = focusTimer.t;
    const minutes = running ? Math.min(180, Math.max(1, Math.ceil((t.focus * 60000 - t.spent - (Date.now() - t.since)) / 60000))) : 0;
    api(endpoint + "?action=friends", { method: "POST", body: JSON.stringify({ mode: "focus", minutes }) }).catch(() => {});
  }, [running, focusTimer.t?.round, p?.room]);
  useEffect(() => {
    let live = true;
    const d = iso(new Date());
    setToday(d);
    select(d);
    api(endpoint, { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((r) => {
        if (!live) return;
        const mine = readCopy(account, username);
        rev.current = r.revision;
        base.current = r.data ? renew(JSON.parse(r.data)) : null;
        current.current = base.current || seed(syllabus);
        keep.current = wantsCopy(account, username);
        // Edits made offline are merged into whatever the server has now.
        if (mine?.dirty) {
          current.current = base.current ? join(renew(mine.base), renew(mine.data), base.current) : renew(mine.data);
          pending.current = current.current;
        }
        set(current.current);
        store();
        if (pending.current) flush();
      })
      .catch(() => {
        const copy = readCopy(account, username);
        if (!live) return;
        if (!offline || !copy) return saveStatus("load");
        keep.current = true;
        rev.current = copy.revision;
        current.current = renew(copy.data);
        base.current = copy.dirty ? renew(copy.base) : current.current;
        if (copy.dirty) pending.current = current.current;
        set(current.current);
        setCopy("ok");
        saveStatus("offline");
      });
    const idle = () =>
      live &&
      current.current &&
      !pending.current &&
      !saving.current &&
      !document.hidden &&
      !document.querySelector(
        "dialog[open],input:focus,textarea:focus,select:focus",
      );
    async function sync() {
      if (!live || document.hidden || !current.current) return;
      try {
        const r = await api(endpoint + "?since=" + rev.current, { stay: !!pending.current });
        if (r.status === 204) return;
        if (r.status === 401 && pending.current) return saveStatus("expired");
        if (!r.ok) throw Error();
        const obj = await r.json();
        if (idle() && obj.revision > rev.current) {
          rev.current = obj.revision;
          base.current = current.current = renew(JSON.parse(obj.data));
          set(current.current);
          store();
          message(tr("Synced from another device"));
        }
      } catch {}
    }
    const syncTimer = setInterval(sync, 15000);
    window.addEventListener("focus", sync);
    const tick = setInterval(() => {
      let n = iso(new Date());
      setToday((t) => {
        if (t !== n) select(n);
        return n;
      });
      refresh(Date.now());
    }, 30000);
    function warn(e) {
      if (!left.current && (saving.current || pending.current)) {
        e.preventDefault();
        e.returnValue = true;
      }
    }
    window.addEventListener("beforeunload", warn);
    const retry = async () => {
      if (!current.current) return;
      if (offline) {
        // This tab started without a session, so prove who is signed in first.
        try {
          const r = await fetch(endpoint + "?action=session", { cache: "no-store" });
          if (!r.ok) return;
          const s = await r.json();
          if (s.username !== username || (account && s.copy !== account)) return location.replace("/");
          bind(s.binding);
        } catch {
          return;
        }
      }
      if (pending.current) flush();
      else {
        saveStatus("");
        sync();
      }
    };
    window.addEventListener("online", retry);
    const shortcut = (e) => {
      if (document.querySelector("dialog[open]") || !current.current) return;
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        modal({ type: "search" });
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("keydown", shortcut);
      live = false;
      clearInterval(tick);
      clearInterval(syncTimer);
      window.removeEventListener("focus", sync);
      window.removeEventListener("beforeunload", warn);
      window.removeEventListener("online", retry);
    };
  }, []);
  function flush() {
    saving.current ||= save().finally(() => { saving.current = null; });
    return saving.current;
  }
  async function save() {
    saveStatus("saving");
    let tries = 0;
    while (pending.current && !left.current) {
      const data = pending.current;
      try {
        const r = await api(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data, revision: rev.current }),
          stay: true,
        });
        if (r.status === 409 && tries++ < 4) {
          const latest = await api(endpoint, { stay: true });
          const obj = latest.ok ? await latest.json() : null;
          if (obj?.data) {
            const theirs = renew(JSON.parse(obj.data));
            // Our own earlier save may have arrived although its answer was lost.
            const own = sent.current.some((x) => JSON.stringify(x) === obj.data);
            sent.current = [];
            rev.current = obj.revision;
            if (!own) {
              pending.current = current.current = join(base.current, current.current, theirs);
              set(current.current);
              message(tr("Merged with changes from another device"));
            }
            base.current = theirs;
            continue;
          }
          return saveStatus(latest.status === 401 ? "expired" : "server");
        }
        if (!r.ok) return saveStatus({ 400: "refused", 401: "expired", 409: "conflict", 413: "size" }[r.status] || "server");
      } catch {
        // No answer: the network is down, or the answer was lost.
        sent.current = [...sent.current.slice(-4), data];
        return saveStatus("network");
      }
      if (left.current) return;
      sent.current = [];
      rev.current++;
      base.current = data;
      if (pending.current === data) pending.current = null;
      store();
    }
    saveStatus("");
  }
  function update(diff) {
    const next = {
      ...current.current,
      ...(typeof diff === "function" ? diff(current.current) : diff),
    };
    pending.current = next;
    current.current = next;
    set(next);
    store();
    flush();
  }
  // Pass the previous values of what changed to offer Undo.
  function message(t, before) {
    const after = current.current;
    notify({
      text: t,
      undo:
        before &&
        (() => {
          update((plan) => merge(after, { ...after, ...before }, plan));
          message(tr("Undone"));
        }),
    });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => notify(""), before ? 8000 : 3200);
  }
  // The session ended with work unsent. The plan is hidden: this may be someone else now.
  if (status === "expired")
    return (
      <main className="loading">
        <img src="/favicon.svg" width="50" alt="" />
        <h2>{tr("Your session has ended")}</h2>
        <p>{copy === "ok" ? tr("Your last changes are in the copy on this device. Sign in again to send them.") : tr("Your last changes were not saved online. Download them before you sign in again.")}</p>
        {copy !== "ok" && <button onClick={saveBackup}>{tr("Download backup")}</button>}
        <button className="white" onClick={() => { if (copy !== "ok" && !confirm(tr("Continue without your last changes?"))) return; left.current = true; location.replace("/"); }}>{tr("Sign in")}</button>
      </main>
    );
  if (!p)
    return (
      <main className="loading">
        <img src="/favicon.svg" width="50" alt="" />
        <h2>{tr("Study Alto")}</h2>
        {status ? (
          <>
            <p>{tr("Couldn’t load your planner. Check your connection.")}</p>
            <button onClick={() => location.reload()}>{tr("Retry")}</button>
          </>
        ) : (
          <p>{tr("Opening your planner…")}</p>
        )}
      </main>
    );
  const subs = p.subjects,
    sub = (id) => subs.find((s) => s.id === id),
    majors = subs.filter((s) => s.major),
    lessons = subs.flatMap((s) => s.lessons),
    tomorrow = add(today, 1),
    school = list(p, day),
    selected = sub(subject) || subs[0];
  const dates = Array.from({ length: 7 }, (_, i) => add(day, i - dow(day)));
  const due = p.events
    .filter((e) => ["Exam", "Deadline"].includes(e.kind))
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  const nowTime = new Date().toTimeString().slice(0, 5);
  const nextTask =
    list(p, today).find((e) => e.kind === "Study" && !e.done && e.end > nowTime) || suggest(p, today)[0];
  const test = unprepared(p, today);
  const late = tab === 0 && p.logs.length ? backlog(p, today, exams).length : 0;
  const upcoming = due.filter((e) => !e.done && e.date >= today);
  const close = () => modal(null);
  function go(i, how = null) {
    if (i !== 6) setFocus({});
    if (i === 10 && !how) openAt({});
    if (i === 12) openTool(how?.tool || "");
    setLaunch(how);
    navTo(i);
    window.scrollTo({ top: 0 });
    close();
  }
  function tutor(id, lesson = "", context = "", session = null) {
    setFocus({ id, lesson, context, session });
    go(6);
  }
  const openSheet = (id, lesson) => {
    openAt({ sub: id, lesson });
    go(10, {});
  };
  function begin(id, lesson = "", length = 25) {
    if (focusTimer.t && !confirm(tr("A timer is already running. Replace it without logging it?"))) return go(8, { type: "focus" });
    unlockSound();
    focusTimer.save(startFocus({ sub: id, lesson, focus: Math.max(5, Math.min(180, length)), rest: 5, rounds: 1 }, Date.now()));
    go(8, { type: "focus" });
  }
  function step(id) {
    if (id === "cards") return go(8, { type: "cards" });
    if (id === "close") return modal({ type: "log", date: today, log: p.logs.filter((l) => l.date === today).at(-1) });
    if (focusTimer.t) return go(8, { type: "focus" });
    if (!nextTask) return go(10);
    begin(nextTask.sub, nextTask.lesson, nextTask.end ? Math.min(50, minutes(nextTask.end) - minutes(nextTask.start)) : 25);
  }
  function openLesson(s, l) {
    openSubject(s.id);
    find(l.name);
  }
  function openSubject(id) {
    choose(id);
    filterBy("All");
    find("");
    go(2);
  }
  function saveSub(s) {
    update({ subjects: setItem(subs, s) });
  }
  function saveLesson(s, l) {
    saveSub({ ...s, lessons: setItem(s.lessons, l) });
  }
  function edit(e, occurrence = day) {
    modal({ type: "event", e, occurrence });
  }
  function create(d = day, kind = "Study") {
    const slot = suggest(p, d)[0];
    edit({
      ...blank(),
      sub: majors[0]?.id || subs[0].id,
      date: d,
      kind,
      start: slot?.start || "19:30",
      end: slot?.end || "20:00",
    });
  }
  function saveEvent(e) {
    update({ events: setItem(p.events, { ...e, id: e.id || uid() }) });
    close();
    message(tr("Timetable updated"));
  }
  const subOpts = subs.map((s) => (
    <option key={s.id} value={s.id}>
      {tr(s.name)}
    </option>
  ));
  const logDate = m?.date || today;
  const focusDay = day < today ? today : day;
  let picks = suggest(p, focusDay);
  if (!picks.length && focusDay === today) {
    picks = suggest(p, tomorrow);
  }
  function period(d) {
    return d === today ? tr("Today") : d === tomorrow ? tr("Tomorrow") : fmt(d);
  }
  const weekNav = (
    <div className="row tighter weeknav">
      <Btn title={tr("Previous week")} onClick={() => select(add(day, -7))}>
        <ChevronLeft />
      </Btn>
      <button
        className="plain"
        title={tr("Back to today")}
        onClick={() => select(today)}
      >
        {new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short" }).formatRange(date(dates[0]), date(dates[6]))}
      </button>
      <Btn title={tr("Next week")} onClick={() => select(add(day, 7))}>
        <ChevronRight />
      </Btn>
    </div>
  );
  const strip = (
    <div className="strip">
      {dates.map((d, i) => (
        <button
          className={day === d ? "active" : d === today ? "now" : ""}
          key={d}
          onClick={() => select(d)}
          aria-pressed={day === d}
        >
          <span>{tr(days[i])}</span>
          <b>{num(d)}</b>
        </button>
      ))}
    </div>
  );
  function agenda(e, d) {
    const s = sub(e.sub);
    return (
      <div key={e.id} className={"event " + (e.done ? "done" : "")}>
        <div className="row top">
          <div className="times">
            <b>{e.start}</b>
            <small>{e.end}</small>
          </div>
          <div className="grow">
            <div className="row tighter">
              <h3>{e.title || tr(s?.name || tr("School classes"))}</h3>
              {e.kind !== "School" && <span className="pill">{tr(e.kind)}</span>}
            </div>
            {e.title && s && <small>{tr(s.name)}</small>}
            {e.parts && (
              <>
                <div className="parts">
                  {e.parts.map((part, i) => (
                    <button
                      key={i}
                      onClick={() => openSubject(part.sub)}
                      className={"part c" + sub(part.sub)?.color}
                    >
                      <Tag s={sub(part.sub)} />
                      <span>{tr(sub(part.sub)?.name)}</span>
                      <b>{dur(part.h * 60)}</b>
                    </button>
                  ))}
                </div>
                {e.breaks && (
                  <small className="row">
                    <Clock3 size={15} />
                    {tr("Breaks at {0}", e.breaks)}
                  </small>
                )}
              </>
            )}
            {e.tentative && (
              <div className="tip">
                {tr("Two hours starting at {0} or {1}. The full window is reserved.", e.start, time(minutes(e.end) - 120))}
                <button className="link" onClick={() => edit(e)}>
                  {tr("Confirm time")}
                </button>
              </div>
            )}
            {e.reason && <small className="block">{e.reason}</small>}
            {["Study", "Exam", "Deadline"].includes(e.kind) && (
              <button
                className="link"
                onClick={() =>
                  e.kind === "Study" && !e.done
                    ? d > today
                      ? message(tr("Log this session on its study date"))
                      : modal({ type: "log", date: d, e })
                    : saveEvent({ ...e, done: !e.done })
                }
              >
                <Check />
                {e.done
                  ? tr("Reopen")
                  : e.kind === "Study"
                    ? tr("Log study")
                    : tr("Mark done")}
              </button>
            )}
          </div>
          <Btn title={tr("Edit event")} onClick={() => edit(e, d)}>
            <Pencil />
          </Btn>
        </div>
      </div>
    );
  }
  function recommendations(arr, scheduled = false) {
    return arr.map((r, i) => (
      <div key={i} className="rec">
        <div className="row">
          <Tag s={sub(r.sub)} />
          <div className="grow">
            <b>{tr(sub(r.sub)?.name)}</b>
            <small className="block">
              {period(r.date)} · {r.start} – {r.end}
            </small>
          </div>
          <Btn title={tr("Change suggestion")} onClick={() => edit(r)}>
            <Pencil />
          </Btn>
        </div>
        <strong>{r.title}</strong>
        <p>{r.reason}</p>
        <div className="row">
          <button className="soft" onClick={() => saveEvent(r)}>
            <Plus />{" "}{tr("Add to plan")}
          </button>
          <button
            className="plain"
            onClick={() => {
              update({ skips: [...p.skips, r.date + r.sub] });
              if (scheduled) modal({ ...m, type: "week", date: logDate });
            }}
          >
            {tr("Skip")}
          </button>
        </div>
      </div>
    ));
  }
  const budgetDate = picks[0]?.date || focusDay;
  const capacity = dayBudget(p, budgetDate);
  const priority = (
    <section>
      <div className="row between">
        <h2>{tr("Study priorities")}</h2>
        <Btn
          title={tr("Study preferences")}
          onClick={() => modal({ type: "settings" })}
        >
          <Settings />
        </Btn>
      </div>
      <div className="budgetLine">
        <strong>
          {tr("{0} · {1} min left in budget", period(budgetDate), capacity.remaining)}
        </strong>
        <small>
          {tr("{0} min planned or logged · {1} min limit", capacity.used, capacity.cap)}
          {capacity.cap < p.limit
            ? capacity.low
              ? tr(" for low energy")
              : tr(" after commitments")
            : ""}
        </small>
        <button className="link" onClick={() => modal({ type: "settings" })}>
          {tr("Adjust daily limit")}
        </button>
      </div>
      {picks.length ? (
        recommendations(picks)
      ) : (
        <p>
          {tr("No more sessions fit within your study hours and workload. Keep the rest of the day free or review your preferences.")}
        </p>
      )}
      {!!p.skips.length && (
        <button className="link" onClick={() => update({ skips: [] })}>
          <RefreshCw />
          {tr("Restore skipped ideas")}
        </button>
      )}
    </section>
  );
  const progress = (
    <section>
      <div className="row between">
        <h2>{tr("Year progress")}</h2>
        <button className="link" onClick={() => go(2)}>
          {tr("View all")}
        </button>
      </div>
      <div className="overall">
        <div className="ring" style={{ "--n": total(lessons) * 3.6 + "deg" }}>
          <b>{total(lessons)}%</b>
        </div>
        <div>
          <b>{tr("All subjects")}</b>
          <small className="block">
            {tr("{0} of {1} lessons finished", lessons.filter((l) => l.stage === 2).length, lessons.length)}
          </small>
        </div>
      </div>
      {majors.map((s) => (
        <button
          key={s.id}
          onClick={() => openSubject(s.id)}
          className={"progress row c" + s.color}
        >
          <Tag s={s} />
          <div className="grow">
            <div className="row between">
              <b>{tr(s.name)}</b>
              <span>{total(s.lessons)}%</span>
            </div>
            <Bar n={total(s.lessons)} />
          </div>
        </button>
      ))}
    </section>
  );
  const plannable = (e) => e.kind === "Exam" && !e.done && e.date > today && !!sub(e.sub)?.lessons.length;
  const deadlines = (items, all = false) => (
    <section>
      <div className="row between">
        <h2>{all ? tr("Exams & deadlines") : tr("Coming up")}</h2>
        <Btn
          title={tr("Add exam or deadline")}
          onClick={() => create(tomorrow, "Exam")}
        >
          <Plus />
        </Btn>
      </div>
      {!items.length && (
        <p>
          {tr("No upcoming exams or deadlines. Add one to prioritise your revision.")}
        </p>
      )}
      {items.map((e) => (
        <React.Fragment key={e.id}>
        <button className="item" onClick={() => edit(e)}>
          <CalendarClock />
          <div className="grow">
            <b>{e.title || tr(sub(e.sub)?.name)}</b>
            <small className="block">
              {tr(sub(e.sub)?.name)} · {tr(e.kind)} · {fmt(e.date)} {e.start}
            </small>
          </div>
          {e.done ? <Check /> : <ChevronRight />}
        </button>
        {plannable(e) && <button className="link" onClick={() => modal({ type: "prep", e })}>{tr("Plan the revision")}</button>}
        </React.Fragment>
      ))}
      <button className="link" onClick={() => create(tomorrow, "Deadline")}>
        <Plus />
        {tr("Add deadline")}
      </button>
    </section>
  );
  const history = (
    <section>
      <div className="row between">
        <h2>{tr("Study log")}</h2>
        <Btn title={tr("Log study")} onClick={() => modal({ type: "log" })}>
          <Plus />
        </Btn>
      </div>
      {!p.logs.length && (
        <p>{tr("Record what you studied to fine-tune your next study plan.")}</p>
      )}
      {[...p.logs]
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((l) => (
          <button
            className="item"
            key={l.id}
            onClick={() => modal({ type: "log", date: l.date, log: l })}
          >
            <Tag s={sub(l.sub)} />
            <div className="grow">
              <b>
                {tr(sub(l.sub)?.name)} · {dur(l.duration)}
              </b>
              <small className="block">
                {fmt(l.date)} · {l.note}
              </small>
            </div>
            <Pencil />
          </button>
        ))}
    </section>
  );
  const addEvent = (
    <button className="soft" onClick={() => create()}>
      <Plus />
      {tr("Add event")}
    </button>
  );
  const schedule = (
    <section className="schedule">
      <div className="row between">
        <h2>{tr("Schedule")}</h2>
        {weekNav}
      </div>
      {strip}
      <div className="row between daylabel">
        <b>
          {period(day)}
          {(day === today || day === tomorrow) && " · " + fmt(day)}
        </b>
        {addEvent}
      </div>
      {!school.length && (
        <p>{tr("Nothing booked. Add a commitment or choose a suggested session.")}</p>
      )}
      {school.map((e) => agenda(e, day))}
      {day !== today && (
        <button className="link" onClick={() => select(today)}>
          {tr("Back to today")}
        </button>
      )}
    </section>
  );
  const planBtn = (
    <button
      className="white"
      onClick={() => modal({ type: "week", date: focusDay })}
    >
      <CalendarDays />
      {tr("Plan my week")}
    </button>
  );
  const title = (t, desc, child) => (
    <div className="title row between">
      <div>
        <h1>{t}</h1>
        <p>{desc}</p>
      </div>
      {child}
    </div>
  );
  const tentative = p.events.find((e) => e.tentative && e.date >= today);
  const planDate = m?.date || today;
  const target = m?.target;
  const plan =
    m?.type === "week"
      ? target
        ? spaced(p, planDate, target)
        : week(p, planDate)
      : [];
  const plannedMinutes = plan.reduce(
    (sum, r) => sum + minutes(r.end) - minutes(r.start),
    0,
  );
  const query = searchKey(search);
  const filtered = selected.lessons.filter(
    (l) =>
      (filter === "All" ||
        filter === stages[l.stage] ||
        (filter === "Exercises left" && !l.ex)) &&
      [l.name, ...partsOf(l.id).map((x) => x[1])].some((x) => searchKey(x).includes(query)),
  );
  const shows = (k) => !p.hidden?.includes(k);
  // Offer the next free slot for a missed session; nothing moves until it is saved.
  function retime(e) {
    for (let i = 0; i < 7; i++) {
      const slot = suggest(p, add(today, i), new Date(), { sub: e.sub })[0];
      if (slot) return edit({ ...e, date: slot.date, start: slot.start, end: slot.end });
    }
    edit({ ...e, date: today });
  }
  const logTimer = (coach, after) => modal({ type: "log", date: today, coach, after });
  function undoable(diff, text) {
    const before = Object.fromEntries(Object.keys(diff).map((k) => [k, current.current[k]]));
    update(diff);
    message(text, before);
  }
  const area = areas.find((a) => a[2].includes(tab));
  const editSubject = (s) => modal({ type: "subject", s });
  const editLesson = (l) => modal({ type: "lesson", l });
  return (
    <>
      <header>
        <div className="wrap head">
          <button className="brand" onClick={() => go(0)}>
            <img src="/favicon.svg" alt="" />
            {tr("Study Alto")}
          </button>
          <nav>
            {areas.map(([n, I, tabs]) => (
              <button key={n} aria-current={tabs.includes(tab) ? "page" : undefined} onClick={() => go(tabs[0])}>
                <I />
                {tr(n)}
              </button>
            ))}
          </nav>
          <div className="row tight">
            <MiniTimer timer={focusTimer} open={() => go(8, { type: "focus" })} />
            <Btn title={tr("Search")} onClick={() => modal({ type: "search" })}>
              <SearchIcon />
            </Btn>
            <Btn title={tr("Settings")} onClick={() => modal({ type: "settings" })}>
              <Settings />
            </Btn>
          </div>
        </div>
      </header>
      <main className="wrap">
        {area[2].length > 1 && (
          <div className="subnav" role="navigation" aria-label={tr(area[0])}>
            {area[2].map((i) => {
              const [n, I] = nav[i];
              return <button key={n} aria-current={tab === i ? "page" : undefined} onClick={() => go(i)}><I />{tr(n)}</button>;
            })}
          </div>
        )}
        {status && status !== "saving" && (
          <div className="tip" role="status">
            {saying(status)}{" "}
            {!["size", "refused"].includes(status) && <button onClick={flush}>{tr("Retry")}</button>}
            {status !== "offline" && <button className="white" onClick={saveBackup}>{tr("Download backup")}</button>}
            {status === "refused" && <button className="white" onClick={() => { if (!confirm(tr("Reload and lose the changes that were not saved?"))) return; pending.current = null; current.current = base.current; if (current.current) store(); left.current = true; location.reload(); }}>{tr("Reload")}</button>}
          </div>
        )}
        {copy === "failed" && (
          <div className="tip" role="status">
            {status ? tr("The copy on this device is out of date too: the browser has no room. Keep this page open, or download a backup.") : tr("Saved online, but not in the copy on this device: the browser has no room.")}{" "}
            <button onClick={store}>{tr("Retry")}</button>
            <button className="white" onClick={saveBackup}>{tr("Download backup")}</button>
            <button className="white" onClick={removeCopy}>{tr("Turn off the offline copy")}</button>
          </div>
        )}
        {p.clashes?.length > 0 && (
          <div className="tip" role="status">
            {tr("Two devices changed the same thing in different ways. Both versions are kept until you choose.")}{" "}
            <button onClick={() => modal({ type: "clashes" })}>{tr("Choose")}</button>
          </div>
        )}
        {tab === 0 && !p.events.length && p.setup && (
          <div className="tip">
            {tr("Add your classes and regular commitments first so suggestions fit your week.")}
            <button className="link" onClick={() => create(today, "School")}>
              {tr("Add classes")}
            </button>
          </div>
        )}
        {tab === 0 && (
          <>
            <div className="dailyHead row between">
              <div>
                <div className="eyebrow">{fmt(today, true)}</div>
                <h1>{tr("Daily briefing")}</h1>
              </div>
              <div className="actions">
                <Energy {...{ p, update, today }} />
              </div>
            </div>
            <WelcomeBack {...{ p, today, update, message, study: () => begin(nextTask?.sub || majors[0]?.id || subs[0].id, nextTask?.lesson, 15), plan: () => modal({ type: "catch" }) }} />
            <Path {...{ p, today, act: step, task: nextTask && [tr(sub(nextTask.sub)?.name), nextTask.title].filter(Boolean).join(" · ") }}>
              <Altitude p={p} open={() => go(9)} />
            </Path>
            <ForYou {...{ p, today }} open={openSheet} size={1} />
            <HomeQuestion {...{ p, update, today }} more={() => go(8, { type: "mixed" })} />
            <div className="shortcuts" role="group" aria-label={tr("Shortcuts")}>
              {[["Quick quiz", Layers, () => go(8, { type: "mixed" })], ["Lab", FlaskConical, () => go(12)], ["AI coach", MessageCircle, () => go(6)], ["National papers", GraduationCap, () => go(3)]].map(([n, I, act]) => (
                <button key={n} onClick={act}><I />{tr(n)}</button>
              ))}
            </div>
            <div className="row wraprow quickRow">
              {planBtn}
              <button className="white" onClick={() => modal({ type: "log" })}>
                <PenLine />
                {tr("Daily check-in")}
              </button>
              <button className="white" onClick={() => modal({ type: "changed" })}><Shuffle />{tr("My day changed")}</button>
            </div>
            <Brief
              key={
                today +
                (p.energy?.[today] || "Normal") +
                p.events.length +
                p.logs.length
              }
              {...{ p, sub, today, saveEvent, edit, go, tutor, modal, start: begin, openSheet }}
            />
            {dow(today) === 6 && !!p.logs.length && p.recapped !== today && (
              <Recap {...{ p, today, openSheet, openSubject, done: () => update({ recapped: today }) }} />
            )}
            {test && (
              <div className="tip row between wraprow">
                <span dir="auto"><b>{test.title || tr("{0} test", tr(sub(test.sub).name))}</b>{" · "}{fmt(test.date)}</span>
                <button onClick={() => modal({ type: "prep", e: test })}>{tr("Plan the revision")}</button>
              </div>
            )}
            {!test && late > 2 && (
              <div className="tip row between wraprow">
                <span>{tr("{0} earlier lessons are still open.", late)}</span>
                <button className="white" onClick={() => modal({ type: "catch" })}>{tr("Make a catch-up plan")}</button>
              </div>
            )}
            {shows("glance") && <Countdown {...{ p, today, go, retime }} />}
            {shows("schedule") && schedule}
            {tentative && tentative.date !== day && (
              <section className="row between">
                <div>
                  <h3>{tr("Confirm extra class")}</h3>
                  <small>
                    {tr("{0} · {1} or {2}", fmt(tentative.date), tentative.start, time(minutes(tentative.end) - 120))}
                  </small>
                </div>
                <button className="soft" onClick={() => edit(tentative)}>
                  {tr("Confirm time")}
                </button>
              </section>
            )}
            {blocks.slice(3).concat(blocks.slice(1, 2)).some(([k]) => shows(k)) && (
              <details className="more">
                <summary>{tr("More about my studies")}</summary>
                {shows("pace") && <Pace {...{ p, update, today, go, catchUp: () => modal({ type: "catch" }) }} />}
                <div className="grid home">
                  <div className="stack">
                    {shows("deadlines") && deadlines(upcoming)}
                    {shows("history") && history}
                  </div>
                  <div className="stack">
                    {shows("progress") && progress}
                    {shows("weak") && <Weaknesses {...{ p, today, modal, tutor, openLesson }} />}
                  </div>
                </div>
              </details>
            )}
            <button className="link customise" onClick={() => modal({ type: "blocks" })}>
              {tr("Choose what this page shows")}
            </button>
          </>
        )}
        {tab === 1 && (
          <>
            {title(
              tr("Timetable"),
              tr("Select any class or session to change its details."),
              planBtn,
            )}
            <section>
              <div className="row between">
                <div className="row">
                  {weekNav}
                  <button className="plain" onClick={() => select(today)}>
                    {tr("Today")}
                  </button>
                </div>
                {addEvent}
              </div>
              <div className="row wraprow choice" role="group" aria-label={tr("View")}>
                <button className={month ? "white" : ""} aria-pressed={!month} onClick={() => byMonth(false)}>{tr("Week")}</button>
                <button className={month ? "" : "white"} aria-pressed={month} onClick={() => byMonth(true)}>{tr("Month")}</button>
              </div>
              {month ? <Month {...{ p, day, today, select, sub }} /> : (
              <div className="week">
                {dates.map((d, i) => (
                  <div key={d} className={d === day ? "chosen" : ""}>
                    <button className="plain" onClick={() => select(d)}>
                      {tr(days[i])} {num(d)}
                    </button>
                    {list(p, d).map((e) => (
                      <button
                        className={"slot c" + (sub(e.sub)?.color ?? "x")}
                        key={e.id}
                        onClick={() => edit(e, d)}
                      >
                        <b>
                          {e.start} – {e.end}
                        </b>
                        {e.title || tr(sub(e.sub)?.name || "School")}
                        {e.parts ? (
                          e.parts.map((a, j) => (
                            <span key={j}>
                              {tr(sub(a.sub)?.name)} · {tr("{0}h", a.h)}
                            </span>
                          ))
                        ) : (
                          <span>{e.tentative ? tr("Tentative") : tr(e.kind)}</span>
                        )}
                      </button>
                    ))}
                    <Btn
                      title={tr("Add on {0}", fmt(d))}
                      onClick={() => {
                        select(d);
                        create(d);
                      }}
                    >
                      <Plus />
                    </Btn>
                  </div>
                ))}
              </div>
              )}
              {day >= today && (
                <div
                  className="row between wraprow dateEnergy"
                  style={{ marginTop: 18 }}
                >
                  <small>{tr("Study energy for {0}", fmt(day))}</small>
                  <Energy p={p} update={update} today={day} />
                </div>
              )}
            </section>
            <div className="grid spaced">
              <div className="stack">
                {schedule}
                {history}
              </div>
              <div className="stack">
                {priority}
                {deadlines(upcoming)}
              </div>
            </div>
          </>
        )}
        {tab === 2 && (
          <>
            {title(
              tr("Programme"),
              tr("2ème Bac · Sciences Physiques · Morocco · 2026–27"),
              <button onClick={() => editSubject()}>
                <Plus />
                {tr("Add subject")}
              </button>,
            )}
            <div className="split">
              <section className="subjects">
                <h2>{tr("Subjects")}</h2>
                {subs.map((s) => (
                  <button
                    className={"item " + (s === selected ? "sel" : "")}
                    key={s.id}
                    onClick={() => openSubject(s.id)}
                  >
                    <Tag s={s} />
                    <div className="grow">
                      {tr(s.name)}
                      {s.major && <small className="block">{tr("Major")}</small>}
                    </div>
                    {total(s.lessons)}%
                  </button>
                ))}
              </section>
              <section>
                <div className="row between">
                  <h2>
                    {tr(selected.name)}
                    <Btn
                      title={tr("Edit subject")}
                      onClick={() => editSubject(selected)}
                    >
                      <Pencil />
                    </Btn>
                  </h2>
                  <button className="soft" onClick={() => editLesson()}>
                    <Plus />
                    {tr("Add lesson")}
                  </button>
                </div>
                <p>
                  {tr("{0}% progress · {1}/{2} lessons finished · {3} exercise sets done", total(selected.lessons), selected.lessons.filter((l) => l.stage === 2).length, selected.lessons.length, selected.lessons.filter((l) => l.ex).length)}
                </p>
                <Bar n={total(selected.lessons)} />
                <small className="block">
                  {tr("Each lesson earns 35% when started, 70% when finished and another 30% for exercises. The year averages all lessons.")}
                </small>
                <div className="row filters">
                  <input
                    placeholder={tr("Find a lesson")}
                    aria-label={tr("Find a lesson")}
                    value={search}
                    onChange={(e) => find(e.target.value)}
                  />
                  <select
                    aria-label={tr("Filter by status")}
                    value={filter}
                    onChange={(e) => filterBy(e.target.value)}
                  >
                    {["All", ...stages, "Exercises left"].map((s) => (
                      <option key={s} value={s}>{tr(s)}</option>
                    ))}
                  </select>
                </div>
                {filtered.map((l) => {
                  const change = (o) => saveLesson(selected, { ...l, ...o });
                  const papers = exams.filter(
                    (e) =>
                      e.subject === selected.id &&
                      e.lessons.includes(l.original || l.name),
                  );
                  return (
                    <div key={l.id} className="lesson">
                      <div className="row top">
                        <label className="tap">
                        <input
                          type="checkbox"
                          aria-label={tr("Finish {0}", l.name)}
                          checked={l.stage === 2}
                          onChange={(e) =>
                            change({ stage: e.target.checked ? 2 : 0 })
                          }
                        />
                        </label>
                        <b dir="auto" className="grow">
                          {l.name}
                          {!!partsOf(l.id).length && <small className="block partNames">{partsOf(l.id).map((x) => x[1]).join(" · ")}</small>}
                        </b>
                        <span className="pill">{pct(l)}%</span>
                        <Btn title={tr("Edit lesson")} onClick={() => editLesson(l)}>
                          <Pencil />
                        </Btn>
                      </div>
                      <div className="row wraprow">
                        <select
                          aria-label={tr("Progress for {0}", l.name)}
                          value={l.stage}
                          onChange={(e) => change({ stage: +e.target.value })}
                        >
                          {stages.map((v, i) => (
                            <option key={v} value={i}>
                              {tr(v)}
                            </option>
                          ))}
                        </select>
                        <label className="check">
                          <input
                            type="checkbox"
                            checked={l.ex}
                            onChange={(e) => change({ ex: e.target.checked })}
                          />
                          {tr("Exercises done")}
                        </label>
                        <button
                          className="link"
                          onClick={() => tutor(selected.id, l.id)}
                        >
                          {tr("Ask coach")}
                        </button>
                        {!!papers.length && (
                          <button
                            className="link"
                            onClick={() => {
                              es(selected.id);
                              et(l.original || l.name);
                              yr("");
                              setExamSession("");
                              go(3);
                            }}
                          >
                            {tr("{0} papers", papers.length)}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
                {!filtered.length && (
                  <p>{tr("No matching lessons. Try another filter or add a topic.")}</p>
                )}
                {sources[selected.id] && (
                  <details>
                    <summary>{tr("Course sources")}</summary>
                    <p>
                      {tr("Editable study units based on Moroccan course outlines. Your teacher’s sequence may vary.")}
                    </p>
                    {sources[selected.id].map((u, i) => (
                      <a key={u} href={u} target="_blank" rel="noreferrer">
                        {new URL(u).hostname} {u.endsWith("pdf") ? "(PDF)" : ""}{" "}
                        <ExternalLink />
                      </a>
                    ))}
                  </details>
                )}
              </section>
            </div>
          </>
        )}
        {tab === 3 && (
          <>
            {title(
              tr("Exams & deadlines"),
              tr("Plan assessments and practise with past national papers."),
              <button onClick={() => create(tomorrow, "Exam")}>
                <Plus />
                {tr("Add exam")}
              </button>,
            )}
            <div className="stack">
              {deadlines(due, true)}
              <ForYou {...{ p, today }} open={openSheet} />
              <Papers {...{ p, update, sub, message, year, yr, examSub, es, topic, et, examSession, setExamSession, startTimer: (o) => { unlockSound(); focusTimer.save(startFocus(o, Date.now())); go(8, { type: "focus" }); }, addMistakes: (start) => modal({ type: "mistake", start }) }} />
            </div>
          </>
        )}
        {tab === 4 && (
          <Library {...{ p, update, sub, subOpts, message, current, tutor }} />
        )}
        {tab === 5 && <Grades {...{ p, update }} />}
        {tab === 6 && (
          <Tutor {...{ p, sub, focus, today, go, modal, update, message }} />
        )}
        {tab === 7 && <Friends message={message} p={p} today={today} update={update} log={()=>modal({type:"log",date:today})} study={()=>{update({room:true});step("study");}} />}
        {tab === 8 && (
          <Revise {...{ p, update, sub, subOpts, today, message, timer: focusTimer, logStudy: logTimer, launch }} key={launch?.type || "revise"} />
        )}
        {tab === 10 && <Lessons {...{ p, update, today, sub, message, tutor, study: begin, lab: (id) => go(12, { tool: id }), at: sheet, open: (x) => { openAt(x); window.scrollTo({ top: 0 }); } }} />}
        {tab === 12 && (
          <Suspense fallback={<p aria-busy="true">{tr("Loading…")}</p>}>
            <Lab {...{ sub, openSheet, at: tool, open: (id) => { openTool(id); window.scrollTo({ top: 0 }); } }} />
          </Suspense>
        )}
        {tab === 11 && <Mistakes {...{ p, update, sub, subOpts, today, message, openSheet }} />}
        {tab === 9 && <Progress {...{ p, today, openSubject, openSheet, log: () => modal({ type: "log" }) }} />}
        <footer className="row between">
          <span>
            {p.name ? p.name + " · " : ""}{tr("2ème Bac · Sciences Physiques")}
          </span>
          <span className="row">
            <CloudCheck />
            {saying(status) || tr("All changes saved")}
          </span>
        </footer>
      </main>
      {!m && !p.setup && !p.events.length && !p.logs.length && (
        <Setup {...{ p, today, update, message, close: () => {} }} />
      )}
      {m?.type === "clashes" && p.clashes?.length > 0 && <Clashes {...{ p, update, close }} />}
      {m?.type === "catch" && <CatchUp {...{ p, today, sub, update, message, close }} />}
      {m?.type === "changed" && (
        <Changed {...{ p, today, sub, update, message, close, cards: () => step("cards"), start: (n) => begin(nextTask?.sub || majors[0]?.id || subs[0].id, nextTask?.lesson, n), task: nextTask && [tr(sub(nextTask.sub)?.name), nextTask.title].filter(Boolean).join(" · ") }} />
      )}
      {m?.type === "prep" && <Prep {...{ p, today, sub, update, message, close, exam: m.e, quiz: (ids) => modal({ type: "mixed", ids, sub: m.e.sub }) }} />}
      {m?.type === "mixed" && (
        <TestQuiz {...{ update, today, close, lessons: sub(m.sub).lessons.filter((l) => m.ids.includes(l.id)).map((l) => ({ s: sub(m.sub), l })) }} />
      )}
      {m?.type === "mistake" && (
        <Modal title={tr("Add your mistakes")} close={close}>
          <MistakeForm {...{ p, update, sub, subOpts, today, message, start: m.start, done: close }} />
        </Modal>
      )}
      {m?.type === "search" && (
        <Search {...{ p, close, go, nav, openLesson, openSheet, showPaper: (e) => { es(e.subject); yr(String(e.year)); setExamSession(e.session); et(""); go(3); }, modal, sub }} />
      )}
      {m?.type === "blocks" && (
        <Modal title={tr("Choose what this page shows")} close={close}>
          <p>{tr("Hidden sections keep their data. Your task card always stays.")}</p>
          {blocks.map(([k, n]) => (
            <label className="check" key={k}>
              <input
                type="checkbox"
                checked={shows(k)}
                onChange={(e) =>
                  update({
                    hidden: e.target.checked
                      ? (p.hidden || []).filter((x) => x !== k)
                      : [...(p.hidden || []), k],
                  })
                }
              />
              <span>{tr(n)}</span>
            </label>
          ))}
          <button onClick={close}>{tr("Done")}</button>
        </Modal>
      )}
      {m?.type === "week" && (
        <Modal title={tr("Plan my week")} close={close}>
          <label>
            {tr("Study plan")}
            <select
              value={target ? "spaced" : "auto"}
              onChange={(e) =>
                modal({
                  ...m,
                  target:
                    e.target.value === "auto"
                      ? null
                      : {
                          sub: majors[0]?.id || subs[0].id,
                          lesson: "",
                          budget: Math.min(
                            300,
                            Math.max(30, Math.round(p.limit / 15) * 15),
                          ),
                        },
                })
              }
            >
              <option value="auto">{tr("Balance my subjects")}</option>
              <option value="spaced">{tr("Spread one topic across days")}</option>
            </select>
          </label>
          {target && (
            <>
              <div className="pair">
                <label>
                  {tr("Subject")}
                  <select
                    value={target.sub}
                    onChange={(e) =>
                      modal({
                        ...m,
                        target: { ...target, sub: e.target.value, lesson: "" },
                      })
                    }
                  >
                    {subOpts}
                  </select>
                </label>
                <label>
                  {tr("Minutes this week")}
                  <select
                    value={target.budget}
                    onChange={(e) =>
                      modal({
                        ...m,
                        target: { ...target, budget: +e.target.value },
                      })
                    }
                  >
                    {Array.from({ length: 19 }, (_, i) => (
                      <option key={i} value={30 + 15 * i}>
                        {30 + 15 * i}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                {tr("Lesson")}
                <select
                  value={target.lesson}
                  onChange={(e) =>
                    modal({
                      ...m,
                      target: { ...target, lesson: e.target.value },
                    })
                  }
                >
                  <option value="">{tr("General practice")}</option>
                  {sub(target.sub)?.lessons.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}
          <label>
            {tr("Seven days starting")}
            <input
              type="date"
              min={today}
              value={planDate}
              onChange={(e) =>
                e.target.value >= today && modal({ ...m, date: e.target.value })
              }
            />
          </label>
          {target ? (
            <div className="tip" aria-live="polite">
              <b>
                {tr("{0} of {1} min · Days: {2}", plannedMinutes, target.budget, plan.length)}
              </b>
              <p>
                {target.budget > plannedMinutes
                  ? tr("{0} min left unscheduled. Try an earlier week or a shorter total.", target.budget -
                    plannedMinutes) + " "
                  : ""}
                {tr("Each date respects your energy and commitments. We stop before the next exam or deadline in this subject.")}
              </p>
            </div>
          ) : (
            <p>
              {tr("{0} min proposed this week · {1} min maximum per day. Sessions fit around your commitments, allowing {2} minutes after class and 20 minutes before the next commitment. Adjust a suggestion to add it individually. Recent lessons return for spaced practice.", plannedMinutes, p.limit, p.rest)}
            </p>
          )}
          {plan.length ? (
            <>
              <button
                onClick={() => {
                  update({
                    events: [
                      ...p.events,
                      ...plan.map((e) => ({ ...e, id: uid() })),
                    ],
                  });
                  close();
                  select(planDate);
                  go(1);
                  message(tr("Study sessions added"));
                }}
              >
                <Check />
                {tr("Add sessions ({0})", plan.length)}
              </button>
              {recommendations(plan, true)}
            </>
          ) : (
            <p>
              {tr("No sessions fit this week. Check your study hours or restore skipped ideas.")}
            </p>
          )}
        </Modal>
      )}
      {m?.type === "settings" && (
        <Modal title={tr("Study preferences")} close={close}>
          <h3>{tr("Language")}</h3>
          <Languages />
          <label className="check">
            <input type="checkbox" checked={!p.plain} onChange={(e) => update({ plain: !e.target.checked })} />
            {tr("Use a colour for each subject")}
          </label>
          <form
            onSubmit={(e) => {
              const a = form(e);
              if (a.early >= a.late)
                return alert(tr("End time must follow start time"));
              update({ ...a, limit: +a.limit, rest: +a.rest });
              close();
            }}
          >
            <p>{tr("Morocco · 2ème Bac Sciences Physiques · French option")}</p>
            <label>
              {tr("Theme")}
              <select name="theme" defaultValue={p.theme || "paper"}>
                <option value="paper">{tr("Paper — black on white")}</option>
                <option value="auto">{tr("Automatic — follows your phone")}</option>
                <option value="night">{tr("Night — for late revision")}</option>
                <option value="zellige">{tr("Zellige — deep green")}</option>
                <option value="sea">{tr("Essaouira — sea blue")}</option>
                <option value="dusk">{tr("Atlas dusk — plum on sand")}</option>
              </select>
            </label>
            <label>
              {tr("First name (optional)")}
              <input name="name" defaultValue={p.name} maxLength={22} />
            </label>
            <div className="pair">
              <label>
                {tr("Earliest study")}
                <input
                  type="time"
                  name="early"
                  required
                  defaultValue={p.early}
                />
              </label>
              <label>
                {tr("Finish by")}
                <input type="time" name="late" required defaultValue={p.late} />
              </label>
            </div>
            <label>
              {tr("Daily study limit (15–240 min)")}
              <input
                required
                type="number"
                name="limit"
                min="15"
                max="240"
                defaultValue={p.limit}
              />
            </label>
            <label>
              {tr("Rest after commitments in minutes")}
              <input
                required
                type="number"
                name="rest"
                min="0"
                max="180"
                defaultValue={p.rest}
              />
            </label>
            <small>
              {tr("Choose the most time you want to study in a day. Longer days include breaks. Low energy caps suggestions at 20 minutes. Heavy commitments may also reduce your time.")}
            </small>
            <button>{tr("Save preferences")}</button>
          </form>
          <details>
            <summary>{tr("Reminders and automatic help")}</summary>
            <label className="check">
              <input
                type="checkbox"
                checked={!!p.reminders?.on}
                onChange={(e) => {
                  const on = e.target.checked;
                  update({ reminders: { from: "22:00", to: "07:00", ...p.reminders, on } });
                  if (on) askPermission().catch(() => {});
                }}
              />
              {tr("Remind me about sessions, exams and flashcards")}
            </label>
            {p.reminders?.on && (
              <div className="pair">
                {[["from", tr("Quiet from")], ["to", tr("Quiet until")]].map(([k, n]) => (
                  <label key={k}>{n}<input type="time" value={p.reminders[k]} onChange={(e) => e.target.value && update({ reminders: { ...p.reminders, [k]: e.target.value } })} /></label>
                ))}
              </div>
            )}
            <small>{tr("Reminders appear while Study Alto is open. For alarms when it is closed, open the calendar file below in your phone’s calendar.")}</small>
            <button type="button" className="white" onClick={() => download("study-alto.ics", ics(p, today), "text/calendar;charset=utf-8")}>{tr("Calendar with alarms")}</button>
            <label className="check">
              <input type="checkbox" checked={!p.manualCards} onChange={(e) => update({ manualCards: !e.target.checked })} />
              {tr("Add flashcards by themselves after I study a lesson")}
            </label>
          </details>
          <details>
            <summary>{tr("Your data")}</summary>
            <p>{tr("Download everything in your plan, or open your timetable in another calendar app. Uploaded files are not included; download them from Library.")}</p>
            <div className="row wraprow">
              <button className="white" onClick={saveBackup}>
                {tr("Download backup")}
              </button>
              <button className="white" onClick={() => download("study-alto.ics", ics(p, today), "text/calendar;charset=utf-8")}>
                {tr("Calendar file (ICS)")}
              </button>
              <button className="white" onClick={() => download("study-alto-log.csv", csv(p), "text/csv;charset=utf-8")}>
                {tr("Study log (CSV)")}
              </button>
            </div>
            <label>
              {tr("Restore a backup")}
              <input
                type="file"
                accept="application/json,.json"
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  // The envelope is not part of the plan's limit, so the file may be a little larger.
                  const { plan, problem } = file.size < 2 * PLAN_BYTES ? readBackup(await file.text()) : { problem: "size" };
                  e.target.value = "";
                  const before = { ...current.current }, next = { ...renew(plan), files: before.files };
                  const why = problem || (planSize(next) > PLAN_BYTES && "size");
                  if (why) return alert(wrong(why) + " " + tr("Nothing was changed."));
                  if (!confirm(tr("Replace your current plan with this backup? Your uploaded files stay."))) return;
                  update({ ...Object.fromEntries(Object.keys(before).map((k) => [k, undefined])), ...next });
                  close();
                  message(tr("Backup restored"), before);
                }}
              />
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={copy !== "off"}
                onChange={(e) => {
                  if (!e.target.checked) return removeCopy();
                  keep.current = true;
                  store();
                }}
              />
              {tr("Keep an offline copy on this device")}
            </label>
            <small>{tr("Lets you open and edit your plan without internet. Anyone using this device could read it, so leave it off on a shared one. Signing out removes it.")}</small>
            {copy !== "off" && <small className="block" role="status">{copy === "ok" ? tr("The copy on this device is up to date.") : tr("The copy on this device could not be updated: the browser has no room.")}</small>}
            {otherCopies(account, username).length > 0 && (
              <p>
                {tr("This device also holds unsent changes from another account. They wait for that person to sign in.")}{" "}
                <button type="button" className="link" onClick={() => { if (confirm(tr("Delete the other account’s unsent changes from this device?"))) { dropOthers(account, username, true); refresh(Date.now()); } }}>{tr("Delete them")}</button>
              </p>
            )}
          </details>
          <Signout name={username} disabled={offline && !!status} {...{ settle, leave, save: saveBackup }} />
        </Modal>
      )}
      {m?.type === "event" && (
        <EventEditor
          {...{
            occurrence: m.occurrence,
            e: m.e,
            close,
            p,
            update,
            saveEvent,
            subOpts,
            sub,
            today,
            undoable,
          }}
        />
      )}
      {m?.type === "log" && (
        <CheckIn
          {...{
            m,
            close,
            p,
            update,
            today,
            sub,
            subOpts,
            edit,
            modal,
            message,
            select,
            undoable,
          }}
        />
      )}
      {m?.type === "lesson" && (
        <Modal title={m.l ? tr("Edit lesson") : tr("Add lesson")} close={close}>
          <form
            onSubmit={(e) => {
              const a = form(e);
              const ls = selected.lessons.slice();
              if (m.l) ls.splice(ls.indexOf(m.l), 1);
              ls.splice(+a.position - 1, 0, {
                stage: 0,
                ex: false,
                id: uid(),
                ...m.l,
                name: a.name.trim(),
              });
              saveSub({ ...selected, lessons: ls });
              close();
            }}
          >
            <label>
              {tr("Lesson name")}
              <input
                name="name"
                pattern={".*\\S.*"}
                required
                maxLength="250"
                defaultValue={m.l?.name}
              />
            </label>
            <label>
              {tr("Position")}
              <input
                name="position"
                type="number"
                min="1"
                max={selected.lessons.length + (m.l ? 0 : 1)}
                required
                defaultValue={
                  m.l
                    ? selected.lessons.indexOf(m.l) + 1
                    : selected.lessons.length + 1
                }
              />
            </label>
            <button>{tr("Save lesson")}</button>
            {m.l && (
              <button
                type="button"
                className="danger"
                onClick={() => {
                  undoable(
                    {
                      subjects: subs.map((s) =>
                        s === selected
                          ? { ...s, lessons: s.lessons.filter((l) => l !== m.l) }
                          : s,
                      ),
                    },
                    tr("Lesson deleted"),
                  );
                  close();
                }}
              >
                {tr("Delete lesson")}
              </button>
            )}
          </form>
        </Modal>
      )}
      {m?.type === "subject" && (
        <Modal title={m.s ? tr("Edit subject") : tr("Add subject")} close={close}>
          <form
            onSubmit={(e) => {
              const a = form(e);
              const s = {
                lessons: [],
                id: uid(),
                ...m.s,
                name: a.name.trim(),
                major: !!a.major,
                color: +a.color,
              };
              saveSub(s);
              openSubject(s.id);
            }}
          >
            <label>
              {tr("Subject name")}
              <input
                name="name"
                pattern={".*\\S.*"}
                required
                maxLength="55"
                defaultValue={m.s?.name}
              />
            </label>
            <label>
              {tr("Colour")}
              <select name="color" defaultValue={m.s?.color ?? subs.length % 6}>
                {[tr("Violet"), tr("Orange"), tr("Green"), tr("Blue"), tr("Rose"), tr("Gold")].map(
                  (c, i) => (
                    <option key={i} value={i}>
                      {c}
                    </option>
                  ),
                )}
              </select>
            </label>
            <label className="check">
              <input type="checkbox" name="major" defaultChecked={m.s?.major} />
              {tr("Major subject")}
            </label>
            <button>{tr("Save subject")}</button>
            {m.s && subs.length > 1 && (
              <button
                type="button"
                className="danger"
                onClick={() => {
                  const id = m.s.id;
                  if (
                    p.events.some(
                      (e) => e.sub === id || e.parts?.some((x) => x.sub === id),
                    ) ||
                    p.logs.some((l) => l.sub === id) ||
                    p.files.some((l) => l.sub === id)
                  )
                    return alert(
                      tr("Reassign this subject’s events, study logs and files before deleting."),
                    );
                  const left = subs.filter((s) => s.id !== id);
                  undoable({ subjects: left }, tr("Subject deleted"));
                  openSubject(left[0].id);
                }}
              >
                {tr("Delete subject")}
              </button>
            )}
          </form>
        </Modal>
      )}
      {notice && (
        <div className="toast" role="status">
          {notice.text}
          {notice.undo && <button className="link" onClick={notice.undo}>{tr("Undo")}</button>}
        </div>
      )}
    </>
  );
}
function EventEditor({
  occurrence,
  e,
  close,
  p,
  update,
  saveEvent,
  subOpts,
  sub,
  today,
  undoable,
}) {
  const [v, set] = state({
      ...e,
      parts: e.parts || [{ sub: p.subjects[0].id, h: 1 }],
    }),
    [err, error] = state("");
  const field = (key, fn = (x) => x) => ({
    value: v[key] ?? "",
    onChange: (a) => {
      set({
        ...v,
        ...(key === "sub" ? { lesson: "" } : {}),
        [key]: fn(a.target.value),
      });
      error("");
    },
  });
  const recurring = v.day != null,
    school = v.kind === "School";
  const submit = (a) => {
    a.preventDefault();
    const obj = { ...v };
    if (obj.kind !== "Study") delete obj.logId;
    if (obj.start >= obj.end)
      return error(tr("Choose an end time after the start."));
    if (obj.kind === "Commitment" || school) delete obj.sub;
    if (!school) {
      delete obj.parts;
      delete obj.breaks;
    }
    if (school && !obj.parts.length)
      return error(tr("Add a class or choose Commitment instead."));
    if (
      school &&
      obj.parts.reduce((a, x) => a + 60 * x.h, 0) >
        minutes(obj.end) - minutes(obj.start)
    )
      return error(tr("Subject hours exceed the school block."));
    if (
      e.sub !== obj.sub ||
      e.kind !== obj.kind ||
      e.date !== obj.date ||
      e.lesson !== obj.lesson ||
      e.start !== obj.start ||
      e.end !== obj.end
    ) {
      delete obj.reason;
    }
    if (
      obj.kind !== "Study" ||
      !sub(obj.sub)?.lessons.some((l) => l.id === obj.lesson)
    )
      delete obj.lesson;
    if (obj.day != null) delete obj.date;
    const c = conflict(p, obj);
    if (c)
      return error(
        tr("Overlaps {0} ({1} – {2}). Choose another time.", c.title || tr(sub(c.sub)?.name || c.kind), c.start, c.end),
      );
    saveEvent(obj);
  };
  return (
    <Modal
      title={
        e.tentative ? tr("Confirm extra class") : e.id ? tr("Edit event") : tr("Add event")
      }
      close={close}
    >
      <form onSubmit={submit}>
        {e.tentative && (
          <>
            <p>
              {tr("The extra class lasts two hours. Until confirmed, the whole {0}–{1} window stays busy.", e.start, e.end)}
            </p>
            <div className="pair">
              {[e.start, time(minutes(e.end) - 120)].map((t) => (
                <button
                  type="button"
                  key={t}
                  className={v.start === t && !v.tentative ? "" : "soft"}
                  onClick={() =>
                    set({
                      ...v,
                      start: t,
                      end: time(minutes(t) + 120),
                      tentative: false,
                    })
                  }
                >
                  {t}
                </button>
              ))}
            </div>
          </>
        )}
        <div className="pair">
          <label>
            {tr("Event type")}
            <select
              value={v.kind}
              onChange={(a) => {
                const k = a.target.value;
                set({
                  ...v,
                  kind: k,
                  sub: v.sub || p.subjects[0].id,
                  day: ["Study", "Exam", "Deadline"].includes(k)
                    ? undefined
                    : v.day,
                  date: v.date || today,
                  tentative: false,
                });
              }}
            >
              {kinds.map((k) => (
                <option key={k} value={k}>{tr(k)}</option>
              ))}
            </select>
          </label>
          {!school && v.kind !== "Commitment" && (
            <label>
              {tr("Subject")}
              <select required {...field("sub")}>
                {subOpts}
              </select>
            </label>
          )}
        </div>
        {v.kind === "Study" && (
          <label>
            {tr("Lesson")}
            <select {...field("lesson")}>
              <option value="">{tr("General practice")}</option>
              {sub(v.sub)?.lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {["Exam", "Deadline"].includes(v.kind) && (
          <small>
            {tr("Assessments can be scheduled inside a school block. For a due time, reserve the last few minutes before submission.")}
          </small>
        )}
        <label>
          {tr("Title")}{" "}{v.kind !== "Commitment" && tr("(optional)")}
          <input
            maxLength="250"
            required={v.kind === "Commitment"}
            {...field("title")}
          />
        </label>
        {["School", "Extra class", tr("Commitment")].includes(v.kind) && (
          <label className="check">
            <input
              type="checkbox"
              checked={recurring}
              onChange={(a) =>
                set({
                  ...v,
                  day: a.target.checked ? dow(v.date || today) : undefined,
                  date: v.date || today,
                })
              }
            />
            {tr("Repeat every week")}
          </label>
        )}
        {recurring ? (
          <label>
            {tr("Weekday")}
            <select {...field("day", Number)}>
              {days.map((n, i) => (
                <option key={i} value={i}>
                  {tr(n)}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <label>
            {tr("Date")}
            <input required type="date" {...field("date")} />
          </label>
        )}
        <div className="pair">
          {["start", "end"].map((k) => (
            <label key={k}>
              {k === "start" ? tr("Start") : tr("End")}
              <input
                required
                type="time"
                value={v[k]}
                onChange={(a) =>
                  set({ ...v, [k]: a.target.value, tentative: false })
                }
              />
            </label>
          ))}
        </div>
        {school && (
          <>
            <label>
              {tr("Break starts")}
              <input {...field("breaks")} placeholder={tr("Comma-separated times")} />
            </label>
            <b>{tr("Subjects and hours")}</b>
            <small>{tr("Listed by duration. The full block is reserved.")}</small>
            {v.parts.map((x, i) => {
              function patch(o) {
                set({
                  ...v,
                  parts: v.parts.map((y, j) => (j === i ? { ...x, ...o } : y)),
                });
              }
              return (
                <div className="row" key={i}>
                  <select
                    aria-label={tr("Subject")}
                    value={x.sub}
                    onChange={(a) => patch({ sub: a.target.value })}
                  >
                    {subOpts}
                  </select>
                  <input
                    aria-label={tr("Hours")}
                    className="hours"
                    type="number"
                    min=".25"
                    step=".25"
                    required
                    value={x.h || ""}
                    onChange={(a) => patch({ h: +a.target.value })}
                  />
                  <Btn
                    title={tr("Remove class")}
                    onClick={() =>
                      set({ ...v, parts: v.parts.filter((_, j) => i !== j) })
                    }
                  >
                    <X />
                  </Btn>
                </div>
              );
            })}
            <button
              className="link"
              type="button"
              onClick={() =>
                set({
                  ...v,
                  parts: [...v.parts, { sub: p.subjects[0].id, h: 1 }],
                })
              }
            >
              {tr("+ Add class")}
            </button>
          </>
        )}
        {["Exam", "Deadline"].includes(v.kind) && (
          <label className="check">
            <input
              type="checkbox"
              checked={!!v.done}
              onChange={(a) => set({ ...v, done: a.target.checked })}
            />
            {tr("Completed")}
          </label>
        )}
        {recurring && <small>{tr("Changes apply to every occurrence.")}</small>}
        {recurring && e.id && dow(occurrence) === e.day && (
          <button
            type="button"
            className="soft"
            onClick={() =>
              saveEvent({ ...e, except: [...(e.except || []), occurrence] })
            }
          >
            {tr("Skip only {0}", fmt(occurrence))}
          </button>
        )}
        {recurring &&
          e.except?.map((d) => (
            <button
              type="button"
              className="link"
              key={d}
              onClick={() => {
                const restored = {
                  ...e,
                  except: e.except.filter((x) => x !== d),
                };
                if (conflict(p, restored))
                  return error(
                    tr("Another event overlaps this date. Move that event first."),
                  );
                saveEvent(restored);
              }}
            >
              {tr("Restore {0}", fmt(d, true))}
            </button>
          ))}
        {err && (
          <div role="alert" className="tip">
            {err}
          </div>
        )}
        <button>
          {e.tentative
            ? v.tentative
              ? tr("Keep tentative")
              : tr("Confirm time")
            : tr("Save event")}
        </button>
        {e.id && (
          <button
            type="button"
            className="danger"
            onClick={() => {
              undoable(
                { events: p.events.filter((x) => x.id !== e.id) },
                recurring ? tr("Series deleted") : tr("Event deleted"),
              );
              close();
            }}
          >
            {recurring ? tr("Delete series") : tr("Delete event")}
          </button>
        )}
      </form>
    </Modal>
  );
}
function CheckIn({
  m,
  close,
  p,
  update,
  today,
  sub,
  subOpts,
  modal,
  message,
  select,
  undoable,
}) {
  const [d, change] = state(m.date || today),
    [id, choose] = state(
      m.coach?.sub ||
        m.log?.sub ||
        m.e?.sub ||
        p.subjects.find((s) => s.major)?.id ||
        p.subjects[0].id,
    ),
    [lesson, pick] = state(
      m.coach?.lesson || m.log?.lesson || m.e?.lesson || "",
    ),
    [next, kind] = state(""),
    [err, error] = state("");
  const l = sub(id)?.lessons.find((x) => x.id === lesson);
  const t = add(d, 1);
  function submit(e) {
    const a = form(e),
      diff = {};
    if (a.note.trim() || l || m.e || m.coach || a.confidence || a.score !== "") {
      const log = {
        id: m.log?.id || m.e?.logId || m.coach?.id || uid(),
        date: d,
        sub: id,
        confidence: a.confidence,
        score: a.score,
        fromPlan: !!m.e || !!m.log?.fromPlan,
        duration: +a.duration,
        note: a.note.trim() || l?.name || m.e?.title || "Study",
        lesson,
      };
      diff.logs = setItem(p.logs, log);
      if (l)
        diff.subjects = p.subjects.map((s) =>
          s.id !== id
            ? s
            : {
                ...s,
                lessons: s.lessons.map((x) =>
                  x === l ? { ...l, stage: +a.stage, ex: !!a.ex } : x,
                ),
              },
        );
      if (m.e)
        diff.events = setItem(p.events, { ...m.e, done: true, logId: log.id });
    } else if (!next)
      return error(
        tr("Choose a lesson, describe your study or add something for tomorrow."),
      );
    if (next) {
      const ev = {
        kind: next,
        id: uid(),
        date: t,
        sub: next === "Commitment" ? undefined : a.nextSub,
        title: a.title,
        start: a.start,
        end: a.end,
      };
      if (ev.start >= ev.end) return error(tr("End time must follow the start."));
      const c = conflict(p, ev);
      if (c)
        return error(
          tr("Already booked from {0} to {1}. Change the time or edit that event in Timetable.", c.start, c.end),
        );
      diff.events = [...(diff.events || p.events), ev];
    }
    update(diff);
    m.after?.();
    select(d);
    message(tr("Check-in saved"));
    if (m.log || m.e || m.after) close();
    else modal({ type: "week", date: today });
  }
  return (
    <Modal title={m.log ? tr("Edit study log") : tr("Daily check-in")} close={close}>
      <form onSubmit={submit}>
        <label>
          {tr("Study date")}
          <input
            required
            type="date"
            max={today}
            value={d}
            onChange={(a) => {
              if (a.target.value) change(a.target.value);
            }}
          />
        </label>
        <div className="pair">
          <label>
            {tr("Subject")}
            <select
              value={id}
              onChange={(e) => {
                choose(e.target.value);
                pick("");
              }}
            >
              {subOpts}
            </select>
          </label>
          <label>
            {tr("Minutes")}
            <input
              name="duration"
              type="number"
              min="1"
              max="1440"
              required
              defaultValue={
                m.coach?.duration ||
                m.log?.duration ||
                (m.e ? minutes(m.e.end) - minutes(m.e.start) : 30)
              }
            />
          </label>
        </div>
        <label>
          {tr("Lesson")}
          <select value={lesson} onChange={(e) => pick(e.target.value)}>
            <option value="">{tr("Choose a lesson (optional)")}</option>
            {sub(id)?.lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        {l && (
          <div className="row" key={l.id}>
            <select
              name="stage"
              aria-label={tr("Lesson status")}
              defaultValue={l.stage || 1}
            >
              {stages.map((n, i) => (
                <option key={n} value={i}>
                  {tr(n)}
                </option>
              ))}
            </select>
            <label className="check">
              <input type="checkbox" name="ex" defaultChecked={l.ex} />
              {tr("Exercises done")}
            </label>
          </div>
        )}
        <div className="pair">
          <label>
            {tr("Confidence")}
            <select
              name="confidence"
              defaultValue={m.coach?.confidence || m.log?.confidence || ""}
            >
              <option value="">{tr("Optional")}</option>
              <option value="hard">{tr("Difficult")}</option>
              <option value="unsure">{tr("Unsure")}</option>
              <option value="strong">{tr("Confident")}</option>
            </select>
          </label>
          <label>
            {tr("Practice score / 20")}
            <input
              type="number"
              name="score"
              defaultValue={m.log?.score ?? ""}
              min="0"
              max="20"
              step="0.01"
              placeholder={tr("Optional")}
            />
          </label>
        </div>
        <label>
          {tr("What did you study?")}
          <textarea
            name="note"
            maxLength="400"
            defaultValue={m.coach?.note || m.log?.note || m.e?.title}
            placeholder={tr("Topic, exercise or a difficulty to revisit")}
          />
        </label>
        {!m.log && (
          <>
            <h3>{tr("Tomorrow · {0}", fmt(t))}</h3>
            {list(p, t).map((e) => (
              <small key={e.id}>
                {e.start} – {e.end} · {e.title || tr(sub(e.sub)?.name || e.kind)}
                {e.parts
                  ? " · " + e.parts.map((x) => tr(sub(x.sub)?.name)).join(", ")
                  : ""}
                {e.tentative ? " (tentative)" : ""}
              </small>
            ))}
            <label>
              {tr("What’s coming up?")}
              <select value={next} onChange={(e) => kind(e.target.value)}>
                <option value="">{tr("Nothing else to add")}</option>
                {["Exam", "Deadline", "Extra class", tr("Commitment")].map((n) => (
                  <option key={n} value={n}>{tr(n)}</option>
                ))}
              </select>
            </label>
            {next && (
              <>
                {next !== "Commitment" && (
                  <label>
                    {tr("Subject")}<select name="nextSub">{subOpts}</select>
                  </label>
                )}
                <label>
                  {tr("Details")}
                  <input name="title" required maxLength="120" />
                </label>
                <div className="pair">
                  <label>
                    {tr("Start")}
                    <input name="start" type="time" required />
                  </label>
                  <label>
                    {tr("End")}
                    <input name="end" type="time" required />
                  </label>
                </div>
              </>
            )}
          </>
        )}
        {err && <div className="tip">{err}</div>}
        <button>
          {m.log || m.e ? tr("Save study log") : tr("Save & review plan")}
        </button>
        {m.log && (
          <button
            className="danger"
            type="button"
            onClick={() => {
              undoable(
                {
                  logs: p.logs.filter((x) => x.id !== m.log.id),
                  events: p.events.map((e) =>
                    e.logId === m.log.id
                      ? { ...e, done: false, logId: null }
                      : e,
                  ),
                },
                tr("Log deleted. Lesson progress is unchanged."),
              );
              close();
            }}
          >
            {tr("Delete log")}
          </button>
        )}
      </form>
    </Modal>
  );
}
