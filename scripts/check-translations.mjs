// Finds the interface text that needs a French and an Arabic translation.
import { readFileSync, readdirSync } from "node:fs";
export const read = (id) => JSON.parse(readFileSync(new URL("../app/lang/" + id + ".json", import.meta.url)));
export function used() {
  const out = new Set(), app = new URL("../app/", import.meta.url);
  for (const f of readdirSync(app).filter((f) => /\.(jsx|mjs)$/.test(f) && f !== "i18n.mjs")) {
    const src = readFileSync(new URL(f, app), "utf8");
    for (const m of src.matchAll(/\btr\(\s*("(?:[^"\\]|\\.)*")/g)) out.add(JSON.parse(m[1]).trim());
    // Conditional and lookup keys such as tr(late ? "A" : "B").
    for (const m of src.matchAll(/\btr\(\s*(?!")[^;]*?\)/g))
      for (const s of m[0].matchAll(/"(?:[^"\\]|\\.)*\p{L}{3}(?:[^"\\]|\\.)*"/gu)) out.add(JSON.parse(s[0]).trim());
  }
  return out;
}
