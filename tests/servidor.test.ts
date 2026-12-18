import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";
test("health, demo, main POST and 400", async () => {
  const srv = makeServer();
  await new Promise<void>(r => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as any).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, {ok:true, agente:"ara1785", porta:17850});
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.equal(demo.stats.length, 4);
    const ok = await fetch(`http://127.0.0.1:${port}/api/explore`, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({"from": 1896, "to": 2028, "season": "all"})});
    assert.equal(ok.status, 200);
    const bad = await fetch(`http://127.0.0.1:${port}/api/explore`, {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({"from": 2030, "to": 2020})});
    assert.equal(bad.status, 400);
    const home = await (await fetch(`http://127.0.0.1:${port}/`)).text();
    assert.ok(home.includes("ARA 1785"));
  } finally { srv.close(); }
});
