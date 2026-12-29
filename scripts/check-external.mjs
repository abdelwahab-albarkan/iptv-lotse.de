// Prüft alle externen Links der gebauten Website. Aufruf: npm run build && npm run check && npm run check:links
// 403/429 heißt oft nur, dass die Seite automatische Abrufe ablehnt. Solche Adressen bitte im Browser ansehen.
import fs from 'node:fs';
const rep = JSON.parse(fs.readFileSync('docs/check-report.json', 'utf8')); const urls = Object.keys(rep.external);
const ua = 'Mozilla/5.0 (compatible; Linkpruefung/1.0)'; const res = [];
const one = async (u) => {
  const t0 = Date.now(); const go = (method) => fetch(u, { method, redirect: 'follow', signal: AbortSignal.timeout(12000), headers: { 'user-agent': ua, 'accept-language': 'de-DE,de;q=0.9', accept: 'text/html,*/*' } });
  try { let r = await go('HEAD'); if (r.status >= 400) r = await go('GET'); r.body?.cancel?.(); const strip = (x) => x.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '').split('#')[0]; res.push({ url: u, status: r.status, final: strip(r.url) !== strip(u) ? r.url : '', ms: Date.now() - t0, pages: rep.external[u] }); }
  catch (e) { res.push({ url: u, status: 0, error: e.cause?.code || e.name, ms: Date.now() - t0, pages: rep.external[u] }); }
};
// Je Server nur eine Anfrage zur selben Zeit, höchstens 10 Server parallel.
const byHost = {}; for (const u of urls) (byHost[new URL(u).host] ??= []).push(u); const queues = Object.values(byHost).sort((a, b) => b.length - a.length);
await Promise.all(Array.from({ length: 10 }, async () => { while (queues.length) for (const u of queues.shift()) await one(u); }));
res.sort((a, b) => b.status - a.status || a.url.localeCompare(b.url));
fs.writeFileSync('docs/external-links.json', JSON.stringify({ checkedAt: new Date().toISOString(), results: res }, null, 1));
const ok = res.filter((r) => r.status >= 200 && r.status < 300 && !r.final), moved = res.filter((r) => r.status >= 200 && r.status < 300 && r.final), refused = res.filter((r) => [401, 403, 429, 503].includes(r.status)), bad = res.filter((r) => ![...ok, ...moved, ...refused].includes(r));
console.log(`${res.length} Adressen: ${ok.length} erreichbar, ${moved.length} weitergeleitet, ${refused.length} lehnen automatische Abrufe ab, ${bad.length} fehlerhaft`);
for (const r of moved) console.log(`weitergeleitet ${r.url}\n            -> ${r.final}`); for (const r of refused) console.log(`${r.status} ${r.url}`); for (const r of bad) console.log(`FEHLER ${r.status || r.error} ${r.url}  (${r.pages.join(', ')})`);
if (bad.length) process.exitCode = 1;
