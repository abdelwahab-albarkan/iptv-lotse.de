// Builds keyword-research.csv from captured autocomplete, related searches and PAA. No volumes are invented.
import fs from 'fs';
import { DATE, serps, auto, serpUrl, autoUrl, analyse, csv } from './lib.mjs';

const cand = new Map();
const add = (k, src, url) => { k = k.toLowerCase().replace(/[?!„“"]/g, '').replace(/\s+/g, ' ').trim(); if (k && !cand.has(k)) cand.set(k, { src, url }); };
for (const q of Object.keys(serps)) add(q, 'Google.de SERP captured', serpUrl(q));
for (const [seed, list] of Object.entries(auto)) list.forEach(k => add(k, 'Google Autocomplete (hl=de, gl=de)', autoUrl(seed)));
for (const [q, s] of Object.entries(serps)) { s.l.forEach(k => add(k, 'Google.de related searches', serpUrl(q))); s.p.forEach(k => add(k, 'Google.de People Also Ask', serpUrl(q))); }

// Not German-market topics, other languages, other meanings, or pure noise.
const drop = /kaç|yıllık|yasa|yaka|almanya|yayin|shqip|hrvatska|hakuna|dijaspor|borla|que es|para que|quebec|qatar|japan|japo|azzia|romania in ger|sofronov|\bhd streaming (cam|discord|reddit|apk|app apk|live apk)|download hd streaming|sternschnuppe|stern$|flugzeug|kevin allein|nydus|and filme|\bjw stream|news$|\bnak\b|newsletter|harmony|iptv (one|org|now|gold|hd|free|izle|x|v|z|a|d|quest 3|quality|carplay app|carplay|china|italia|hakuna|xtremes?|universe|meaning|channels|line|world|usa|uhf|pro|rtl|checker|deck|düsseldorf|expert|xpert|smart net|smart|extreme pro|extreme|ibo|ibo player|ott player|online|treme|xbox|code 403|nedir|kosovo?a?|sony|gerät|quelle hinzufügen|mac adresse|mit vpn m)$|\bcat alternative|boss alternative|simple client|3rd generation|settings|meaning|tenda|wow$|230 €|wasser und strom|tf1|media tv net|vs media|upiptv|stadtwerke|^magentatv$|^zattoo$|^joyn$|^waipu tv$|^iptv$|^telekom$|^starlink$|^fritz!box$|mikrotik|unifi|dvmrp|discovery|learning mode|multicast router (configuration|port|anschluss)|github reddit|to m3u converter|xc playlist|bei dns net|astra 19|antenne was habe|iptv iptv|with vpn or not|firestick iptv|bild$|kroatisch|receiver octagon|nutzer verurteilt reddit|proton vpn|iptv code|playlist$|channels from|collection public|m3u playlist (editor|download|github|iptv)$|iptvnerds|kodinerds|ohne anmeldung rtl|free live|(?<!oder )netflix ohne|telekom iptv$/;
const drop2 = /schweiz|österreich|teleboy|simplitv|servus|samsung tv ohne|smart tv ohne (mikrofon|ki|werbung|android|wlan|internet)|^1&1 tv und filme|^fritzbox$|internet speed test|zattoo oder$|bundesliga streamen (usa|reddit|heute|vpn)|tivimate 6|iptv vlc (org|link)$|kabelplus|nebenkostenprivilegs$|alternative zu kabel-internet|rtl\+ kosten fußball|bei netto|satellit oder kabel (was|erkennen)|wie funktioniert iptv (illegal|sky|reddit)|iptv illegal wie geht|xtreamcube|compatible api/;
const pirateOld = /alle sender(?! .*legal)|dazn sky|\bsky\b(?!.*(waipu|magenta|zattoo|oder|vs|stream))|stick dazn|\bdazn$|reseller|github|kaufen anbieter|iptv (anbieter )?(kaufen)|anbieter ausland|iptv-anbieter ausland|telegram|smarters pro (apk|download|kostenlos|apk download|download android)|premium freischalten|tivimate apk|kaufen deutschland|zugang|zugangsdaten|zugangscode|für 10 euro|german iptv|4k iptv|iptv germany|trial|test account|testen 24|testen 48|gratis testen|vorinstalliert|jahrespaket|box kaufen|stick kaufen|verlängern|server url|xtream anbieter|code player|playlist kaufen|weltweit|mit integriertem vpn|stick mit vpn|blockiert iptv|iptv gesperrt|unknown|balkan|privatsender$|forum anbieter|anbieter forum|bestenliste|iptv ranking|ohne vpn$|playlist deutsch$|m3u playlist türkisch|playlist sport/;
const brand = /waipu|zattoo|magenta|joyn|hd\+|1&1|o2 tv|pyur/;
const pirate = { test: k => brand.test(k) ? false : /(iptv|kostenlos).*alle (sender|kanäle|kanälen)|alle sender.*(iptv|kostenlos)|zugang zu allen|iptv.*\bsky\b|\bsky\b.*iptv|(iptv|playlist).*dazn|bundesliga kostenlos|reseller|telegram|(anbieter|deutschland|erfahrungen)? ?kaufen (anbieter|deutschland|erfahrungen)|^iptv kaufen$|iptv anbieter kaufen|iptv.anbieter ausland|smarters pro (apk|kostenlos)|premium freischalten|tivimate apk|zugang(sdaten|scode)?$|10 euro|german iptv|4k iptv|iptv germany|trial|test account|testen (24|48)|gratis testen|vorinstalliert|jahrespaket|server url|xtream anbieter|code player|playlist kaufen|weltweit|integriertem vpn|stick mit vpn|iptv gesperrt|balkan|privatsender$|forum anbieter|anbieter.{0,3} forum|bestenliste|iptv ranking|playlist sport/.test(k) };
const legalOk = /legal|illegal|strafe|erwischt/;

const T = [ // [cluster, test, page, reference SERP]
  ['Fremdsprachige Sender', /türk(?!ei)/, '/vergleich/tuerkische-sender-legal/', 'iptv türkische sender legal'],
  ['Fremdsprachige Sender', /russisch|italien|balkan|arab/, 'none', 'iptv türkische sender legal'],
  ['Störungen: Anbieter', /waipu.*(funktioniert|störung|problem|hängt|kein signal|reset|neu starten|öffnet)|(hängt|öffnet) sich waipu/, '/hilfe/waipu-tv-funktioniert-nicht/', 'waipu tv funktioniert nicht'],
  ['Störungen: Anbieter', /zattoo.*(funktioniert|störung|problem|geht nicht|fehler|nicht verfügbar|aktualisieren)|(stockt|funktioniert) zattoo/, '/hilfe/zattoo-funktioniert-nicht/', 'zattoo funktioniert nicht'],
  ['Störungen: Anbieter', /joyn.*(funktioniert|störung|geht nicht)/, '/hilfe/joyn-funktioniert-nicht/', 'zattoo funktioniert nicht'],
  ['Ausland & Reisen', /wohnmobil|camping/, '/fernsehen-ohne-kabel/wohnmobil/', 'internet fernsehen wohnmobil'],
  ['Ausland & Reisen', /ausland|türkei/, '/fernsehen-ohne-kabel/deutsches-fernsehen-ausland/', 'deutsches fernsehen im ausland'],
  ['Anbieter-Vergleich', /(günstigste|welcher|wer ist).*(dienst|iptv-anbieter|tv-vertrag)|legale iptv.anbieter|iptv legal (kaufen|anbieter)|anbieter deutschland legal/, '/iptv-anbieter-vergleich/', 'legale iptv anbieter'],
  ['Heimnetz & Technik', /sat.?>?.?ip|sat signal/, '/technik/sat-ip-server/', 'sat ip server fritzbox'],
  ['Zattoo', /zattoo.*senderliste|zattoo kostenlos|ist zattoo/, '/anbieter/zattoo/', 'zattoo kostenlos welche sender'],
  ['waipu.tv', /waipu.*senderliste/, '/anbieter/waipu-tv/', 'waipu tv kosten'],
  ['Weitere Anbieter', /1&1.*senderliste/, '/iptv-anbieter-vergleich/', 'tv streaming anbieter vergleich'],
  ['Apps nach Gerät', /(app|player|tivimate|iptv|sideload).*(fire ?tv|fire ?stick)|fire ?tv.*(iptv|live|fernsehen|sender|app)/, '/geraete/fire-tv-stick/', 'iptv app fire tv stick'],
  ['Recht & Sicherheit', /strafe|strafbar|erwischt|urteil|hausdurch|ermittl|razzia|nachverfolg|verurteilt|hochgenommen|abmahn|illegal melden/, '/recht/iptv-strafe/', 'iptv strafe nutzer'],
  ['Recht & Sicherheit', /legal|illegal|verboten|gefährlich|sicher\b|strafen/, '/recht/ist-iptv-legal/', 'ist iptv legal in deutschland'],
  ['VPN', /vpn/, '/recht/iptv-vpn/', 'iptv vpn sinnvoll'],
  ['Fremdsprachige Sender', /türk|russisch|italien|balkan|arab/, '/vergleich/tuerkische-sender-legal/', 'iptv türkische sender legal'],
  ['Anbieter-Duelle', /(waipu.*(zattoo)|zattoo.*(waipu))/, '/vergleich/waipu-tv-oder-zattoo/', 'waipu tv oder zattoo'],
  ['Anbieter-Duelle', /(waipu.*(magenta|telekom)|magenta.*waipu)/, '/vergleich/waipu-tv-oder-magentatv/', 'waipu tv oder magentatv'],
  ['Anbieter-Duelle', /(waipu.*(oder|vs|besser).*(hd\+|satellit))/, '/vergleich/waipu-tv-oder-hd-plus/', 'waipu tv oder hd+'],
  ['Anbieter-Duelle', /(zattoo.*joyn|joyn.*zattoo)/, '/anbieter/zattoo/', 'zattoo kostenlos welche sender'],
  ['Anbieter-Duelle', /(waipu|zattoo|magentatv|magenta tv).*\b(oder|vs|besser)\b|besser als/, '/iptv-anbieter-vergleich/', 'tv streaming anbieter vergleich'],
  ['Störungen: Anbieter', /waipu.*(funktioniert|störung|problem|hängt|kein signal|reset|neu starten|öffnet)/, '/hilfe/waipu-tv-funktioniert-nicht/', 'waipu tv funktioniert nicht'],
  ['Störungen: Anbieter', /zattoo.*(funktioniert|störung|problem|geht nicht|stockt|fehler|nicht verfügbar|aktualisieren)/, '/hilfe/zattoo-funktioniert-nicht/', 'zattoo funktioniert nicht'],
  ['Störungen: Anbieter', /joyn.*(funktioniert|störung|geht nicht)/, '/hilfe/joyn-funktioniert-nicht/', 'zattoo funktioniert nicht'],
  ['Heimnetz & Technik', /fritz|router|igmp|multicast|switch|powerline/, '/hilfe/iptv-fritzbox-einstellungen/', 'iptv fritzbox einstellungen'],
  ['Heimnetz & Technik', /sat.?>?.?ip|sat ip/, '/technik/sat-ip-server/', 'sat ip server fritzbox'],
  ['Störungen: IPTV allgemein', /ruckelt|ruckeln|hängt|funktioniert nicht|geht nicht|störung|wiedergabefehler|probleme|keine kanäle|buffer/, '/hilfe/iptv-ruckelt/', 'iptv ruckelt was tun'],
  ['Heimnetz & Technik', /bandbreite|mbit|speed|geschwindigkeit|datenverbrauch|leitung/, '/technik/iptv-bandbreite/', 'iptv bandbreite'],
  ['DVB-I', /dvb-i/, '/fernsehen-ohne-kabel/dvb-i/', 'dvb-i deutschland'],
  ['Aufnehmen', /aufnehm|aufnahme|recorder|festplatte|zurückspulen/, '/technik/iptv-aufnehmen/', 'iptv aufnehmen'],
  ['EPG', /epg|xmltv/, '/technik/iptv-epg/', 'iptv epg quellen'],
  ['M3U & Xtream', /xtream|url in m3u/, '/technik/m3u-oder-xtream-codes/', 'xtream codes oder m3u'],
  ['M3U & Xtream', /m3u|playlist|senderliste$|wiedergabeliste/, '/technik/m3u-playlist-legal/', 'm3u playlist deutsche sender kostenlos'],
  ['Ausland & Reisen', /wohnmobil|camping/, '/fernsehen-ohne-kabel/wohnmobil/', 'internet fernsehen wohnmobil'],
  ['Ausland & Reisen', /ausland|türkei/, '/fernsehen-ohne-kabel/deutsches-fernsehen-ausland/', 'deutsches fernsehen im ausland'],
  ['Nebenkostenprivileg', /nebenkosten|vermieter|mieter/, '/fernsehen-ohne-kabel/nebenkostenprivileg/', 'nebenkostenprivileg'],
  ['IPTV vs. Satellit/Kabel', /iptv.*(vs|oder).*(sat|kabel|cable)|satellit oder|bildqualität/, '/vergleich/iptv-oder-satellit/', 'iptv vs sat bildqualität'],
  ['Zattoo', /zattoo/, '/anbieter/zattoo/', 'zattoo kostenlos welche sender'],
  ['MagentaTV', /magenta/, '/anbieter/magentatv-ohne-telekom/', 'magentatv ohne telekom anschluss'],
  ['Joyn', /joyn/, '/anbieter/joyn/', 'joyn kostenlos ohne anmeldung'],
  ['HD+', /hd\+|hd plus/, '/anbieter/hd-plus-ip-tv-stick/', 'hd+ ip tv-stick erfahrungen'],
  ['waipu.tv', /waipu/, '/anbieter/waipu-tv/', 'waipu tv kosten'],
  ['Weitere Anbieter', /o2 tv|1&1|vodafone|gigatv|pyur|rtl\+|freenet|telekom/, '/iptv-anbieter-vergleich/', 'tv streaming anbieter vergleich'],
  ['Fernsehen ohne Kabel', /ohne (antenne|anschluss|sat|kabel und satellit)|antennen|im zimmer/, '/fernsehen-ohne-kabel/', 'smart tv ohne antennenanschluss'],
  ['Fernsehen ohne Kabel', /kabel|satellit|schüssel|dvb-t/, '/fernsehen-ohne-kabel/', 'kabelanschluss alternative'],
  ['TV-Sticks & Boxen', /tv.?stick|iptv.stick|fire ?tv.*(live|fernsehen|sender)|iptv usb/, '/geraete/tv-stick-ohne-vertrag/', 'tv stick ohne vertrag'],
  ['TV-Sticks & Boxen', /box|receiver/, '/geraete/iptv-box/', 'iptv box'],
  ['Apps nach Gerät', /fire ?tv|firestick|fire stick/, '/geraete/fire-tv-stick/', 'iptv app fire tv stick'],
  ['Apps nach Gerät', /samsung|tizen/, '/geraete/iptv-app-samsung-tv/', 'iptv samsung tv app'],
  ['Apps nach Gerät', /\blg\b|webos/, '/geraete/iptv-app-lg-tv/', 'iptv lg tv app'],
  ['Apps nach Gerät', /apple|iphone|ios/, '/geraete/iptv-app-apple-tv/', 'iptv player'],
  ['Apps nach Gerät', /android|handy|google tv/, '/geraete/iptv-player/', 'iptv player'],
  ['Kodi & Jellyfin', /kodi|jellyfin/, '/technik/iptv-kodi-einrichten/', 'iptv epg quellen'],
  ['Player & Apps', /player|app\b|apps\b|smarters|tivimate|vlc|windows|iptvnator|iptv alternative|web$/, '/geraete/iptv-player/', 'iptv player'],
  ['Kostenlos fernsehen', /kostenlos|gratis|ohne abo|ohne anmeldung|free/, '/ratgeber/kostenlos-fernsehen-internet/', 'zattoo kostenlos welche sender'],
  ['Grundlagen', /was ist|was sind|wie funktioniert|einrichten|installieren|welche sender|wie stelle|ott|streaming$|jugendschutz|untertitel|fernsehen$/, '/ratgeber/was-ist-iptv/', 'iptv'],
  ['Anbieter-Vergleich', /anbieter|vergleich|testsieger|beste|kosten|kostet|dienst|erfahrung|test\b|iptv deutschland|preis/, '/iptv-anbieter-vergleich/', 'iptv anbieter vergleich'],
  ['Fernsehen übers Internet', /fernsehen|live tv|internet tv|smart tv|bundesliga|fu(ß|ss)ball/, '/ratgeber/kostenlos-fernsehen-internet/', 'fernsehen ohne kabelanschluss'],
];
const intent = k =>
  /login|anmelden|download|apk|\bapp download|kundenservice/.test(k) ? 'Navigational' :
  /\bkaufen|angebot|buchen|ohne vertrag|preis\b|bestandskunden|abo\b.*(neu)|probemonat|testen/.test(k) ? 'Transactional' :
  /oder|vs\b|vergleich|beste|testsieger|erfahrung|test\b|alternative|anbieter|kosten\b|kostet|lohnt|günstig|besser|\bliste\b|welche[rs]?\b.*(stick|app|player|anbieter|dienst)/.test(k) ? 'Commercial investigation' : 'Informational';
const priceQ = /kündigen|login|anmelden/;
const verdict = (k, cl, av) => av ? 'Avoid - users mainly seek unlicensed streams or subscriptions; do not target commercially'
  : cl === 'VPN' ? 'Low - mixed intent, often about hiding unlicensed use; one neutral explainer at most'
  : /Navig/.test(intent(k)) ? 'Low - the provider or app owns this query'
  : ['Anbieter-Vergleich', 'Anbieter-Duelle', 'waipu.tv', 'Zattoo', 'MagentaTV', 'HD+', 'TV-Sticks & Boxen', 'Weitere Anbieter', 'Fernsehen ohne Kabel', 'IPTV vs. Satellit/Kabel'].includes(cl) ? 'High - close to choosing a licensed service or device'
  : ['Störungen: IPTV allgemein', 'Störungen: Anbieter', 'Heimnetz & Technik', 'Ausland & Reisen', 'Joyn', 'Nebenkostenprivileg', 'Kostenlos fernsehen', 'Fernsehen übers Internet', 'Recht & Sicherheit', 'Aufnehmen', 'Fremdsprachige Sender', 'Grundlagen', 'DVB-I'].includes(cl) ? 'Medium - builds topical trust and internal links to comparisons'
  : 'Medium - practical help for device owners';

const seen = new Set(), rows = [], dropped = [];
for (const [k, m] of cand) {
  if (k.length < 5 || drop.test(k) || drop2.test(k)) { dropped.push(k); continue; }
  const t = T.find(x => x[1].test(k)); if (!t) { dropped.push(k); continue; }
  const key = k.replace(/[-.,]/g, ' ').replace(/\b(der|die|das|ein|eine|einen|auf|für|im|in|mit|und|bei|zu|ist)\b/g, '').split(' ').filter(Boolean).sort().join(' ');
  const flat = '#' + k.replace(/[^a-z0-9äöüß+]/g, ''); if (seen.has(key) || seen.has(flat)) { dropped.push(k + ' (near-duplicate)'); continue; } seen.add(key); seen.add(flat);
  const own = !!serps[k]; const ref = own ? k : t[3]; if (!serps[ref]) { dropped.push(k + ' (no reference SERP ' + ref + ')'); continue; }
  const a = analyse(ref); const av = pirate.test(k) && !legalOk.test(k);
  const c = a.counts, list = Object.entries(c).filter(([, n]) => n).map(([x, n]) => `${n} ${x}`).join(', ');
  const urls = a.res.filter(r => r.type !== 'video' && r.path).slice(0, 3).map(r => r.path.replace(/ › /g, '/').replace(/\s/g, '')).join(' ; ');
  rows.push({ keyword: k, search_intent: intent(k), topic_cluster: t[0], relevant_competing_urls: urls,
    serp_observations: `${own ? 'Own SERP' : `Reference SERP "${ref}"`}: ${list}; features: ${a.f.join('/') || 'none noted'}${a.old ? `; ${a.old} dated result(s) from 2024 or earlier` : ''}`,
    estimated_difficulty: a.diff, difficulty_basis: own ? 'Observed: SERP opened for this keyword' : `Estimate: transferred from "${ref}"`,
    business_relevance: verdict(k, t[0], av), target_page: av || /Navig/.test(intent(k)) ? 'none' : t[2],
    search_volume: 'Not verified', cpc: 'Not verified', evidence_type: m.src, evidence_source_url: m.url, research_date: DATE });
}
// Primary keywords take the intent used in the page plan (set after reading the captured result pages).
const { P } = await import('./plan.mjs'); for (const p of P) { const r = rows.find(r => r.keyword === p.kw); if (r) r.search_intent = p.intent.replace(/ \(.*/, ''); }
fs.writeFileSync('keyword-research.csv', csv(rows, Object.keys(rows[0])));
fs.writeFileSync('research/dropped.txt', dropped.join('\n'));
const cnt = f => Object.entries(rows.reduce((o, r) => (o[f(r)] = (o[f(r)] || 0) + 1, o), {})).sort((a, b) => b[1] - a[1]).map(x => x.join(': ')).join(' | ');
console.log('candidates', cand.size, 'rows', rows.length, 'usable (not Avoid/none)', rows.filter(r => r.target_page !== 'none').length, 'dropped', dropped.length);
console.log(cnt(r => r.topic_cluster)); console.log(cnt(r => r.search_intent)); console.log(cnt(r => r.estimated_difficulty)); console.log(cnt(r => r.business_relevance.split(' ')[0])); console.log(cnt(r => r.target_page));
