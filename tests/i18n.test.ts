import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";
test("page has trilingual selector, localStorage, equal dictionaries", () => {
  assert.ok(PAGE.includes('data-lang="en"') && PAGE.includes('data-lang="pt"') && PAGE.includes('data-lang="es"'));
  assert.ok(PAGE.includes("localStorage"));
  const m = PAGE.match(/const I18N = (\{.*\});\nconst FIELDS/s);
  assert.ok(m); const dict = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(dict.pt).sort(), Object.keys(dict.en).sort());
  assert.deepEqual(Object.keys(dict.es).sort(), Object.keys(dict.en).sort());
});
test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    assert.ok(existsSync(f), f);
    const txt = readFileSync(f, "utf8");
    assert.ok(txt.includes("README.pt-BR.md") && txt.includes("README.es.md"));
  }
});
