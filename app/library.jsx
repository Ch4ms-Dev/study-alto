import { tr } from "./i18n.mjs";
import { api as request } from "./client";
import React, { useState as state, useRef, useEffect } from "react";
import {
  ImagePlus,
  Upload,
  Folder,
  FileText,
  Download,
  Trash2,
  Search,
  BookOpen,
  Files,
} from "lucide-react";
import { uid } from "./engine.mjs";
const api = "/api/store?file=";
const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim();
const stop = new Set(
  "a le la un une les dans en du je de pour ou qui que est ce quoi ne comment quel quels quelle quelles sont explique expliquer mon par avec and for the is how what which where when why does can you tell explain are about from this that with des why pourquoi donner definition une mon mes notes cours moi".split(
    " ",
  ),
);
const words = (t) => [
  ...new Set(
    norm(t)
      .split(" ")
      .filter((x) => x.length > 1 && !stop.has(x))
      .map((x) => (x.length > 4 ? x.replace(/s$/, "") : x)),
  ),
];
const tags = {
  pc: "physique chimie physics chemistry newton ondes radioactivité tension dipôle cinétique force vitesse atome électrolyse acide titrage oscillateur circuit mécanique projectile pH RLC RC",
  svt: "svt biologie géologie respiration ADN ATP mutation mitose chromosome gène plaques génétique cellule protéine géologique déchet muscle",
  math: "math maths mathématiques mathématique dérivée fonction intégrale logarithme convergence continuité probabilité exponentielle probabilités complexe géométrie suite limite équation tangent asymptote",
  english: "english grammar tense vocabulary gerund idiom",
  french: "français roman narrateur théâtre poésie",
  islam: "الإسلامية التربية القرآن",
  philosophy: "الفلسفة فلسفة philosophie",
  arabic: "العربية الأدب نصوص",
};
function detect(p, name, text) {
  const a = new Set(words(name)),
    b = new Set(words(text.slice(0, 20000)));
  const scores = p.subjects
    .map((s) => {
      const kw = words(s.name + " " + (tags[s.id] || ""));
      let n = kw.reduce((m, k) => m + (a.has(k) ? 12 : b.has(k) ? 2 : 0), 0);
      for (const l of s.lessons) {
        let tokens = words(l.name).filter((t) => t.length >= 4);
        if (tokens.length && tokens.every((t) => a.has(t) || b.has(t))) n += 4;
      }
      return [s.id, n];
    })
    .sort((a, b) => b[1] - a[1]);
  return scores[0][1] && scores[0][1] > (scores[1]?.[1] || 0)
    ? scores[0][0]
    : "";
}
async function read(file) {
  if (/\.pdf$/i.test(file.name)) {
    const pdf = await import(
      /* @vite-ignore */ new URL("/pdf.min.mjs", location.href).href
    );
    pdf.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
    const doc = await pdf.getDocument({
      data: await file.arrayBuffer(),
      isEvalSupported: false,
    }).promise;
    let content = "";
    try {
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i),
          body = await page.getTextContent();
        content += body.items.map((x) => x.str || "").join(" ") + "\n\n";
        page.cleanup();
      }
    } finally {
      await doc.destroy();
    }
    return content;
  }
  if (/\.docx$/i.test(file.name)) {
    if (!window.mammoth)
      await new Promise((ok, no) => {
        let s = document.createElement("script");
        s.src = "/docx.js";
        s.onload = ok;
        s.onerror = no;
        document.head.appendChild(s);
      });
    return (
      await window.mammoth.extractRawText({
        arrayBuffer: await file.arrayBuffer(),
      })
    ).value;
  }
  return file.text();
}
async function call(key, opts) {
  const r = await request(api + key, opts);
  if (r.status===507) throw Error(tr("File storage is full. Remove unused files and try again."));
  if (!r.ok) throw Error(tr("Storage unavailable. Try again."));
  return r;
}
export function answer(files, q) {
  const terms = words(q).filter(
    (t) =>
      ![
        "se",
        "on",
        "il",
        "elle",
        "au",
        "aux",
        "sur",
        "es",
        "fait",
        "peux",
        "tu",
        "donne",
        "peut",
        "mes",
        "leur",
        "nos",
        "son",
        "sa",
        "ses",
        "have",
        "do",
        "could",
        "would",
        "please",
        "my",
        "me",
        "to",
        "of",
        "in",
      ].includes(t),
  );
  if (!terms.length) return [];
  const ranked = [];
  for (const f of files) {
    const sentences = f.text
      .split(/(?<=[.!?؟])\s+|\n+/u)
      .flatMap((t) => t.match(/.{1,480}(?:\s|$)|.{1,480}/gu) || []);
    for (let i = 0; i < sentences.length; i++) {
      const sentence = sentences[i];
      const tokens = new Set(words(sentence));
      const score = terms.filter((x) => tokens.has(x)).length;
      if (score >= Math.max(1, Math.ceil(terms.length * 0.65)))
        ranked.push({
          score: score + (norm(sentence).includes(norm(q)) ? 0.5 : 0),
          name: f.name,
          quote: sentence.trim(),
        });
    }
  }
  const best = [];
  for (const r of ranked.sort((a, b) => b.score - a.score)) {
    if (!best.some((x) => x.quote.includes(r.quote))) best.push(r);
    if (best.length === 3) break;
  }
  return best;
}
export default function Library({
  p,
  current,
  subOpts,
  sub,
  update,
  message,
  tutor,
}) {
  const pictures = useRef();
  const [captions, caption] = state({});
  const photo = (f) => /\.(png|jpe?g|gif|webp)$/i.test(f.name);

  const [folder, choose] = state("*"),
    [busy, wait] = state(""),
    [problem, err] = state(""),
    [answers, show] = state(null),
    [draft, view] = state(""),
    [queue, review] = state([]),
    [skipped, setSkipped] = state(0),
    [question, ask] = state("");
  const [live, setLive] = state(null);
  const upload = useRef(),
    drive = useRef();
  const files = p.files.filter((f) => folder === "*" || f.sub === folder);
  const folders = [
    ["*", tr("All notes")],
    ...p.subjects.map((s) => [s.id, tr(s.name)]),
    ["", tr("Unsorted")],
  ];
  async function run(label, fn) {
    if (busy) return;
    wait(label);
    err("");
    try {
      await fn();
    } catch (e) {
      err(e.message);
    } finally {
      wait("");
    }
  }
  function reset() {
    show(null);
    view("");
  }
  function prepare(e) {
    const batch = [...e.target.files].filter(
      (f) => /\.(txt|md|pdf|docx)$/i.test(f.name) || photo(f),
    );
    const unsupported = e.target.files.length - batch.length;
    e.target.value = "";
    if (!batch.length)
      return err(tr("Choose PDF, DOCX, TXT, Markdown, JPEG, PNG, WebP or GIF files."));
    if (
      batch.length > 50 ||
      batch.some((f) => f.size > 25000000)
    )
      return err(tr("Select 1–50 supported documents up to 25 MB each."));
    caption({});
    setSkipped(unsupported);
    review(batch);
    err("");
  }
  function importNotes() {
    run(tr("Reading documents…"), async () => {
      reset();
      for (const f of queue) {
        wait(tr("Importing {0}", f.name));
        const id = uid();
        const isPhoto = photo(f);
        let text = "";
        if (isPhoto) {
          const img = await createImageBitmap(f).catch(() => null);
          if (!img)
            throw Error(
              tr("Cannot open {0}. Choose a JPEG, PNG, WebP or GIF image.", f.name),
            );
          img.close();
          text = (captions[queue.indexOf(f)] || "").trim();
        } else
          try {
            text = (await read(f)).trim();
          } catch {}
        const subject =
          (folder !== "*" && folder) || detect(current.current, f.name, text);
        const note = {
          id,
          name: f.name,
          sub: subject,
          readable: !!text,
          ...(isPhoto ? { photo: true, caption: text } : {}),
        };
        await call(id, { method: "POST", body: f });
        if (text) try {await call(id + ".txt", { method: "POST", body: text });}
          catch(e){await call(id,{method:"DELETE"}).catch(()=>{});throw e;}
        update({ files: [...current.current.files, note] });
        review((a) => a.filter((x) => x !== f));
        caption((prev) =>
          Object.fromEntries(
            Object.entries(prev).map(([k, v]) => [Number(k) - 1, v]),
          ),
        );
      }
      setLive(null);
      choose("*");
      message(tr("Notes organised"));
    });
  }
  async function openFolder() {
    try {
      const h = await window.showDirectoryPicker({ mode: "read" });
      setLive(h);
      show(null);
      err("");
    } catch (e) {
      if (e.name !== "AbortError")
        err(
          tr("This browser can’t open a live folder. Use Import folder to select copies instead."),
        );
    }
  }
  async function* walk(dir, path = "") {
    for await (const item of dir.values()) {
      if (item.kind === "directory") yield* walk(item, path + item.name + "/");
      else if (/\.(pdf|docx|txt|md)$/i.test(item.name))
        yield { item, path: path + item.name };
    }
  }
  function process(mode) {
    run(tr("Reading your library…"), async () => {
      const result = [];
      if (live && mode === "ask") {
        let n = 0,
          bytes = 0,
          skipped = 0;
        for await (const { item, path } of walk(live)) {
          const f = await item.getFile();
          if (++n > 50 || (bytes += f.size) > 100000000)
            throw Error(
              tr("Choose a smaller study folder with up to 50 documents and 100 MB of text-based files."),
            );
          if (f.size > 25000000) {
            skipped++;
            continue;
          }
          try {
            const text = await read(f);
            if (text.trim()) result.push({ name: path, text });
            else skipped++;
          } catch {
            skipped++;
          }
        }
        if (skipped) err(tr("{0} unreadable or oversized files skipped.", skipped));
      } else
        for (const f of files.filter((x) => x.readable))
          result.push({ ...f, text: await (await call(f.id + ".txt")).text() });
      if (!result.length)
        throw Error(tr("Add a text-based file first. Scans need a text layer."));
      if (mode === "ask") show(answer(result, question));
      else
        view(
          result
            .sort((a, b) => a.sub.localeCompare(b.sub))
            .map(
              (f) =>
                "# " +
                tr(sub(f.sub)?.name || tr("Unsorted")) +
                " · " +
                f.name +
                "\n\n" +
                f.text,
            )
            .join("\n\n─────────────\n\n"),
        );
    });
  }
  return (
    <>
      <div className="title row between">
        <div>
          <h1>{tr("Study library")}</h1>
          <p>{tr("Organise your notes and look up answers in your own material.")}</p>
        </div>
        <div className="row wraprow">
          <button
            disabled={!!busy}
            className="white"
            onClick={() => drive.current.click()}
          >
            <Folder />
            {tr("Import folder")}
          </button>
          <button
            className="white"
            disabled={!!busy}
            onClick={() => pictures.current.click()}
          >
            <ImagePlus />
            {tr("Add photo")}
          </button>
          <button disabled={!!busy} onClick={() => upload.current.click()}>
            <Upload />
            {tr("Upload notes")}
          </button>
        </div>
      </div>
      <input
        hidden
        type="file"
        multiple
        ref={pictures}
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={prepare}
      />
      <input
        type="file"
        ref={upload}
        multiple
        hidden
        accept=".pdf,.docx,.txt,.md,.png,.jpg,.jpeg,.webp,.gif"
        onChange={prepare}
      />
      <input
        type="file"
        ref={drive}
        hidden
        webkitdirectory=""
        multiple
        onChange={prepare}
      />
      <div className="split">
        <section className="subjects">
          <h2>{tr("Folders")}</h2>
          {folders.map(([id, n]) => (
            <button
              className={"item " + (folder === id ? "sel" : "")}
              key={id}
              onClick={() => {
                choose(id);
                setLive(null);
                reset();
              }}
            >
              <Folder />
              <span className="grow">{n}</span>
              {p.files.filter((f) => id === "*" || f.sub === id).length}
            </button>
          ))}
        </section>
        <div className="stack">
          {!!queue.length && (
            <section>
              <h2>{tr("Review import")}</h2>
              <p role="status">
                {tr("{0} ready to import", queue.length)}{skipped > 0 && " · " + tr("Skipped, unsupported format: {0}", skipped)}
              </p>
              <p>
                {tr("These files will be copied to your private planner and sorted by name and text unless you selected a subject folder. Photos use your caption for searches and tutor questions.")}
              </p>
              {queue.map((f, i) => (
                <div className="item" key={i}>
                  {photo(f) && <Photo file={f} />}
                  <div className="grow">
                    {f.name}
                    {photo(f) && (
                      <label>
                        {tr("Searchable caption")}
                        <textarea
                          maxLength="1000"
                          rows="2"
                          placeholder={tr("Subject, key formula or handwritten text")}
                          value={captions[i] || ""}
                          onChange={(e) =>
                            caption({ ...captions, [i]: e.target.value })
                          }
                        />
                      </label>
                    )}
                  </div>
                  <button
                    disabled={!!busy}
                    className="plain"
                    onClick={() => {
                      review(queue.filter((x) => x !== f));
                      caption(
                        Object.fromEntries(
                          Object.entries(captions)
                            .filter(([k]) => Number(k) !== i)
                            .map(([k, v]) => [
                              Number(k) > i ? Number(k) - 1 : k,
                              v,
                            ]),
                        ),
                      );
                    }}
                  >
                    {tr("Remove")}
                  </button>
                </div>
              ))}
              <button disabled={!!busy} onClick={importNotes}>
                {tr("Import files ({0})", queue.length)}
              </button>
            </section>
          )}
          {(busy || problem) && (
            <div className="tip" role="status">
              {busy || problem}
            </div>
          )}
          <section>
            <h2>
              <BookOpen />
              {tr("Ask my notes")}
            </h2>
            <p>
              {tr("Ask in the language of your notes. Answers quote matching passages with the file name.")}
            </p>
            {live ? (
              <div className="tip">
                {tr("Reading files directly from {0} on each question.", live.name)}
                <button
                  className="plain"
                  onClick={() => {
                    setLive(null);
                    reset();
                  }}
                >
                  {tr("Disconnect")}
                </button>
              </div>
            ) : (
              <div className="row between">
                <small>
                  {tr("Searching {0}", folders.find((a) => a[0] === folder)?.[1])}
                </small>
                {typeof window !== "undefined" &&
                  "showDirectoryPicker" in window && (
                    <button className="link" onClick={openFolder}>
                      <Folder />
                      {tr("Ask a Drive folder")}
                    </button>
                  )}
              </div>
            )}
            <small className="block" style={{ marginBottom: 13 }}>
              {tr("For live search, select a synced Google Drive folder in Chrome or Edge. Otherwise import copies with the buttons above.")}
            </small>
            <form
              className="row"
              onSubmit={(e) => {
                e.preventDefault();
                process("ask");
              }}
            >
              <input
                required
                placeholder={tr("Comment se forme l’ATP ?")}
                aria-label={tr("Your question")}
                value={question}
                onChange={(e) => {
                  ask(e.target.value);
                  show(null);
                }}
              />
              <button disabled={!!busy}>
                <Search />
                {tr("Ask")}
              </button>
            </form>
            {answers?.length > 0 && (
              <button
                className="link"
                onClick={() =>
                  tutor(
                    folder === "*" ? "" : folder,
                    "",
                    answers.map(({ name, quote }) => ({ name, quote })),
                  )
                }
              >
                {tr("Use these passages in AI coach")}
              </button>
            )}
            {answers &&
              (answers.length ? (
                answers.map((r, i) => (
                  <blockquote key={i} dir="auto">
                    {r.quote}
                    <small className="block">{r.name}</small>
                  </blockquote>
                ))
              ) : (
                <p>
                  {tr("No supporting passage found. Try a specific term or another folder.")}
                </p>
              ))}
          </section>
          <section>
            <div className="row between">
              <h2>{folders.find((a) => a[0] === folder)?.[1]}</h2>
              <button
                className="soft"
                disabled={!files.length || !!busy}
                onClick={() => process("compile")}
              >
                <Files />
                {tr("Compile notes")}
              </button>
            </div>
            {!files.length && (
              <p>
                {tr("Add a photo, PDF, DOCX, TXT or Markdown file up to 25 MB each. This site allows 30 MB per account including searchable text. Use Import folder to choose a folder synced by Google Drive for desktop, or upload files downloaded from Drive. Reimport changes manually.")}
              </p>
            )}
            {files.map((f) => (
              <div className="item file" key={f.id}>
                {f.photo ? <Photo note={f} /> : <FileText />}
                <div className="grow">
                  <b>{f.name}</b>
                  {f.photo && (
                    <>
                      <small className="block" dir="auto">
                        {f.caption ||
                          tr("Add a caption to include this photo in search and the tutor.")}
                      </small>
                      <details>
                        <summary>{tr("Edit caption")}</summary>
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const val = new FormData(e.target)
                              .get("caption")
                              .trim();
                            run(tr("Saving…"), async () => {
                              if (val)
                                await call(f.id + ".txt", {
                                  method: "POST",
                                  body: val,
                                });
                              else if (f.readable)
                                await call(f.id + ".txt", { method: "DELETE" });
                              update({
                                files: current.current.files.map((a) =>
                                  a.id !== f.id
                                    ? a
                                    : { ...f, caption: val, readable: !!val },
                                ),
                              });
                              reset();
                              message(tr("Caption saved"));
                            });
                          }}
                        >
                          <textarea
                            name="caption"
                            maxLength="1000"
                            defaultValue={f.caption}
                          />
                          <button disabled={!!busy}>{tr("Save caption")}</button>
                        </form>
                      </details>
                    </>
                  )}
                  {!f.photo && !f.readable && (
                    <small className="block">
                      {tr("No text extracted. Add a searchable copy for questions and compilation.")}
                    </small>
                  )}
                  <select
                    aria-label={tr("Folder for {0}", f.name)}
                    value={f.sub}
                    onChange={(e) => {
                      reset();
                      update({
                        files: p.files.map((x) =>
                          x.id === f.id ? { ...x, sub: e.target.value } : x,
                        ),
                      });
                    }}
                  >
                    <option value="">{tr("Unsorted")}</option>
                    {subOpts}
                  </select>
                </div>
                <button
                  className="icon"
                  aria-label={tr("Download")}
                  onClick={() =>
                    run(tr("Downloading…"), async () => {
                      const el = document.createElement("a");
                      el.href = URL.createObjectURL(
                        await (await call(f.id)).blob(),
                      );
                      el.download = f.name;
                      el.click();
                      setTimeout(() => URL.revokeObjectURL(el.href), 5000);
                    })
                  }
                >
                  <Download />
                </button>
                <button
                  className="icon"
                  aria-label={tr("Delete")}
                  disabled={!!busy}
                  onClick={() =>
                    confirm(tr("Delete this planner copy?")) &&
                    run(tr("Deleting…"), async () => {
                      await call(f.id, { method: "DELETE" });
                      update({
                        files: current.current.files.filter(
                          (x) => x.id !== f.id,
                        ),
                      });
                      reset();
                    })
                  }
                >
                  <Trash2 />
                </button>
              </div>
            ))}
            {draft && (
              <>
                <label>
                  {tr("Compiled searchable text")}
                  <textarea readOnly rows={12} value={draft} />
                </label>
                <button
                  onClick={() => {
                    const a = document.createElement("a");
                    a.href = URL.createObjectURL(
                      new Blob([draft], { type: "text/plain" }),
                    );
                    a.download = "Study-Alto-notes.txt";
                    a.click();
                    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
                  }}
                >
                  {tr("Download compilation")}
                </button>
              </>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
function Photo({ note, file }) {
  const [url, set] = state("");
  const ref = useRef();
  useEffect(() => {
    let active = true,
      object;
    async function load() {
      const blob = file || (await (await call(note.id)).blob());
      if (!active) return;
      const ext = (note || file).name.split(".").pop().toLowerCase();
      object = URL.createObjectURL(
        blob.slice(0, blob.size, "image/" + (ext === "jpg" ? "jpeg" : ext)),
      );
      set(object);
    }
    load().catch(() => set(""));
    return () => {
      active = false;
      if (object) URL.revokeObjectURL(object);
    };
  }, [note?.id, file]);
  return url ? (
    <>
      <button
        className="thumb"
        onClick={() => ref.current.showModal()}
        aria-label={tr("Open {0}", (note || file).name)}
      >
        <img src={url} alt="" />
      </button>
      <dialog ref={ref} className="photoModal">
        <button className="white" onClick={() => ref.current.close()}>
          {tr("Close")}
        </button>
        <img src={url} alt={note?.caption || (file || note).name} />
      </dialog>
    </>
  ) : (
    <ImagePlus />
  );
}
