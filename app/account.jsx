"use client";
import Welcome from "./welcome";
import { useEffect, useId, useState } from "react";
import {
  ArrowRight,
  LockKeyhole,
  Copy,
  RefreshCw,
  Eye,
  EyeOff,
  KeyRound,
} from "lucide-react";
import {weekStats} from "./weekly.mjs";
import { friendsError } from "./friends-errors.mjs";
import {dur,add,date} from "./engine.mjs";
import { locale, tr } from "./i18n.mjs";
import { Languages } from "./ui";
import { api, bind } from "./client";
import { copies, dropCopy, dropOthers, lock, locked } from "./offline";
const base = "/api/store?action=";
const MIN_PASSWORD_LENGTH = 15;
export function SecretField({
  label = tr("Password"),
  name = "password",
  complete = "current-password",
  code = false,
}) {
  const [visible, show] = useState(false);
  const id = useId();
  const action = (visible ? tr("Hide ") : tr("Show ")) + label.toLowerCase();
  return (
    <div className="secretField">
      <label htmlFor={id}>{tr(label)}</label>
      <div className="secretInput">
        <input
          id={id}
          name={name}
          required
          type={visible ? "text" : "password"}
          autoComplete={complete}
          autoCapitalize="none"
          spellCheck={false}
          minLength={code ? undefined : MIN_PASSWORD_LENGTH}
          maxLength={code ? 64 : 128}
        />
        <button
          className="icon"
          type="button"
          title={action}
          aria-label={action}
          onClick={() => show(!visible)}
        >
          {visible ? <EyeOff /> : <Eye />}
        </button>
      </div>
    </div>
  );
}
export function Account({ children }) {
  const [session, set] = useState(null),
    [screen, mode] = useState("welcome"),
    [notice, inform] = useState(""),
    [attempt, relock] = useState(0),
    [error, fail] = useState(""),
    [saved, setSaved] = useState([]),
    [offline, open] = useState(null),
    [busy, wait] = useState(false);
  const signup = screen === "register",
    recover = screen === "recover";
  function change(to) {
    mode(to);
    fail("");
    inform("");
  }
  useEffect(() => {
    let alive = true;
    fetch(base + "session", { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(async (data) => {
        if (!alive) return;
        bind(data.binding);
        if (locked()) {
          // Signed out without internet: finish it before anything is shown.
          if (data.username && !(await api(base + locked(), { method: "POST", stay: true })).ok) throw Error();
          lock("");
          data = {};
          bind();
        }
        // Copies of other accounts go, except unsent work, which waits for its owner.
        dropOthers(data.copy || "", data.username);
        if (alive) set(data);
      })
      .catch(() => {
        if (locked()) return fail(tr("This device is locked. Signing out finishes when the connection is back."));
        fail(tr("Couldn’t reach your planner."));
        setSaved(copies());
      });
    const reload = (e) => {
      if (e.persisted) location.reload();
    };
    const channel =
      typeof BroadcastChannel !== "undefined"
        ? new BroadcastChannel("study-account")
        : null;
    if (channel)
      channel.onmessage = () => {
        document.body.style.visibility = "hidden";
        location.replace("/");
      };
    window.addEventListener("pageshow", reload);
    return () => {
      alive = false;
      channel?.close();
      window.removeEventListener("pageshow", reload);
    };
  }, []);
  async function submit(e) {
    e.preventDefault();
    wait(true);
    fail("");
    const data = new FormData(e.currentTarget);
    relock((x) => x + 1);
    if (recover && data.get("password") !== data.get("repeat")) {
      wait(false);
      return fail(tr("The new passwords don’t match. Enter both again."));
    }
    if ([...data.get("password")].length < MIN_PASSWORD_LENGTH) {
      wait(false);
      return fail(tr("Use at least {0} characters.", MIN_PASSWORD_LENGTH));
    }
    try {
      const r = await fetch(base + screen, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("username").trim(),
          password: data.get("password"),
          code: data.get("code"),
        }),
      });
      if (!r.ok)
        return fail(
          {
            409: tr("Name unavailable or already signed in. Try another name or reload."),
            422: tr("Choose a less predictable passphrase."),
            429: tr("Too many attempts. Try again in 10 minutes."),
            401: recover
              ? tr("Name or recovery code incorrect, or the code has been used.")
              : tr("Name or password incorrect."),
            400: tr("Check your name and password length."),
          }[r.status] || tr("Couldn’t connect. Please try again."),
        );
      if (recover) {
        change("login");
        inform(
          "Password reset. Sign in again, then create a new recovery code in Settings.",
        );
        return;
      }
      location.replace("/");
    } catch {
      fail(tr("Connection lost. Please try again."));
    } finally {
      wait(false);
    }
  }
  if (session?.username) return children(session.username, session.copy);
  if (offline) return children(offline.username, offline.id, true);
  if(screen==="welcome"&&!error)return <Welcome enter={to=>{change(to);window.scrollTo(0,0)}}/>;
  return (
    <main className="entry">
      <div className="entryPanel">
        <button type="button" className="brand homeBack" disabled={busy} onClick={()=>change("welcome")} aria-label={tr("Study Alto home")}><img src="/favicon.svg" alt=""/>{tr("Study Alto")}</button>
        <Languages />
        {!session ? (
          <>
            <p>{error || tr("Checking your session…")}</p>
            {error && <button onClick={() => location.reload()}>{tr("Retry")}</button>}
            {error && saved.map((c) => (
              <button key={c.id} className="white" onClick={() => open(c)}>
                {tr("Open the offline copy for {0}", c.username)}
              </button>
            ))}
          </>
        ) : (
          <>
            <h1>
              {recover
                ? tr("Reset password")
                : signup
                  ? tr("Create account")
                  : tr("Sign in")}
            </h1>
            {notice && (
              <p role="status" className="tip">
                {notice}
              </p>
            )}
            <p>
              {recover
                ? tr("Use the one-time code you saved in Settings. A reset signs you out on every device.")
                : signup
                  ? tr("Create a private planner for 2ème Bac Sciences Physiques.")
                  : tr("Open your timetable, notes and progress on any device.")}
            </p>
            <form key={screen} onSubmit={submit}>
              <label>
                {tr("Name")}
                <input
                  autoComplete="username"
                  required
                  name="username"
                  minLength={3}
                  maxLength={32}
                  pattern="[a-zA-Z0-9_.\-]{3,32}"
                  title={tr("Use letters, numbers, dots, hyphens or underscores")}
                />
              </label>
              {signup && (
                <small>
                  {tr("3–32 characters. Use letters A–Z, numbers, dots, dashes or underscores.")}
                </small>
              )}
              {recover && (
                <SecretField
                  key={"code" + attempt}
                  label={tr("Recovery code")}
                  code
                  name="code"
                  complete="off"
                />
              )}
              <SecretField
                key={attempt}
                label={recover ? tr("New password") : tr("Password")}
                complete={
                  signup || recover ? "new-password" : "current-password"
                }
              />
              {recover && (
                <SecretField
                  key={"repeat" + attempt}
                  label={tr("Confirm new password")}
                  name="repeat"
                  complete="new-password"
                />
              )}
              {(signup || recover) && (
                <small>
                  {tr("Use a unique passphrase of at least {0} characters. Save it in a password manager.", MIN_PASSWORD_LENGTH)}
                </small>
              )}
              {error && <p role="alert">{error}</p>}
              <button disabled={busy}>
                {busy
                  ? tr("Please wait…")
                  : recover
                    ? tr("Reset password")
                    : signup
                      ? tr("Create account")
                      : tr("Sign in")}
                <ArrowRight />
              </button>
            </form>
            <div className="entryLinks">
              {screen === "login" ? (
                <>
                  <button
                    disabled={busy}
                    className="link"
                    onClick={() => change("register")}
                  >
                    {tr("Create an account")}
                  </button>
                  <button
                    disabled={busy}
                    className="link"
                    onClick={() => change("recover")}
                  >
                    {tr("Forgot password?")}
                  </button>
                </>
              ) : (
                <button
                  disabled={busy}
                  className="link"
                  onClick={() => change("login")}
                >
                  {tr("Back to sign in")}
                </button>
              )}
            </div>
            {recover && (
              <p className="recoveryHelp">
                {tr("No saved code? If you still know your password, sign in and open Settings → Account recovery. Without either, self-service recovery is unavailable.")}
              </p>
            )}
          </>
        )}
      </div>
      <WelcomeArt />
    </main>
  );
}
function WelcomeArt() {
  const [page, turn] = useState(0);
  const pages = [
    [
      tr("Your plan"),
      tr("One lesson"),
      tr("at a time."),
      tr("Build a week around your classes and energy."),
    ],
    [
      tr("Your coach"),
      tr("Recall first."),
      tr("Then check."),
      tr("Start a guided session and ask questions from your notes."),
    ],
    [
      tr("Your progress"),
      tr("See how far"),
      tr("you’ve come."),
      tr("Track lessons and exercises across the year."),
    ],
  ];
  const [label, a, b, caption] = pages[page];
  return (
    <aside className="entryArt" aria-label={tr("Explore Study Alto")}>
      <div className="artText" aria-live="polite" key={page}>
        <small>
          0{page + 1} / 03 &nbsp; {label}
        </small>
        <h2>
          {a}
          <br />
          {b}
        </h2>
        <p>{caption}</p>
      </div>
      <div className="artTabs">
        {pages.map(([name], i) => (
          <button
            type="button"
            key={name}
            aria-label={name}
            title={name}
            aria-pressed={page === i}
            onClick={() => turn(i)}
          >
            <span />
          </button>
        ))}
      </div>
    </aside>
  );
}
function Recovery({ disabled }) {
  const [busy, wait] = useState(false),
    [secret, save] = useState(""),
    [error, fail] = useState(""),
    [attempt, relock] = useState(0);
  async function issue(e) {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("current");
    fail("");
    wait(true);
    relock((n) => n + 1);
    try {
      const r = await api(base + "recovery-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!r.ok)
        return fail(
          r.status === 403
            ? tr("Incorrect password.")
            : r.status === 429
              ? tr("Too many attempts. Try again in 10 minutes.")
              : tr("Couldn’t generate a code. Please retry."),
        );
      save((await r.json()).code);
    } catch {
      fail(tr("Connection lost. Generate a new code before relying on it."));
    } finally {
      wait(false);
    }
  }
  return (
    <details
      className="recovery"
      onToggle={(e) => {
        if (!e.currentTarget.open) {
          save("");
          fail("");
          relock((n) => n + 1);
        }
      }}
    >
      <summary>
        <KeyRound size={17} />{" "}{tr("Account recovery")}
      </summary>
      {secret ? (
        <div role="status">
          <p>
            {tr("Save this one-use code privately. It won’t be shown again after you close this panel.")}
          </p>
          <code dir="ltr">{secret}</code>
          <button type="button" className="soft" onClick={() => save("")}>
            {tr("I’ve saved it")}
          </button>
        </div>
      ) : (
        <form onSubmit={issue}>
          <p>
            {tr("Prepare for a forgotten password. Generating a code replaces any previous one. Store it separately from your password.")}
          </p>
          <SecretField key={attempt} name="current" label={tr("Current password")} />
          {error && <small role="alert">{error}</small>}
          <button disabled={busy || disabled}>
            {busy ? tr("Checking…") : tr("Generate recovery code")}
          </button>
        </form>
      )}
    </details>
  );
}
function Security({ disabled, leave }) {
  const [mode, choose] = useState(""),
    [busy, wait] = useState(false),
    [error, fail] = useState(""),
    [done, finish] = useState(false),
    [attempt, relock] = useState(0);
  async function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    fail("");
    if (mode === "password" && data.get("next") !== data.get("repeat"))
      return fail(tr("The new passwords don’t match. Enter both again."));
    wait(true);
    relock((n) => n + 1);
    try {
      const r = await api(base + mode, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: data.get("current"), next: data.get("next") || undefined }),
      });
      if (!r.ok)
        return fail(
          {
            403: tr("Incorrect password."),
            422: tr("Choose a less predictable passphrase."),
            429: tr("Too many attempts. Try again in 10 minutes."),
          }[r.status] || tr("That didn’t work. Nothing was changed. Please retry."),
        );
      if (mode === "password") return finish(true);
      leave();
      if (typeof BroadcastChannel !== "undefined")
        new BroadcastChannel("study-account").postMessage("logout");
      location.replace("/");
    } catch {
      fail(tr("Connection lost. Reload before you try again."));
    } finally {
      wait(false);
    }
  }
  const pick = (m) => {
    choose(mode === m ? "" : m);
    fail("");
    finish(false);
  };
  return (
    <details className="recovery">
      <summary>
        <LockKeyhole size={17} />{" "}{tr("Password and account")}
      </summary>
      <div className="row wraprow">
        <button type="button" className="white" aria-pressed={mode === "password"} onClick={() => pick("password")}>
          {tr("Change password")}
        </button>
        <button type="button" className="white" aria-pressed={mode === "delete-account"} onClick={() => pick("delete-account")}>
          {tr("Delete account")}
        </button>
      </div>
      {done ? (
        <p role="status">
          {tr("Password changed. Other devices were signed out and your old recovery code no longer works. Create a new one below.")}
        </p>
      ) : (
        mode && (
          <form onSubmit={submit}>
            {mode === "password" ? (
              <p>{tr("This signs you out on other devices and cancels your recovery code.")}</p>
            ) : (
              <p className="tip">
                {tr("This permanently deletes your plan, logs, flashcards, uploaded files and any group you host. It cannot be undone. Download a backup first if you may want it later.")}
              </p>
            )}
            <SecretField key={"c" + attempt} name="current" label={tr("Current password")} />
            {mode === "password" && (
              <>
                <SecretField key={"n" + attempt} name="next" label={tr("New password")} complete="new-password" />
                <SecretField key={"r" + attempt} name="repeat" label={tr("Confirm new password")} complete="new-password" />
              </>
            )}
            {mode === "delete-account" && (
              <label className="check">
                <input type="checkbox" required />
                {tr("I understand that my account cannot be recovered")}
              </label>
            )}
            {error && <small role="alert">{error}</small>}
            <button className={mode === "password" ? "" : "danger"} disabled={busy || disabled}>
              {busy ? tr("Checking…") : mode === "password" ? tr("Change password") : tr("Delete my account")}
            </button>
          </form>
        )
      )}
    </details>
  );
}
// Ends the session on the server. True when it is over.
async function endSession(action, name) {
  const go = () => api(base + action, { method: "POST", stay: true });
  let r = await go();
  if (r.status === 401) {
    // Either the session is already over, or this page started offline without its key.
    const now = await (await fetch(base + "session", { cache: "no-store" })).json();
    if (now.username !== name) {
      if (action === "logoutAll") alert(tr("This session had already ended. To sign out your other devices, sign in again first."));
      return true;
    }
    bind(now.binding);
    r = await go();
  }
  return r.ok;
}
// settle: tries to save, true when nothing is left. leave: forgets the plan on this device.
export function Signout({ name, disabled, settle, leave, save }) {
  const [ask, set] = useState(null), [busy, wait] = useState(false);
  function exit() {
    leave();
    if (typeof BroadcastChannel !== "undefined")
      new BroadcastChannel("study-account").postMessage("logout");
    location.replace("/");
  }
  async function logout(action, sure) {
    if (action === "logoutAll" && !sure && !confirm(tr("Sign out on every device?"))) return;
    wait(true);
    try {
      if (!sure && !(await settle())) return set({ action, why: "unsaved" });
      if (!(await endSession(action, name))) throw Error();
      lock("");
      exit();
    } catch {
      set({ action, why: "server" });
    } finally {
      wait(false);
    }
  }
  return (
    <div className="accountBox">
      <strong>
        <LockKeyhole size={15} /> {name}
      </strong>
      <Security disabled={disabled} leave={leave} />
      <Recovery disabled={disabled} />
      {ask ? (
        <div className="tip" role="alert">
          <p>
            {ask.why === "unsaved"
              ? tr("Some changes are not saved online. If you sign out now, they are lost.")
              : tr("The server did not answer, so your account is still open on this device. You can lock the device now: your plan is removed from it, and signing out finishes when the connection is back.")}
          </p>
          <div className="row wraprow">
            <button type="button" onClick={save}>{tr("Download backup")}</button>
            <button type="button" className="danger" disabled={busy} onClick={() => ask.why === "unsaved" ? logout(ask.action, true) : lock(ask.action) ? exit() : alert(tr("This browser could not lock the device. Close every Study Alto tab and try again online."))}>
              {ask.why === "unsaved" ? tr("Sign out and lose them") : tr("Lock this device")}
            </button>
            {ask.why === "server" && <button type="button" className="white" disabled={busy} onClick={() => logout(ask.action, true)}>{tr("Retry")}</button>}
            <button type="button" className="white" onClick={() => set(null)}>{tr("Stay signed in")}</button>
          </div>
        </div>
      ) : (
        <div className="row">
          <button className="soft" disabled={busy} onClick={() => logout("logout")}>
            {busy ? tr("Checking…") : tr("Sign out")}
          </button>
          <button className="link" disabled={busy} onClick={() => logout("logoutAll")}>
            {tr("Sign out everywhere")}
          </button>
        </div>
      )}
    </div>
  );
}

