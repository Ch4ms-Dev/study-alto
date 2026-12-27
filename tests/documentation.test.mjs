import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
test("local links and screenshots in contributor documentation resolve", () => {
  for (const dir of [root, new URL("docs/", root), new URL(".github/", root)]) {
    for (const name of readdirSync(dir).filter(n => n.endsWith(".md"))) {
      const file = new URL(name, dir);
      const text = readFileSync(file, "utf8");
      for (const [, href] of text.matchAll(/\]\(([^\s)]+)\)/g)) {
        if (/^(https?:|mailto:|#)/i.test(href)) continue;
        const target = new URL(href, file);
        assert.ok(target.href.startsWith(root.href), name + " links outside repository");
        assert.ok(existsSync(fileURLToPath(target)), name + " missing " + href);
      }
    }
  }
});
