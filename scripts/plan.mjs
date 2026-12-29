// Ordnet alle Keywords der Recherche den 100 Seiten zu, prüft die Architektur und schreibt Matrix und Mapping nach docs/.
import fs from 'node:fs';
import { pages, byId, hubs, merged } from '../content/plan.mjs';
import { sources } from '../content/sources.mjs';
import { readCsv, writeCsv } from './csv.mjs';

const kws = readCsv('keyword-research.csv');
const exact = Object.fromEntries(pages.map((p) => [p.kw, p.id]));
// Reihenfolge zählt: die erste passende Regel gewinnt.
const R = [
  [/wohnmobil/, 'wohnmobil'], [/jellyfin/, 'iptv-aufnehmen-pc'], [/iptvnator/, 'iptv-player'], [/russische|italienische|balkan/, 'internationale-sender-legal'], [/^legale iptv.anbieter/, 'iptv-anbieter-vergleich'], [/satellit oder internet/, 'iptv-oder-satellit'], [/satellit oder kabel/, 'satellit-oder-antenne'], [/welche tv-sender kann ich kostenlos|normales fernsehen gucken/, 'kostenlos-fernsehen-internet'],
  [/nebenkostenprivileg.*(eigent|glasfaser)|satellitenanlage|sat-anlage/, 'nebenkostenprivileg-eigentuemer'], [/nebenkostenprivileg|umlegen|bezahlen, mieter/, 'nebenkostenprivileg'],
  [/türk|telekom türkische/, 'tuerkische-sender-legal'],
  [/dvb-i/, 'dvb-i'], [/wohnmobil/, 'wohnmobil'],
  [/waipu.*(ausland)|deutsches fernsehen|ausland|in der türkei/, 'deutsches-fernsehen-ausland'],
  [/kündig/, 'tv-abo-kuendigen'],
  [/waipu.*(zattoo)|zattoo.*waipu/, 'waipu-tv-oder-zattoo'], [/waipu.*(magenta|telekom)|magenta.*waipu/, 'waipu-tv-oder-magentatv'], [/waipu.*hd\+|hd\+.*waipu|waipu.*hd plus/, 'waipu-tv-oder-hd-plus'],
  [/zattoo oder joyn|zattoo.*joyn|joyn.*zattoo/, 'zattoo-oder-joyn'],
  [/waipu.*stick.*(nicht|reset|kein signal)|waipu tv fernbedienung/, 'waipu-tv-stick-funktioniert-nicht'],
  [/waipu.*(nicht|problem|hängt|neu starten|störung)/, 'waipu-tv-funktioniert-nicht'],
  [/waipu.*(stick|box)/, 'waipu-tv-stick'],
  [/zattoo.*(nicht mehr auf|aktualisieren|geht nicht auf smart)|nicht mehr auf meinem samsung/, 'tv-app-nicht-mehr-unterstuetzt'],
  [/zattoo.*(nicht|problem|störung|fehler|stockt)/, 'zattoo-funktioniert-nicht'],
  [/zattoo.*(kosten(?!los)|smart hd|ultimate|probemonat|kostenlos testen)|welche nachteile hat zattoo/, 'zattoo-kosten'], [/zattoo oder hd/, 'iptv-anbieter-vergleich'], [/zattoo oder magenta/, 'iptv-anbieter-vergleich'], [/zattoo/, 'zattoo'],
  [/joyn.*(nicht|problem|störung|fehler)/, 'joyn-funktioniert-nicht'], [/waipu tv oder joyn/, 'iptv-anbieter-vergleich'], [/joyn/, 'joyn'],
  [/waipu.*(oder|vs) /, 'iptv-anbieter-vergleich'], [/netflix/, 'tv-streaming-mit-netflix'], [/waipu/, 'waipu-tv'],
  [/magentatv (stick|one)|magentatv.*(zweitgerät|2\. gen|receiver)|magenta.*stick/, 'magentatv-stick'], [/magentatv oder|besser als magenta/, 'iptv-anbieter-vergleich'], [/magenta/, 'magentatv-ohne-telekom'],
  [/hd\+|hd plus/, 'hd-plus-ip-tv-stick'], [/rtl\+/, 'rtl-plus'], [/o2 tv/, 'o2-tv'], [/1&1/, '1und1-tv'], [/pyur.*störung/, 'pyur-tv'], [/pyur/, 'pyur-tv'],
  [/alternative.*vodafone|vodafone fernsehen ohne/, 'alternative-vodafone-kabel'], [/gigatv/, 'vodafone-gigatv'],
  [/bundesliga/, 'bundesliga-streamen'], [/fußball|kostenlos sport/, 'fussball-kostenlos-live'],
  [/fire.?(tv|stick).*(nicht|wiedergabefehler|ruckelt)|ruckelt fire/, 'fire-tv-live-tv-geht-nicht'], [/fire tv select/, 'fire-tv-vega-os'],
  [/fire tv stick (live tv|fernsehen).*|normales fernsehen/, 'fire-tv-live-tv-einrichten'], [/tivimate.*epg/, 'iptv-epg'], [/tivimate/, 'tivimate'],
  [/ohne abo nutzen/, 'tv-stick-ohne-vertrag'], [/aufnehmen auf usb/, 'iptv-aufnehmen'], [/vpn/, 'iptv-vpn'], [/fire ?(tv|stick)|firestick/, 'fire-tv-stick'],
  [/samsung tv plus/, 'samsung-tv-plus'], [/lg (ip|iptv) sender/, 'lg-channels-deaktivieren'],
  [/m3u.*(erstellen)|in m3u umwandeln|playlist erstellen/, 'm3u-playlist-erstellen'], [/smarters.*(alternativ)|smarters/, 'iptv-smarters-pro'],
  [/xtream/, 'm3u-oder-xtream-codes'], [/fritzbox.*m3u/, 'fritzbox-cable-tv-streaming'], [/m3u|playlist|senderliste|wiedergabeliste/, 'm3u-playlist-legal'],
  [/epg|xmltv/, 'iptv-epg'],
  [/zurückspulen/, 'iptv-zurueckspulen'], [/aufnehmen pc|recorder linux|stream aufnehmen/, 'iptv-aufnehmen-pc'], [/aufn(eh|ah)m|festplatte/, 'iptv-aufnehmen'],
  [/samsung|tizen/, 'iptv-app-samsung-tv'], [/\blg\b|webos/, 'iptv-app-lg-tv'], [/apple|iphone/, 'iptv-app-apple-tv'],
  [/kodi/, 'iptv-kodi-einrichten'], [/vlc|test stream/, 'iptv-vlc'],
  [/sat.?(>|-| )ip|sat signal|iptv server/, 'sat-ip-server'],
  [/igmp|multicast|router (asus|einstellungen|vodafone)|tp link|iptv router$/, 'igmp-snooping-switch'],
  [/fritz/, 'iptv-fritzbox-einstellungen'],
  [/bandbreite|speed/, 'iptv-bandbreite'], [/bild ruckelt/, 'bild-ruckelt-50-hz'],
  [/steckdose/, 'powerline-lan-wlan'], [/nicht mit wlan/, 'iptv-funktioniert-nicht-wlan'],
  [/störung heute|gerade probleme/, 'iptv-stoerung-heute'], [/funktioniert nicht|geht nicht|keine kanäle/, 'iptv-funktioniert-nicht'], [/ruckelt|hängt/, 'iptv-ruckelt'],
  [/nachverfolgt|wahrscheinlichkeit/, 'iptv-nachverfolgen'], [/melden|risiko|gefährlich|sicher$|illegal app|erwischt/, 'illegales-iptv-risiken'],
  [/(box|stick) illegal/, 'iptv-box'], [/legal.*(kaufen)|legal kaufen/, 'serioese-iptv-anbieter-erkennen'],
  [/strafe|strafbar|urteil|verurteilt|ermittl|hausdurch|hochgenommen/, 'iptv-strafe'], [/legal|illegal|verboten/, 'ist-iptv-legal'],
  [/jugendschutz/, 'iptv-jugendschutz-pin'], [/untertitel|subtitles/, 'iptv-untertitel'], [/einrichten|installieren|wie stelle ich/, 'iptv-einrichten'],
  [/4k.*(iptv|receiver)|receiver 4k/, 'iptv-4k'], [/android tv|xiaomi|bravia/, 'android-tv-google-tv'], [/windows/, 'iptv-player-windows'], [/android|handy/, 'iptv-app-android'],
  [/receiver|enigma/, 'iptv-receiver'], [/box/, 'iptv-box'], [/stick/, 'tv-stick-ohne-vertrag'],
  [/live tv kostenlos ard|ard und zdf/, 'ard-zdf-live'],
  [/kosten(?!los)|kostet|günstigste|teuer/, 'iptv-kosten'],
  [/über wlan|kabellos/, 'fernsehen-ueber-wlan'],
  [/ohne (kabel|antenne).*(internet)|ohne anschluss und ohne internet/, 'dvb-t2-antenne'],
  [/smart.?tv|zimmer|antennen(anschluss|kabel)|gibt es fernseher ohne/, 'smart-tv-ohne-antennenanschluss'],
  [/iptv kabel|kabelanschluss noch zeitgemäß|iptv oder kabel/, 'iptv-oder-kabel'], [/sat bild|iptv.*sat/, 'iptv-oder-satellit'], [/satellit oder antenne|antenne oder/, 'satellit-oder-antenne'],
  [/ohne (kabel|antenne|sat)|kabelfernsehen|kabelanschluss/, 'fernsehen-ohne-kabel'],
  [/player|app/, 'iptv-player'], [/kostenlos|gratis|free|ohne vertrag/, 'kostenlos-fernsehen-internet'],
  [/anbieter|test|vergleich|beste|erfahrungen|dienst|vertrag|telekom|vodafone|deutschland/, 'iptv-anbieter-vergleich'], [/italien|poln|kroat|russ|balkan/, 'internationale-sender-legal'],
  [/was ist|fernsehen|funktioniert|sender|streaming|iptv/, 'was-ist-iptv'],
];
const legalLanguage = /^iptv (italienische|russische) sender/; // im Plan als legales Sprachpaket besetzt
const map = {}; const rows = []; let unmapped = 0;
for (const k of kws) {
  const kw = k.keyword.toLowerCase().trim(); let id = exact[kw], how = id ? 'Primär' : 'Sekundär';
  if (!id && k.target_page === 'none' && !legalLanguage.test(kw)) { rows.push({ keyword: k.keyword, page_nr: '', url: '', role: 'Nicht verwenden', search_intent: k.search_intent, estimated_difficulty: k.estimated_difficulty, reason: /login|download|apk|anmelden/.test(kw) ? 'Suche nach Login oder Installationsdatei, dafür ist der Anbieter selbst die richtige Adresse' : 'Suche nach nicht lizenzierten oder zweifelhaften Angeboten', evidence_source_url: k.evidence_source_url }); continue; }
  if (!id) { const m = R.find(([re]) => re.test(kw)); id = m && m[1]; }
  if (!id || !byId[id]) { unmapped++; console.log('OHNE ZIEL', kw, id); continue; }
  (map[id] ??= []).push(k.keyword);
  rows.push({ keyword: k.keyword, page_nr: byId[id].nr, url: byId[id].url, role: how, search_intent: k.search_intent, estimated_difficulty: k.estimated_difficulty, reason: '', evidence_source_url: k.evidence_source_url });
}
for (const p of pages) if (!p.kwDb || !(map[p.id] || []).some((k) => k.toLowerCase() === p.kw)) if (!rows.some((r) => r.keyword.toLowerCase() === p.kw)) rows.push({ keyword: p.kw, page_nr: p.nr, url: p.url, role: 'Primär', search_intent: p.it, estimated_difficulty: 'Not verified', reason: 'Nicht in der Keyword-Datenbank, aus der Inhaltslücken-Analyse abgeleitet', evidence_source_url: 'content-gap-analysis.csv' });