const minutesText=n=>dur(n).trim()||tr("{0} min",0);
function MyWeek({p,today,update,log,message}){
 const now=new Date();
 const week=weekStats(p,today,now.getHours()*60+now.getMinutes());
 const label=d=>date(d).toLocaleDateString(locale(),{day:"numeric",month:"short"});
 const [editing,setDay]=useState(today);
 const day=editing>=week.start&&editing<=today?editing:today;
 const days=Array.from({length:7},(_,i)=>add(week.start,i)).filter(d=>d<=today);
 return <section className="myWeek">
 <div className="row between"><div><small className="eyebrow">{tr("Only you · {0} – {1}", label(week.start), label(week.end))}</small><h2>{tr("Your week")}</h2></div><button onClick={log}>{tr("Log study")}</button></div>
 <div className="weeklyTotals">{[[tr("Studied"),week.logged],[tr("Unlogged"),week.unlogged],[tr("Time lost"),week.lost]].map(([name,n])=><div key={name}><small>{name}</small><strong>{minutesText(n)}</strong></div>)}</div>
 <h3>{tr("Revision by subject")}</h3>
 {week.subjects.length?week.subjects.map(({id,n,name},i)=><div className="subjectRank" key={id}><span>{i+1}</span><div><div className="row between"><b>{tr(name)}</b><span>{minutesText(n)} · {Math.round(n/week.logged*100)}%</span></div><div className="bar"><i style={{width:100*n/week.logged+"%"}} /></div></div></div>):<p>{tr("Log your first study session to see your subjects ranked by time.")}</p>}
 <small className="block">{tr("Unlogged time is the gap between completed time slots and minutes logged for the same subject and day. Breaks and future sessions are excluded.")}</small>
 <details><summary>{tr("Record time lost to distractions")}</summary>
 <p>{tr("Enter your estimate for the whole day. Only you can see this. Saving replaces your previous estimate.")}</p>
 <form className="lostForm" onSubmit={e=>{e.preventDefault();const n=Number(new FormData(e.currentTarget).get("lost"));update({lostMinutes:{...p.lostMinutes,[day]:n}});message(tr("Time estimate updated"))}}>
 <label>{tr("Day")}<select value={day} onChange={e=>setDay(e.target.value)}>{days.map(d=><option key={d} value={d}>{d===today?tr("Today"):label(d)}</option>)}</select></label>
 <label>{tr("Minutes")}<input required type="number" min="0" max="1440" key={day} name="lost" defaultValue={p.lostMinutes?.[day]||0}/></label><button>{tr("Save")}</button></form>
 </details></section>;
}
export function Friends({message,p,today,update,log,study}) {
  const [weekly,toggle]=useState(true);
  const [data, set] = useState(null),
    [error, fail] = useState(""),
    [mode, choose] = useState("create"),
    [busy, wait] = useState(false);
  const sharing=data?.rows?.some(r=>r.alias===data.alias&&typeof r.minutes==="number");
  const ranked=weekly?(data?.rows||[]).filter(r=>typeof r.minutes==="number").sort((a,b)=>b.minutes-a.minutes||a.alias.localeCompare(b.alias)):(data?.rows||[]);
  const measure=r=>weekly?r.minutes:r.score;
  async function refresh(change) {
    wait(true);
    fail("");
    const action =
      change?.mode === "leave" && data?.invite ? "close" : change?.mode || "refresh";
    try {
      const res = await api(
        base + "friends",
        change ? { method: "POST", body: JSON.stringify(change) } : {},
      );
      if (!res.ok) return fail(friendsError(action, res.status));
      set(await res.json());
    } catch {
      fail(friendsError(action));
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    refresh();
    const id = setInterval(() => !document.hidden && refresh(), 60000);
    return () => clearInterval(id);
  }, []);
  const inside = (data?.rows || []).filter((r) => r.focus);
  return (
    <>
      <div className="title row between">
        <div>
          <h1>{tr("Friends")}</h1>
          <p>{tr("See your week and compare study time with friends.")}</p>
        </div>
        <button className="white" disabled={busy} onClick={() => refresh()}>
          <RefreshCw />
          {tr("Refresh")}
        </button>
      </div>
      <MyWeek p={p} today={today} update={update} log={log} message={message}/>
      {error && (
        <p className="tip" role="alert">
          {error}
        </p>
      )}
      {data && (
        <div className="grid">
          <section>
            {data.rows ? (
              <>
                <h2>{tr("Study room")}</h2>
                {inside.length ? (
                  <ul className="room">
                    {inside.map((r) => (
                      <li key={r.alias}><strong>{r.alias}{r.alias === data.alias ? " · " + tr("You") : ""}</strong> <small>{tr("in focus · {0} min left", r.focus)}</small></li>
                    ))}
                  </ul>
                ) : (
                  <p>{tr("Nobody is in focus right now. Start, and your group can join you.")}</p>
                )}
                <label className="shareWeekly"><input type="checkbox" checked={!!p.room} onChange={(e) => { const on = e.target.checked; update({ room: on }); if (!on) refresh({ mode: "focus", minutes: 0 }); }} />{tr("Show my group when my focus timer is running")}</label>
                <button onClick={study}>{tr("Study together now")}</button>
                <small className="block">{tr("The room is silent: only your nickname and the minutes left are visible.")}</small>
                <hr />
                <h2>{tr("Leaderboard")}</h2>
                <small>{tr("{0} of 30 group places filled", data.rows.length)}</small>
                <div className="weekTabs">{[tr("This week"),tr("Programme")].map((name,i)=><button key={name} aria-pressed={weekly===(i===0)} className={weekly===(i===0)?"":"white"} onClick={()=>toggle(i===0)}>{name}</button>)}</div>
                {weekly&&<><p>{tr("Study minutes since Monday · Morocco time")}</p>
                <label className="shareWeekly"><input type="checkbox" checked={!!sharing} disabled={busy} onChange={e=>refresh({mode:"shareTime",enabled:e.target.checked})}/>{tr("Share my weekly study total with this group")}</label>
                {!ranked.length&&<p>{tr("No one has shared their weekly time yet.")}</p>}</>}
                {ranked.map(r=><div className="standing weeklyStanding" key={r.alias}>
                <span>{ranked.findIndex(x=>measure(x)===measure(r))+1}</span>
                <div><strong>{r.alias}{r.alias===data.alias?" · "+tr("You"):""}</strong><div className="bar"><i style={{width:100*measure(r)/(weekly?(ranked[0].minutes||1):100)+"%"}}/></div></div>
                <b>{weekly?minutesText(r.minutes):r.score+"%"}</b></div>)}
                <button
                  className="soft"
                  disabled={busy}
                  onClick={() =>
                    confirm(
                      data.invite
                        ? tr("Close the group for everyone?")
                        : tr("Stop sharing and leave the group?"),
                    ) && refresh({ mode: "leave" })
                  }
                >
                  {data.invite ? tr("Close group") : tr("Leave group")}
                </button>
              </>
            ) : (
              <>
                <h2>{tr("Study group")}</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    refresh({
                      mode,
                      ...Object.fromEntries(new FormData(e.currentTarget)),
                    });
                  }}
                >
                  <label>
                    {tr("Action")}
                    <select
                      value={mode}
                      onChange={(e) => choose(e.target.value)}
                    >
                      <option value="create">{tr("Create a group")}</option>
                      <option value="join">{tr("Join with a code")}</option>
                    </select>
                  </label>
                  <small>{tr("Each group can have up to 30 members.")}</small>
                  {mode === "join" && (
                    <label>
                      {tr("Invitation code")}
                      <input
                        name="invite"
                        autoComplete="off"
                        required
                        pattern="[a-f0-9]{32}"
                      />
                    </label>
                  )}
                  <label>
                    {tr("Group nickname")}
                    <input
                      name="alias"
                      placeholder={tr("Choose a nickname")}
                      required
                      minLength={2}
                      maxLength={24}
                    />
                  </label>
                  <small>
                    {tr("Anyone with the code can join and see your nickname and rounded progress. Avoid using your login name.")}
                  </small>
                  <button disabled={busy}>
                    {mode === "create" ? tr("Create group & share progress") : tr("Join group & share progress")}
                  </button>
                </form>
              </>
            )}
          </section>
          <section>
            {data.invite && (
              <>
                <h2>{tr("Invite friends")}</h2>
                <p>{tr("Share this code privately. Anyone with it can join.")}</p>
                <label>
                  {tr("Invitation code")}
                  <input
                    readOnly
                    value={data.invite}
                    onFocus={(e) => e.target.select()}
                  />
                </label>
                <button
                  className="soft"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(data.invite);
                      message(tr("Code copied"));
                    } catch {
                      message(tr("Select the code and copy it manually"));
                    }
                  }}
                >
                  <Copy />
                  {tr("Copy code")}
                </button>
              </>
            )}
            <h2>{tr("What friends see")}</h2>
            <p>
              {tr("Group members see your nickname and overall progress. Weekly minutes are optional. Subjects, time lost, unlogged time, grades and notes stay private.")}
            </p>
            <p>
              {tr("Scores are self-reported. Each person can edit their programme. Refresh to see the latest totals.")}
            </p>
          </section>
        </div>
      )}
    </>
  );
}
