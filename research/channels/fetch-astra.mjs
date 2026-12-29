// Lädt Frequenzdaten deutscher Sender aus der ASTRA-Senderübersicht, eine Anfrage nach der anderen. Aufruf: node research/channels/fetch-astra.mjs <Ordner mit astra-de-*.html>
import fs from 'node:fs'; import path from 'node:path';
const dir = process.argv[2], out = 'research/channels/astra.json', done = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {}; const list = {};
for (const f of fs.readdirSync(dir).filter((x) => /^astra-de-\d+\.html$/.test(x))) for (const m of fs.readFileSync(path.join(dir, f), 'utf8').matchAll(/href="(\/channels\/[^"]+)"[\s\S]*?channel__title">([^<]+)</g)) list[m[1]] = m[2].trim();
const keep = new Set(JSON.parse(fs.readFileSync('research/channels/merged.json', 'utf8')).filter((c) => c.n >= 2 && c.s.includes('astra')).map((c) => c.k)); const plain = (s) => s.toLowerCase().replace(/[^a-z0-9äöüß]/g, '');
const known = [...keep]; const todo = Object.entries(list).filter(([u, n]) => !done[u] && known.some((k) => plain(n).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').startsWith(k.slice(0, 6))));
console.log(`${Object.keys(list).length} in der Übersicht, ${todo.length} zu laden`);
for (const [u, name] of todo) {
  try {
    const r = await fetch('https://astra.de' + u, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; Recherche/1.0)', 'accept-language': 'de-DE,de' }, signal: AbortSignal.timeout(15000) }); if (r.status === 429 || r.status === 403) { console.log('abgelehnt', r.status); break; }
    const t = (await r.text()).replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, '|').replace(/\s+/g, ' ').replace(/(\|\s*)+/g, '|'); const v = (l) => (t.match(new RegExp(`\\|\\s*${l}\\s*\\|([^|]+)\\|`)) || [])[1]?.trim() || '';
    done[u] = { name, status: r.status, standard: v('Standard'), codec: v('MPEG - 4/ MPEG-2'), encryption: v('Verschlüsselungssystem'), polarisation: v('Polarisation'), frequency: v('Frequenz \\(MHz\\)'), transponder: v('Transponder'), symbolrate: v('Symbolrate'), fetched: new Date().toISOString().slice(0, 10) }; fs.writeFileSync(out, JSON.stringify(done, null, 1));
  } catch (e) { console.log('Fehler', u, e.name); }
  await new Promise((k) => setTimeout(k, 800));
}
console.log(`fertig: ${Object.keys(done).length} Sender, mit Frequenz ${Object.values(done).filter((x) => x.frequency).length}`);
