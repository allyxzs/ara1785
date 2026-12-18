import { createServer } from "node:http";
import { compute, DEMO } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 17850;
export function makeServer() {
  return createServer((req, res) => {
    const url = req.url || "/";
    const json = (code:number, obj:any) => { res.writeHead(code, {"Content-Type":"application/json"}); res.end(JSON.stringify(obj)); };
    if (req.method === "GET" && url === "/") { res.writeHead(200, {"Content-Type":"text/html; charset=utf-8"}); res.end(PAGE); return; }
    if (req.method === "GET" && url === "/api/health") return json(200, {ok:true, agente:"ara1785", porta:PORT});
    if (req.method === "GET" && url === "/api/demo") return json(200, compute(DEMO));
    if (req.method === "POST" && url === "/api/explore") {
      let body = ""; req.on("data", c => body += c);
      req.on("end", () => { try { json(200, compute(JSON.parse(body || "{}"))); }
        catch (e:any) { json(400, {error:String(e?.message || e)}); } });
      return;
    }
    json(404, {error:"not found"});
  });
}
export function serve() {
  makeServer().listen(PORT, "127.0.0.1", () => console.log(`ARA 1785 on http://127.0.0.1:${PORT}`));
}
