// Prüft die fertige Website in dist/. Aufruf: npm run check   (vor dem Start zusätzlich: npm run check:launch)
// Fehler beenden das Skript mit Code 1, Hinweise nicht. Ergebnis: docs/check-report.json
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import cfg from '../site.config.mjs';
import { pages, hubs, byId } from '../content/plan.mjs';

const launch = process.argv.includes('--launch'), out = 'dist', base = cfg.baseUrl;
const errors = [], warnings = [], checks = [];
const err = (g, m) => errors.push({ g, m }), warn = (g, m) => warnings.push({ g, m });
const group = (name, fn) => { const e = errors.length, w = warnings.length; const info = fn(); checks.push({ name, errors: errors.length - e, warnings: warnings.length - w, info: info || '' }); };
const dec = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&nbsp;|\u00a0/g, ' ').replace(/&amp;/g, '&');
const strip = (s) => dec(s.replace(/<(svg|script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<sup class="q">[\s\S]*?<\/sup>/g, '').replace(/<\/(p|li|h\d|td|th|tr|figcaption|summary|label|button)>/g, '$&\n').replace(/<[^>]+>/g, '')).replace(/[ \t]+/g, ' ');
const attr = (s, n) => { const m = s.match(new RegExp(`\\s${n}="([^"]*)"`)); return m ? dec(m[1]) : null; };

/* Alle HTML-Dateien einlesen */
const docs = {};
for (const d of fs.readdirSync(out, { recursive: true, withFileTypes: true })) if (d.isFile() && d.name.endsWith('.html')) {
  const f = path.join(d.parentPath || d.path, d.name); const rel = path.relative(out, f).replace(/\\/g, '/');
  const url = rel === 'index.html' ? '/' : rel.endsWith('/index.html') ? '/' + rel.slice(0, -10) : '/' + rel;
  const html = fs.readFileSync(f, 'utf8'); const head = html.slice(0, html.indexOf('</head>')), body = html.slice(html.indexOf('<body>'));
  const meta = (n) => { const m = head.match(new RegExp(`<meta (?:name|property)="${n}" content="([^"]*)"`)); return m ? dec(m[1]) : null; };
  const main = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const textStart = main.indexOf('<article class="text">'), qStart = main.indexOf('<section class="quellen"');
  const article = textStart < 0 ? '' : main.slice(textStart, qStart > 0 ? qStart : main.indexOf('</article>'));
  docs[url] = { url, html, head, body, main, article, title: dec((head.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || ''), desc: meta('description'), robots: meta('robots'), meta, canonical: (head.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || null, ids: [...body.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1]), links: (s) => [...s.matchAll(/<a\s([^>]*)>([\s\S]*?)<\/a>/g)].map((m) => ({ href: attr(' ' + m[1], 'href'), text: strip(m[2]).trim(), attrs: m[1] })) };
}
const all = Object.values(docs), indexable = all.filter((d) => d.robots && !/noindex/.test(d.robots)); const content = pages.map((p) => ({ p, d: docs[p.url] }));

group('Inhaltsseiten vorhanden', () => { for (const { p, d } of content) { if (!d) { err('Seiten', `Fehlt: ${p.url}`); continue; } if (/noindex/.test(d.robots)) err('Seiten', `noindex: ${p.url}`); if (!d.article) err('Seiten', `Kein Artikeltext: ${p.url}`); } return `${content.filter((x) => x.d).length} von ${pages.length} URLs`; });

group('Titel und Beschreibungen', () => {
  const T = {}, D = {};
  for (const d of all) {
    if (!d.title) err('Meta', `Titel fehlt: ${d.url}`); if (!d.desc) err('Meta', `Beschreibung fehlt: ${d.url}`);
    if (T[d.title]) err('Meta', `Titel doppelt: ${d.url} und ${T[d.title]}`); T[d.title] = d.url; if (d.desc) { if (D[d.desc]) err('Meta', `Beschreibung doppelt: ${d.url} und ${D[d.desc]}`); D[d.desc] = d.url; }
  }
  for (const { p, d } of content) if (d) { const t = d.title.replace(/ \| IPTV-Lotse$/, ''); if (t.length < 28 || t.length > 62) warn('Meta', `Titellänge ${t.length}: ${p.url}`); if (d.desc.length < 90 || d.desc.length > 160) warn('Meta', `Beschreibungslänge ${d.desc.length}: ${p.url}`); if (d.title.toLowerCase() === d.desc.toLowerCase()) err('Meta', `Titel gleich Beschreibung: ${p.url}`); }
  const L = content.map((x) => x.d.desc.length); return `${all.length} Dokumente, Beschreibungen ${Math.min(...L)} bis ${Math.max(...L)} Zeichen`;
});

group('Überschriften und IDs', () => {
  for (const d of all) {
    const h = [...d.main.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [+m[1], strip(m[2]).trim()]);
    const n1 = h.filter((x) => x[0] === 1).length; if (n1 !== 1) err('Überschriften', `${n1} H1: ${d.url}`);
    for (let i = 1; i < h.length; i++) if (h[i][0] > h[i - 1][0] + 1) err('Überschriften', `Ebene übersprungen vor „${h[i][1]}“: ${d.url}`);
    for (const x of h) if (!x[1]) err('Überschriften', `Leere Überschrift: ${d.url}`);
    const s = new Set(); for (const id of d.ids) { if (s.has(id)) err('Überschriften', `ID doppelt „${id}“: ${d.url}`); s.add(id); }
    const hs = h.filter((x) => x[0] === 2).map((x) => x[1]); for (const x of new Set(hs)) if (hs.filter((y) => y === x).length > 1) err('Überschriften', `H2 doppelt „${x}“: ${d.url}`);
  }
});

const inboundAll = {}, inboundText = {}, edges = []; let nInt = 0, nExt = 0; const ext = {}, anchors = {};
group('Interne Links und Sprungziele', () => {
  for (const d of all) {
    for (const l of d.links(d.html)) {
      if (!l.href) { err('Links', `Link ohne Ziel: ${d.url}`); continue; }
      if (/^mailto:/.test(l.href)) continue;
      if (/^https?:/.test(l.href)) { nExt++; (ext[l.href] ??= new Set()).add(d.url); if (l.href.startsWith(base)) warn('Links', `Eigene Adresse absolut verlinkt: ${d.url}`); if (!/^https:/.test(l.href)) warn('Links', `Ohne HTTPS: ${l.href}`); continue; }
      nInt++; const [u, hash] = l.href.split('#'); const target = u === '' ? d.url : u.split('?')[0];
      const t = docs[target]; if (!t && !fs.existsSync(path.join(out, target))) { err('Links', `Ziel fehlt ${l.href}: ${d.url}`); continue; }
      if (hash && t && !t.ids.includes(hash)) err('Links', `Sprungziel fehlt ${l.href}: ${d.url}`);
      if (!l.text && !/aria-label=/.test(l.attrs)) err('Links', `Link ohne Text ${l.href}: ${d.url}`);
      if (target !== d.url) (inboundAll[target] ??= new Set()).add(d.url);
    }
    for (const l of d.links(d.article)) if (l.href?.startsWith('/')) { const t = l.href.split('#')[0]; if (t === d.url) { err('Links', `Seite verlinkt sich selbst im Text: ${d.url}`); continue; } (inboundText[t] ??= new Set()).add(d.url); edges.push([d.url, t, l.text]); ((anchors[t] ??= {})[l.text] ??= 0); anchors[t][l.text]++; }
  }
  return `${nInt} interne Verweise, ${nExt} externe Verweise auf ${Object.keys(ext).length} Adressen`;
});

group('Interne Verlinkung der Inhaltsseiten', () => {
  for (const { p, d } of content) {
    const inn = inboundText[p.url]?.size || 0, outn = new Set(edges.filter((e) => e[0] === p.url).map((e) => e[1])).size;
    if (!inboundAll[p.url]) err('Verlinkung', `Verwaist: ${p.url}`); if (inn < 1) err('Verlinkung', `Kein Link aus einem Text: ${p.url}`); else if (inn < 2) warn('Verlinkung', `Nur ein Textlink zeigt auf ${p.url}`);
    if (outn < 2) warn('Verlinkung', `Nur ${outn} Textlinks auf ${p.url}`);
    for (const l of p.links) if (!d.links(d.main).some((x) => x.href?.split('#')[0] === byId[l].url)) err('Verlinkung', `Geplanter Link fehlt: ${p.url} auf ${byId[l].url}`);
    for (const [t, n] of Object.entries(anchors[p.url] || {})) if (/^(hier|mehr|weiterlesen|link|klicken)/i.test(t)) err('Verlinkung', `Nichtssagender Linktext „${t}“ auf ${p.url}`); else if (t.toLowerCase() === p.kw && n > 6) warn('Verlinkung', `Exakter Linktext ${n}-mal auf ${p.url}`);
  }
  // Klicktiefe ab Startseite
  const depth = { '/': 0 }, q = ['/']; while (q.length) { const u = q.shift(); for (const l of docs[u].links(docs[u].body)) { const t = l.href?.startsWith('/') ? l.href.split(/[#?]/)[0] : null; if (t && docs[t] && depth[t] === undefined) { depth[t] = depth[u] + 1; q.push(t); } } }
  for (const { p } of content) if (!(depth[p.url] <= 3)) err('Verlinkung', `Klicktiefe ${depth[p.url]}: ${p.url}`);
  const c = content.map((x) => inboundText[x.p.url]?.size || 0); return `Textlinks je Seite ${Math.min(...c)} bis ${Math.max(...c)}, Klicktiefe höchstens ${Math.max(...content.map((x) => depth[x.p.url]))}`;
});

group('Canonical, Open Graph, Twitter', () => {
  for (const d of indexable) {
    if (d.canonical !== base + d.url) err('Meta', `Canonical ${d.canonical}: ${d.url}`);
    if (d.meta('og:url') !== base + d.url) err('Meta', `og:url: ${d.url}`);
    for (const n of ['og:title', 'og:description', 'og:type', 'og:image', 'og:locale', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) if (!d.meta(n)) err('Meta', `${n} fehlt: ${d.url}`);
    const im = d.meta('og:image'); if (im && !fs.existsSync(path.join(out, im.replace(base, '')))) err('Meta', `Vorschaubild fehlt: ${im}`);
  }
  for (const d of all) { if (!/<html lang="de"/.test(d.html)) err('Meta', `Sprache fehlt: ${d.url}`); if (!d.meta('viewport')) err('Meta', `Viewport fehlt: ${d.url}`); }
  return `${indexable.length} indexierbare Dokumente, ${all.length - indexable.length} mit noindex`;
});

const schemaTypes = {};
group('Strukturierte Daten', () => {
  const date = /^\d{4}-\d{2}-\d{2}/;
  const isUrl = (u) => typeof u === 'string' && u.startsWith(base) && (docs[u.replace(base, '').split('#')[0] || '/'] || fs.existsSync(path.join(out, u.replace(base, '').split('#')[0])));
  for (const d of all) {
    const blocks = [...d.head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]; if (!blocks.length && indexable.includes(d)) { err('Schema', `Fehlt: ${d.url}`); continue; }
    for (const b of blocks) {
      let j; try { j = JSON.parse(b[1]); } catch (e) { err('Schema', `Ungültiges JSON: ${d.url}`); continue; }
      if (j['@context'] !== 'https://schema.org') err('Schema', `@context: ${d.url}`);
      const g = j['@graph'] || [j], idset = new Set(g.map((x) => x['@id']).filter(Boolean));
      for (const n of g) {
        schemaTypes[n['@type']] = (schemaTypes[n['@type']] || 0) + 1;
        if (n['@type'] === 'Article') { for (const f of ['headline', 'description', 'datePublished', 'dateModified', 'author', 'publisher', 'image', 'mainEntityOfPage']) if (!n[f]) err('Schema', `Article.${f}: ${d.url}`); if (!date.test(n.datePublished) || !date.test(n.dateModified) || n.dateModified < n.datePublished) err('Schema', `Datum: ${d.url}`); if (n.headline.length > 110) err('Schema', `headline zu lang: ${d.url}`); if (!isUrl(n.image) || n.mainEntityOfPage !== base + d.url) err('Schema', `Article-Adressen: ${d.url}`); if (n.publisher['@id'] && !idset.has(n.publisher['@id'])) err('Schema', `publisher zeigt ins Leere: ${d.url}`); const h1 = strip((d.main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '').trim(); if (n.headline !== h1) err('Schema', `headline ungleich H1: ${d.url}`); }
        if (n['@type'] === 'BreadcrumbList') { n.itemListElement.forEach((x, i) => { if (x.position !== i + 1 || !x.name || !isUrl(x.item)) err('Schema', `Brotkrume ${i + 1}: ${d.url}`); }); const vis = d.links(d.main.slice(d.main.indexOf('class="brot"'), d.main.indexOf('</nav>'))).map((l) => l.text); if (vis.some((v, i) => v !== n.itemListElement[i]?.name)) err('Schema', `Brotkrumen weichen vom sichtbaren Pfad ab: ${d.url}`); }
        if (n['@type'] === 'Organization') for (const f of ['name', 'url', 'logo']) if (!n[f]) err('Schema', `Organization.${f}: ${d.url}`);
        if (n['@type'] === 'WebSite') for (const f of ['name', 'url']) if (!n[f]) err('Schema', `WebSite.${f}: ${d.url}`);
      }
    }
    if (content.some((x) => x.d === d) && !/"@type":"Article"/.test(d.head)) err('Schema', `Article fehlt: ${d.url}`);
  }
  return Object.entries(schemaTypes).map(([k, v]) => `${k} ${v}`).join(', ');
});

group('Sitemap und robots.txt', () => {
  const sm = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8'); const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(base, ''));
  if (new Set(locs).size !== locs.length) err('Sitemap', 'Doppelte Einträge');
  for (const u of locs) { const d = docs[u]; if (!d) err('Sitemap', `Unbekannt: ${u}`); else if (/noindex/.test(d.robots)) err('Sitemap', `noindex in Sitemap: ${u}`); }
  for (const d of indexable) if (!locs.includes(d.url)) err('Sitemap', `Fehlt in Sitemap: ${d.url}`);
  const r = fs.readFileSync(path.join(out, 'robots.txt'), 'utf8'); if (!r.includes(`Sitemap: ${base}/sitemap.xml`)) err('Sitemap', 'Sitemap fehlt in robots.txt'); if (/^Disallow: \/\s*$/m.test(r)) err('Sitemap', 'robots.txt sperrt alles');
  return `${locs.length} Adressen`;
});

group('Barrierefreiheit und Bilder', () => {
  let svgs = 0;
  for (const d of all) {
    for (const m of d.body.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(m[0])) err('Barrierefreiheit', `Bild ohne Alternativtext: ${d.url}`);
    for (const m of d.body.matchAll(/<svg\b[^>]*>/g)) { svgs++; if (!/aria-hidden="true"/.test(m[0]) && !(/role="(img|group)"/.test(m[0]) && /aria-label="[^"]{15,}"/.test(m[0]))) err('Barrierefreiheit', `Grafik ohne Beschreibung: ${d.url}`); }
    for (const m of d.body.matchAll(/<(input|select|textarea)\b([^>]*)>/g)) { const id = attr(m[2], 'id'); const wrapped = d.body.lastIndexOf('<label', m.index) > d.body.lastIndexOf('</label>', m.index); if (!/type="hidden"/.test(m[2]) && !/aria-label/.test(m[2]) && !wrapped && !(id && d.body.includes(`for="${id}"`))) err('Barrierefreiheit', `Feld ohne Beschriftung: ${d.url}`); }
    for (const m of d.body.matchAll(/<table>([\s\S]*?)<\/table>/g)) { if (!/<th scope="col">/.test(m[1])) err('Barrierefreiheit', `Tabelle ohne Kopf: ${d.url}`); const n = (m[1].match(/<th scope="col">/g) || []).length; for (const r of m[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) { const k = (r[1].match(/<t[hd]\b/g) || []).length; if (k !== n) err('Barrierefreiheit', `Tabellenzeile mit ${k} statt ${n} Zellen: ${d.url}`); } }
  }
  return `${svgs} Grafiken`;
});

/* Inhalt */
const sent = {}, grams = {}, gramsAll = {}, words = {}; let sum = 0;
group('Textqualität', () => {
  for (const d of all) {
    const t = strip(d.main.replace(/<section class="kino"[\s\S]*?<\/section>/, ' ').replace(/<ul class="plakate"[\s\S]*?<\/ul>/, ' '));
    const ph = t.match(/\{\{|\}\}|\[\[|\]\]|:::|\bTODO\b|\bTBD\b|lorem ipsum|platzhalter|\bundefined\b|\bNaN\b|\[object|\bXXX\b/i); if (ph) err('Text', `Platzhalter „${ph[0]}“: ${d.url}`);
    if (/[—]/.test(t)) err('Text', `Geviertstrich: ${d.url}`); const gs = t.match(/.{0,20} – .{0,20}/); if (gs) warn('Text', `Gedankenstrich „${gs[0]}“: ${d.url}`);
    const aq = t.match(/.{0,15}(?<![=\w])"[^"\n]{2,40}".{0,10}/); if (aq && !/<code|<pre/.test(d.main)) warn('Text', `Gerade Anführungszeichen „${aq[0]}“: ${d.url}`);
    const dw = t.match(/(?<![\wäöüß])(\w{2,}) \1(?![\wäöüß])/i); if (dw && !/^(sie sie|die die|das das|der der)$/i.test(dw[0])) warn('Text', `Wort doppelt „${dw[0]}“: ${d.url}`);
    const sp = t.match(/\S{0,12} [,.;:!?](?= |\n|$)/); if (sp) warn('Text', `Leerzeichen vor Satzzeichen „${sp[0]}“: ${d.url}`);
    const fl = t.match(/tauchen Sie ein|in der heutigen (digitalen )?(Zeit|Welt)|(?<!„)nahtlos|revolution|Spielwechsler|zusammenfassend lässt sich|es ist wichtig zu beachten|Fazit:|ultimative|maßgeschneidert|Lassen Sie uns/i); if (fl) warn('Text', `Floskel „${fl[0]}“: ${d.url}`);
    const du = t.match(/(?<![\wäöüß])(du|dein|deine|deinen|dich|dir|euch|euer)(?![\wäöüß])/); if (du) warn('Text', `Du-Form „${du[0]}“: ${d.url}`);
  }
  for (const { p, d } of content) {
    const t = strip(d.article); const w = t.toLowerCase().match(/[a-zäöüß0-9]+/g) || []; words[p.id] = w.length; sum += w.length; if (w.length < 300) err('Text', `Nur ${w.length} Wörter: ${p.url}`);
    const shingles = (x) => { const g = new Set(); for (let i = 0; i + 5 <= x.length; i++) g.add(x.slice(i, i + 5).join(' ')); return g; };
    const prose = strip(d.article.replace(/<div class="tabelle[^"]* daten"[\s\S]*?<\/table><\/div>/g, ' ')).toLowerCase().match(/[a-zäöüß0-9]+/g) || []; grams[p.id] = shingles(prose); gramsAll[p.id] = shingles(w);
    if (prose.length < 220) err('Text', `Nur ${prose.length} Wörter ohne Empfangstabelle: ${p.url}`);
    for (const s of strip(d.article.replace(/<div class="tabelle[^"]* daten"[\s\S]*?<\/table><\/div>/g, ' ')).split(/(?<=[.!?])\s+|\n/).map((x) => x.trim()).filter((x) => x.split(' ').length > 7)) (sent[s] ??= new Set()).add(p.id);
    const kw = p.kw.split(' ').join('\\s'); const n = (t.toLowerCase().match(new RegExp(`(?<![\\wäöüß])${kw.replace(/[+&]/g, '\\$&')}(?![\\wäöüß])`, 'g')) || []).length; if (n / w.length > 0.015 && n > 6) warn('Text', `Hauptkeyword ${n}-mal in ${w.length} Wörtern: ${p.url}`);
    if (!/<section class="quellen"/.test(d.main)) err('Text', `Keine Quellen: ${p.url}`);
  }
  for (const [s, set] of Object.entries(sent)) if (set.size > 1) warn('Text', `Satz auf ${set.size} Seiten: „${s.slice(0, 110)}“ (${[...set].join(', ')})`);
  return `${sum} Wörter, je Seite ${Math.min(...Object.values(words))} bis ${Math.max(...Object.values(words))}`;
});

const similar = [];
const withTables = () => { const ids = Object.keys(gramsAll), at = new Map(), sh = new Map(); let best = [0, '', '']; ids.forEach((id, i) => { for (const x of gramsAll[id]) (at.get(x) || at.set(x, []).get(x)).push(i); }); for (const v of at.values()) for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) { const k = v[i] * 1e4 + v[j]; sh.set(k, (sh.get(k) || 0) + 1); } for (const [k, n] of sh) { const a = ids[Math.floor(k / 1e4)], b = ids[k % 1e4], s = n / Math.min(gramsAll[a].size, gramsAll[b].size); if (s > best[0]) best = [s, a, b]; } return best; };
group('Ähnlichkeit zwischen Seiten', () => {
  const ids = Object.keys(grams);
  const at = new Map(), shared = new Map(); ids.forEach((id, i) => { for (const x of grams[id]) (at.get(x) || at.set(x, []).get(x)).push(i); });
  for (const v of at.values()) for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) { const k = v[i] * 1e4 + v[j]; shared.set(k, (shared.get(k) || 0) + 1); }
  for (const [k, n] of shared) { const i = Math.floor(k / 1e4), j = k % 1e4, a = grams[ids[i]], b = grams[ids[j]], s = n / Math.min(a.size, b.size); similar.push([s, ids[i], ids[j]]); if (s > 0.15) err('Ähnlichkeit', `${(s * 100).toFixed(0)} % gleiche Wortfolgen: ${ids[i]} und ${ids[j]}`); else if (s > 0.06) warn('Ähnlichkeit', `${(s * 100).toFixed(1)} % gleiche Wortfolgen: ${ids[i]} und ${ids[j]}`); }
  similar.sort((a, b) => b[0] - a[0]); const T = withTables(); return `Fließtext höchstens ${(similar[0][0] * 100).toFixed(1)} % (${similar[0][1]}, ${similar[0][2]}), mit Empfangstabellen höchstens ${(T[0] * 100).toFixed(1)} % (${T[1]}, ${T[2]})`;
});

let weight;
group('Zugangsdaten und Filmdaten', () => {
  const geheim = fs.existsSync('.env') ? [...fs.readFileSync('.env', 'utf8').matchAll(/^\s*[A-Z_]+\s*=\s*"?([^"\r\n]{12,})"?/gm)].map((m) => m[1]) : []; let n = 0;
  for (const d of fs.readdirSync(out, { recursive: true, withFileTypes: true })) if (d.isFile() && /\.(html|js|css|json|txt|xml|svg)$/.test(d.name)) { n++; const t = fs.readFileSync(path.join(d.parentPath || d.path, d.name), 'utf8'); if (geheim.some((g) => t.includes(g)) || /eyJhbGciOi[\w-]+\.[\w-]+\./.test(t)) err('Zugangsdaten', `Schlüssel in ${d.name}`); }
  let info = `${n} Textdateien ohne Schlüssel`; if (fs.existsSync('content/data/filme.json')) { const s = JSON.parse(fs.readFileSync('content/data/filme.json', 'utf8')).stand, tage = Math.floor((Date.now() - new Date(s)) / 864e5); info += `, Filmdaten vom ${s}`; if (tage > 7) warn('Filmdaten', `${tage} Tage alt. Bitte npm run filme ausführen, Anbieter wechseln oft.`); if (tage > 150) err('Filmdaten', 'Älter als fünf Monate. TMDB begrenzt die Speicherdauer.'); if (!/not endorsed or certified by TMDB/.test(docs['/'].html) || !/JustWatch/.test(docs['/'].html)) err('Filmdaten', 'Quellenhinweis zu TMDB oder JustWatch fehlt'); }
  return info;
});

group('Seitengewicht', () => {
  const gz = (f) => zlib.gzipSync(fs.readFileSync(f)).length; const files = fs.readdirSync(path.join(out, 'assets')); const css = files.find((f) => f.endsWith('.css')), main = files.find((f) => /^main/.test(f)), tools = files.find((f) => /^tools/.test(f));
  const fonts = fs.readdirSync(path.join(out, 'assets/fonts')).map((f) => [f, fs.statSync(path.join(out, 'assets/fonts', f)).size]);
  const h = content.map(({ p }) => gz(path.join(out, p.url, 'index.html')));
  weight = { htmlGzipMax: Math.max(...h), htmlGzipAvg: Math.round(h.reduce((a, b) => a + b) / h.length), cssGzip: gz(path.join(out, 'assets', css)), mainJsGzip: gz(path.join(out, 'assets', main)), toolsJsGzip: gz(path.join(out, 'assets', tools)), fonts };
  for (const d of all) if (/<script[^>]*main\.[^>]*\basync\b/.test(d.head)) err('Skript', `Hauptskript mit async lädt unzuverlässig (Menü, Inhaltsverzeichnis): ${d.url}`);
  const third = all.flatMap((d) => [...d.html.matchAll(/<(?:script|link|img|iframe)\b[^>]*(?:src|href)="(https?:[^"]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith(base))); if (third.length) err('Gewicht', `Fremde Ressourcen: ${[...new Set(third)].join(', ')}`);
  return `HTML höchstens ${(weight.htmlGzipMax / 1024).toFixed(1)} KB, CSS ${(weight.cssGzip / 1024).toFixed(1)} KB, JS ${((weight.mainJsGzip + weight.toolsJsGzip) / 1024).toFixed(1)} KB (komprimiert), keine Dateien von fremden Servern`;
});

if (launch) group('Angaben für den Start', () => {
  const o = cfg.operator; for (const f of ['name', 'street', 'city', 'email']) if (!o[f]) err('Start', `site.config.mjs: operator.${f} fehlt`); if (!cfg.hosting.provider) err('Start', 'site.config.mjs: hosting.provider fehlt');
  for (const u of ['/impressum/', '/datenschutz/', '/kontakt/']) if (/vor der Veröffentlichung eingetragen/.test(docs[u].html)) err('Start', `Betreiberangaben fehlen auf ${u}`);
});

const rep = { checkedAt: new Date().toISOString(), documents: all.length, indexable: indexable.length, checks, errors, warnings, words, inboundText: Object.fromEntries(pages.map((p) => [p.url, [...(inboundText[p.url] || [])]])), edges, external: Object.fromEntries(Object.entries(ext).map(([u, s]) => [u, [...s]])), schemaTypes, similar: similar.slice(0, 15).map(([s, a, b]) => [+(s * 100).toFixed(2), a, b]), weight };
fs.writeFileSync('docs/check-report.json', JSON.stringify(rep, null, 1));
for (const c of checks) console.log(`${c.errors ? 'FEHLER' : c.warnings ? 'Hinweis' : 'ok     '} ${c.name}${c.info ? ': ' + c.info : ''}${c.errors || c.warnings ? ` [${c.errors} Fehler, ${c.warnings} Hinweise]` : ''}`);
for (const e of errors.slice(0, 80)) console.log(`FEHLER  ${e.g}: ${e.m}`); for (const w of warnings.slice(0, 120)) console.log(`Hinweis ${w.g}: ${w.m}`);
console.log(`\n${errors.length} Fehler, ${warnings.length} Hinweise`); if (errors.length) process.exitCode = 1;
