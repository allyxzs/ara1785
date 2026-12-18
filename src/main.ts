import { readFileSync, writeFileSync } from "node:fs";
import { compute, DEMO, graficoSvg, LABELS, SLOGANS, type Result } from "./core.ts";
import { serve } from "./servidor.ts";
function format(r:Result, lang:string): string {
  const lines = [`ARA 1785 ${SLOGANS[lang] || SLOGANS.en}`];
  for (const m of r.stats) lines.push(`${LABELS[m.k] || m.k}: ${m.v}`);
  for (const i of r.items) lines.push(`- ${i.title} (${i.tag}) — ${i.sub}`);
  for (const note of r.notes) lines.push(`* ${LABELS[note] || note}`);
  return lines.join("\n");
}
const args = process.argv.slice(2);
let lang = "en";
const li = args.indexOf("--lang");
if (li >= 0) { lang = args[li+1] || "en"; args.splice(li, 2); }
const cmd = args[0] || "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1785 1.0.0");
  else if (cmd === "demo") console.log(format(compute(DEMO), lang));
  else if (cmd === "explore") {
    if (!args[1]) { console.error("usage: ara1785 explore <file.json>"); process.exit(2); }
    console.log(format(compute(JSON.parse(readFileSync(args[1], "utf8"))), lang));
  }
  else if (cmd === "grafico") { if (args[1]) writeFileSync(args[1], graficoSvg()); else process.stdout.write(graficoSvg()); }
  else if (cmd === "serve") serve();
  else { console.error(`unknown command: ${cmd} (demo|explore|grafico|serve|--version)`); process.exit(2); }
} catch (e:any) { console.error("error: " + String(e?.message || e)); process.exit(2); }