const words = (s) => new Set(s.toLowerCase().split(/[^a-zäöüß0-9+&]+/).filter((w) => w.length > 1));
const secondary = Object.fromEntries(pages.map((p) => {
  const out = [], seen = [words(p.kw)];
  for (const k of map[p.id] || []) { if (k.toLowerCase() === p.kw) continue; const w = words(k); if (seen.some((s) => s.size === w.size && [...w].every((x) => s.has(x)))) continue; seen.push(w); out.push(k); if (out.length === 8) break; }
  return [p.id, out];
}));
fs.mkdirSync('docs', { recursive: true });
fs.writeFileSync('content/keywords.json', JSON.stringify({ all: map, secondary }, null, 1));

/* ---- Prüfung ---- */
const err = []; const uniq = (f, n) => { const s = {}; for (const p of pages) { const v = f(p); if (s[v]) err.push(`${n} doppelt: ${v} (${s[v]}, ${p.id})`); s[v] = p.id; } };
for (const h of hubs) { const n = pages.filter((p) => p.hub === h.id).length; if (n > 99) err.push(`Mehr als 99 Seiten in ${h.name}: ${n}`); if (!n) err.push(`Leerer Bereich: ${h.name}`); }
uniq((p) => p.url, 'URL'); uniq((p) => p.title.toLowerCase(), 'Titel'); uniq((p) => p.h1.toLowerCase(), 'H1'); uniq((p) => p.kw, 'Hauptkeyword'); uniq((p) => p.intent, 'Suchabsicht'); uniq((p) => p.tafel, 'Tafel');
const inbound = {};
for (const p of pages) {
  if (p.title.length > 62) err.push(`Titel zu lang (${p.title.length}): ${p.id}`);
  if (!/^\/([a-z0-9-]+\/)+$/.test(p.url)) err.push(`URL-Form: ${p.url}`);
  if (p.links.length < 4) err.push(`Zu wenige Linkziele: ${p.id}`);
  for (const l of p.links) { if (!byId[l] || l === p.id) err.push(`Linkziel ${l} in ${p.id}`); (inbound[l] ??= []).push(p.id); }
  for (const s of p.src) if (!sources[s]) err.push(`Quelle fehlt: ${s} in ${p.id}`);
  if (p.kwDb && !kws.some((k) => k.keyword.toLowerCase() === p.kw)) err.push(`Keyword nicht in Datenbank: ${p.kw} (${p.id})`);
}
for (const p of pages) if (!inbound[p.id]) err.push(`Verwaist im Plan: ${p.id}`);
for (const [kw, target] of merged) if (!byId[target]) err.push(`Zusammenlegung ohne Ziel: ${kw}`);
// Überschneidung: Seiten, deren Hauptkeywords dieselben Wörter enthalten
for (let i = 0; i < pages.length; i++) for (let j = i + 1; j < pages.length; j++) { const a = words(pages[i].kw), b = words(pages[j].kw); const same = [...a].filter((x) => b.has(x)).length; if (same / Math.min(a.size, b.size) === 1 && a.size > 1 && b.size > 1 && a.size === b.size) err.push(`Hauptkeywords gleichbedeutend: ${pages[i].kw} / ${pages[j].kw}`); }

