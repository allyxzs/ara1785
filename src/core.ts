// ARA 1785 Olympic Games Explorer — core logic (pure, testable).

export interface Result { stats:{k:string,v:string}[]; bars:{k:string,pct:number,v:string}[]; items:{title:string,sub:string,tag:string}[]; notes:string[] }
// [year, city, season, sports approx]
const ED:[number,string,string,number][]=[
 [1896,"Athens","summer",9],[1900,"Paris","summer",19],[1912,"Stockholm","summer",14],[1924,"Paris","summer",17],
 [1924,"Chamonix","winter",6],[1936,"Berlin","summer",19],[1948,"London","summer",17],[1960,"Rome","summer",17],
 [1964,"Tokyo","summer",19],[1968,"Mexico City","summer",18],[1972,"Munich","summer",21],[1980,"Moscow","summer",21],
 [1984,"Los Angeles","summer",21],[1988,"Seoul","summer",23],[1992,"Barcelona","summer",25],[1994,"Lillehammer","winter",6],
 [1996,"Atlanta","summer",26],[2000,"Sydney","summer",28],[2004,"Athens","summer",28],[2008,"Beijing","summer",28],
 [2012,"London","summer",26],[2014,"Sochi","winter",7],[2016,"Rio de Janeiro","summer",28],[2020,"Tokyo (held 2021)","summer",33],
 [2022,"Beijing","winter",7],[2024,"Paris","summer",32],[2026,"Milano Cortina","winter",8],[2028,"Los Angeles","summer",36]];
export const DEMO={from:1896,to:2028,season:"all"};
export function compute(inp:any):Result{
 const from=Number(inp?.from),to=Number(inp?.to),season=String(inp?.season??"all");
 if(!Number.isFinite(from)||!Number.isFinite(to)||from>to) throw new Error("from must be <= to");
 if(!["all","summer","winter"].includes(season)) throw new Error("season must be all|summer|winter");
 const rows=ED.filter(e=>e[0]>=from&&e[0]<=to&&(season==="all"||e[2]===season));
 const summer=rows.filter(e=>e[2]==="summer").length,winter=rows.length-summer;
 const avg=rows.length?rows.reduce((s,e)=>s+e[3],0)/rows.length:0;
 const notes:string[]=[];
 if(!rows.length)notes.push("empty"); else { notes.push("growth"); if(to>2024)notes.push("future"); }
 const last=rows.slice(-6);
 return {stats:[{k:"editions",v:`${rows.length}`},{k:"summer",v:`${summer}`},{k:"winter",v:`${winter}`},{k:"avgsports",v:avg.toFixed(1)}],
  bars:last.map(e=>({k:"growth",pct:Math.round(e[3]/36*100),v:`${e[0]} ${e[1]} · ${e[3]}`})),
  items:rows.map(e=>({title:`${e[0]} ${e[1]}`,sub:`~${e[3]} sports`,tag:e[2]})),notes};
}

export const LABELS: Record<string,string> = {"editions": "Editions", "summer": "Summer", "winter": "Winter", "avgsports": "Avg sports ≈", "growth": "The programme grew from 9 sports in 1896 to about 32 in Paris 2024.", "future": "Editions after 2024 in this atlas are planned future Games.", "empty": "No editions in that range — widen the years."};
export const SLOGANS: Record<string,string> = {en:"Five rings, one timeline: editions, host cities and sports across the Games.",pt:"Cinco anéis, uma linha do tempo: edições, cidades-sede e modalidades dos Jogos.",es:"Cinco anillos, una línea de tiempo: ediciones, ciudades sede y deportes de los Juegos."};
export function graficoSvg(): string {
  const r = compute(DEMO); const W = 880, rowH = 44, H = 96 + r.bars.length * rowH;
  const esc = (x:string) => x.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="sans-serif">`;
  out += `<rect width="${W}" height="${H}" fill="#061410"/>`;
  out += `<text x="36" y="46" font-size="26" font-weight="800" fill="#ecfdf5">ARA 1785 — ${esc("Olympic Games Explorer")}</text>`;
  r.bars.forEach((b,i) => {
    const y = 76 + i * rowH, w = Math.max(4, Math.min(100,b.pct)) / 100 * 480;
    const lab = b.v.includes("·") ? b.v : (LABELS[b.k] || b.k) + " · " + b.v;
    out += `<text x="36" y="${y+20}" font-size="16" fill="#9fc7b4">${esc(lab)}</text>`;
    out += `<rect x="36" y="${y+26}" width="480" height="12" rx="6" fill="#ffffff22"/>`;
    out += `<rect x="36" y="${y+26}" width="${w.toFixed(1)}" height="12" rx="6" fill="#34d399"/>`;
    out += `<text x="532" y="${y+38}" font-size="16" font-weight="700" fill="#34d399">${b.pct}%</text>`;
  });
  return out + "</svg>\n";
}
