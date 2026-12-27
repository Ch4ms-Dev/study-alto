"use client";
import React from "react";
import { tr } from "./i18n.mjs";
import { cours } from "./cours.mjs";
import { Formula } from "./formula";

const label = { def: () => tr("Definition"), rule: () => tr("Remember"), example: () => tr("Example"), tip: () => tr("Tip"), trap: () => tr("Watch out") };
// The full lesson, one section at a time so a phone never shows a wall of text.
export default function Cours({ id }) {
  const sections = [];
  for (const x of cours[id] || []) x.kind === "title" ? sections.push({ name: x.text, lines: [] }) : sections.at(-1).lines.push(x);
  if (!sections.length) return null;
  return (
    <section className="cours">
      <h2>{tr("The full lesson")}</h2>
      {sections.map((s, i) => (
        <details key={s.name} open={!i}>
          <summary lang="fr"><Formula text={s.name} /></summary>
          {s.lines.map((x) => (
            <div key={x.text} className={x.kind}>
              {label[x.kind] && <b>{label[x.kind]()}</b>}
              <div lang="fr" dir="ltr"><Formula text={x.text} /></div>
            </div>
          ))}
        </details>
      ))}
    </section>
  );
}
