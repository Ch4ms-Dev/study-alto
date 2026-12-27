import test from "node:test";
import assert from "node:assert/strict";
import { quadraticCheck } from "../app/quadratic.mjs";

test("textbook cases are exact", () => {
  assert.match(quadraticCheck("x^2-5x+6=0", "French"), /x₁ = 2\nx₂ = 3/);
  assert.match(quadraticCheck("z² - 2z + 4 = 0", "French"), /z₁ = 1 - i√3\nz₂ = 1 \+ i√3/);
  assert.match(quadraticCheck("Résoudre : z²-8z+41=0", "French"), /z₁ = 4 - 5i\nz₂ = 4 \+ 5i/);
  assert.match(quadraticCheck("2x²+2x+5=0", "English"), /\(-1 - 3i\)\/2/);
  assert.match(quadraticCheck("4x^2-4x+1=0", "French"), /x = 1\/2/);
  assert.match(quadraticCheck("x^2-2=0", "French"), /x₁ = -√2\nx₂ = √2/);
  for (const bad of ["x^2+y=0", "x^2-5x+6=1", "0x^2+1=0", "explain x^2", "alert(1)"])
    assert.equal(quadraticCheck(bad, "French"), "");
});

test("every printed root satisfies its equation", () => {
  const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
  const value = (text) => {
    const [, top, den] = text.match(/^\((.*)\)\/(\d+)$/) || [, text, 1];
    let re = 0, im = 0;
    for (const t of top.replace(/ - /g, " + -").split(" + ")) {
      const [, sign, n, i, root, frac] = t.match(/^(-?)(\d*)(i?)(?:√(\d+))?(?:\/(\d+))?$/);
      const x = (sign ? -1 : 1) * (n === "" ? 1 : Number(n)) * Math.sqrt(root || 1) / (frac || 1);
      if (i) im += x;
      else re += x;
    }
    return [re / den, im / den];
  };
  for (let a = -5; a <= 5; a++)
    for (let b = -9; b <= 9; b++)
      for (let c = -9; c <= 9; c++) {
        if (!a) continue;
        const eq = `${a}x^2${b < 0 ? "" : "+"}${b}x${c < 0 ? "" : "+"}${c}=0`;
        const roots = [...quadraticCheck(eq, "French").matchAll(/^x[₁₂]? = (.*)$/gm)];
        assert.ok(roots.length, eq);
        for (const [, r] of roots) {
          const z = value(r), zz = mul(z, z);
          const res = [a * zz[0] + b * z[0] + c, a * zz[1] + b * z[1]];
          assert.ok(Math.hypot(...res) < 1e-7, eq + " " + r);
        }
      }
});
