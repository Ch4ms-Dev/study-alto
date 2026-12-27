// Collects the few phrases the signed-out pages use, for app/lang/front.json.
// Run after changing welcome.jsx, account.jsx or a translation. A test checks it.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const read = (f) => readFileSync(new URL("../app/" + f, import.meta.url), "utf8");
export function frontWords() {
  const source = read("welcome.jsx") + read("ui.jsx") + read("account.jsx").split("function Recovery(")[0];
  const used = new Set([...source.matchAll(/"((?:[^"\\\n]|\\.)*)"/g)].map((m) => m[1].trim()));
  const pick = (d) => Object.fromEntries(Object.entries(d).filter(([k]) => used.has(k)));
  return { fr: pick(JSON.parse(read("lang/fr.json"))), ar: pick(JSON.parse(read("lang/ar.json"))) };
}
if (import.meta.url === pathToFileURL(process.argv[1] || "").href)
  writeFileSync(new URL("../app/lang/front.json", import.meta.url), JSON.stringify(frontWords(), null, 1) + "\n");
