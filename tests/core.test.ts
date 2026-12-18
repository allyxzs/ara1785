import { test } from "node:test";
import assert from "node:assert/strict";
import { compute, DEMO, graficoSvg } from "../src/core.ts";
test("demo computes stats, bars, items, notes", () => {
  const r = compute(DEMO);
  assert.equal(r.stats.length, 4); assert.ok(r.bars.length >= 1);
  assert.ok(r.items.length >= 1); assert.ok(r.notes.length >= 1);
  for (const b of r.bars) assert.ok(b.pct >= 0 && b.pct <= 100);
});
test("invalid input throws", () => {
  assert.throws(() => compute({...DEMO, ...{"from": 2030, "to": 2020}}));
});
test("grafico is deterministic svg", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().startsWith("<svg"));
});
