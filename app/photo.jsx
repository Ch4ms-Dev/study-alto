"use client";
import { tr } from "./i18n.mjs";
import React, { useEffect, useRef, useState } from "react";
import { Camera, X } from "lucide-react";
import { evenLight } from "./light.mjs";

let reader;
// Text recognition runs in this browser from files on our own site.
async function read(image, progress) {
  if (!reader) {
    const load = (async () => {
      const { default: T } = await import(/* @vite-ignore */ new URL("/ocr/tesseract.mjs", location.href).href);
      const at = location.origin + "/ocr";
      const w = await T.createWorker(["fra", "ara"], 1, { workerPath: at + "/worker.js", workerBlobURL: false, corePath: at + "/core.js", langPath: at });
      await w.setParameters({ user_defined_dpi: "250" });
      return w;
    })();
    load.catch(() => (reader = null));
    reader = load;
  }
  const w = await reader;
  progress();
  return (await w.recognize(image, { rotateAuto: true })).data;
}
// Phone photos are large: a smaller copy is faster and reads just as well.
async function shrink(file) {
  const img = await createImageBitmap(file);
  const k = Math.min(1, 2000 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k);
  c.height = Math.round(img.height * k);
  const x = c.getContext("2d", { willReadFrequently: true });
  x.drawImage(img, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height);
  evenLight(d.data, c.width, c.height);
  x.putImageData(d, 0, 0);
  img.close();
  return c;
}
export const clean = (t) => t.replace(/[ \t]+/g, " ").replace(/ ?\n ?/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
export default function Photo({ disabled, onText, compact }) {
  const [url, show] = useState(""), [state, say] = useState(""), [weak, doubt] = useState(false);
  const link = useRef(""), turn = useRef(0);
  const drop = () => {
    turn.current++;
    URL.revokeObjectURL(link.current);
    link.current = "";
    show("");
    say("");
    doubt(false);
  };
  useEffect(() => () => { turn.current++; URL.revokeObjectURL(link.current); }, []);
  async function take(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    drop();
    const mine = turn.current;
    show((link.current = URL.createObjectURL(file)));
    say(tr("Preparing the reader. The first time takes a little longer…"));
    try {
      const data = await read(await shrink(file), () => mine === turn.current && say(tr("Reading your photo…")));
      if (mine !== turn.current) return;
      const text = clean(data.text);
      if (!text) return say(tr("No printed text found. Take a sharper photo, or type the question."));
      doubt(data.confidence < 70);
      say(tr("Text added below. Check it, formulas are often misread."));
      onText(text.slice(0, 1200));
    } catch {
      if (mine === turn.current) say(tr("This photo couldn’t be read. Try another one, or type the question."));
    }
  }
  return (
    <div className="photo">
      <label className={"soft photoPick" + (disabled ? " off" : "")} title={compact ? tr("Photo of an exercise") : undefined}>
        <Camera />
        {!compact && (url ? tr("Another photo") : tr("Photo of an exercise"))}
        <input type="file" accept="image/*" aria-label={compact ? tr("Photo of an exercise") : undefined} disabled={disabled} onChange={take} />
      </label>
      {url && (
        <figure>
          <img src={url} alt={tr("Your photo")} />
          <button type="button" className="icon" aria-label={tr("Remove photo")} title={tr("Remove photo")} onClick={drop}><X /></button>
        </figure>
      )}
      {state && <small role="status" className="block">{state}{weak && " " + tr("This photo was hard to read.")}</small>}
      {!url && !compact && <small className="block">{tr("Printed text only. The photo stays on your device.")}</small>}
    </div>
  );
}