// In der Matrix stehen die Quellen, die im fertigen Text tatsächlich zitiert werden (vor dem Schreiben: die geplanten).
const used = (p) => { const f = `content/pages/${p.id}.md`; if (!fs.existsSync(f)) return p.src; const k = [...new Set([...fs.readFileSync(f, 'utf8').matchAll(/\[\[([a-z0-9-]+)\]\]/g)].map((m) => m[1]))]; return k.length ? k : p.src; };
const cols = ['page_number', 'tafel', 'url', 'title', 'h1', 'primary_keyword', 'primary_keyword_in_database', 'secondary_keywords', 'search_intent', 'intent_type', 'content_type', 'target_audience', 'internal_link_targets', 'research_sources', 'publication_priority'];
writeCsv('docs/content-matrix.csv', cols, pages.map((p) => ({ page_number: p.nr, tafel: p.tafel, url: p.url, title: p.title, h1: p.h1, primary_keyword: p.kw, primary_keyword_in_database: p.kwDb ? 'Ja' : 'Nein', secondary_keywords: secondary[p.id].join('; '), search_intent: p.intent, intent_type: p.it, content_type: p.type, target_audience: p.aud, internal_link_targets: p.links.map((l) => byId[l].url).join('; '), research_sources: used(p).map((s) => sources[s]?.u).join('; '), publication_priority: p.prio })));
writeCsv('docs/keyword-to-url-mapping.csv', ['keyword', 'page_nr', 'url', 'role', 'search_intent', 'estimated_difficulty', 'reason', 'evidence_source_url'], rows);
const md = [`# Architektur: ${pages.length} Seiten in ${hubs.length} Bereichen`, '', `Stand 2026-12-25. Erzeugt aus \`content/plan.mjs\` mit \`npm run plan\`. Vollständige Matrix: \`docs/content-matrix.csv\`, alle Keywords: \`docs/keyword-to-url-mapping.csv\`.`, '', `Die Recherche empfahl 40 Seiten. Auf Wunsch wurde die Website erweitert. Zusätzliche Seiten wurden nur angelegt, wo eine eigene Suchabsicht belegt oder eine Inhaltslücke dokumentiert ist.`, ''];
for (const h of hubs) { const ps = pages.filter((p) => p.hub === h.id); md.push(`## ${h.tafel} ${h.name} (${ps.length} Seiten)`, '', '| Nr. | Tafel | URL | Hauptkeyword | Suchabsicht | Priorität |', '|---|---|---|---|---|---|', ...ps.map((p) => `| ${p.nr} | ${p.tafel} | ${p.url} | ${p.kw}${p.kwDb ? '' : ' *'} | ${p.intent} | ${p.prio} |`), ''); }
md.push('\\* Nicht in der Keyword-Datenbank, aus der Analyse der Inhaltslücken abgeleitet.', '', '## Zusammengelegte Themen', '', 'Diese Suchanfragen bekommen bewusst keine eigene Seite, weil sie sonst mit einer vorhandenen konkurrieren.', '', '| Suchanfrage | Zielseite | Grund |', '|---|---|---|', ...merged.map(([a, b, c]) => `| ${a} | ${byId[b]?.url} | ${c} |`), '');
fs.writeFileSync('docs/architecture.md', md.join('\n'));

const cnt = pages.map((p) => [p.id, (map[p.id] || []).length]);
console.log(`${pages.length} Seiten, ${kws.length} Keywords, zugeordnet ${rows.filter((r) => r.url).length}, nicht verwendet ${rows.filter((r) => r.role === 'Nicht verwenden').length}, ohne Ziel ${unmapped}`);
console.log('Ohne Sekundärkeywords:', cnt.filter((c) => c[1] < 2).map((c) => c.join(':')).join(' '));
if (process.argv.includes('--show')) for (const p of pages) console.log(`${p.nr} ${p.id} (${(map[p.id] || []).length}): ${secondary[p.id].join('; ')}`);
if (err.length) { console.error(`\n${err.length} Fehler:\n` + err.join('\n')); process.exitCode = 1; } else console.log('Architektur geprüft: keine Fehler.');
