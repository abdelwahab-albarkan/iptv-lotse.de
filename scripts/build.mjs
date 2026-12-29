// Baut die Website nach dist/. Aufruf: npm run build   (Entwurf mit fehlenden Seiten: node scripts/build.mjs --draft)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Resvg } from '@resvg/resvg-js';
import cfg from '../site.config.mjs';
import { hubs, pages } from '../content/plan.mjs';
import { render } from './content.mjs';
import * as T from '../src/templates.mjs';

const t0 = Date.now(), draft = process.argv.includes('--draft'), out = 'dist', errors = [];
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
/* Nur geänderte Dateien schreiben und Veraltetes erst am Ende entfernen. So stören weder OneDrive noch ein laufender Vorschauserver. */
const kept = new Set();
const retry = (fn) => { for (let i = 0; ; i++) try { return fn(); } catch (e) { if (i > 19 || !['EPERM', 'EBUSY', 'EACCES', 'ENOTEMPTY'].includes(e.code)) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100); } };
const save = (f, data) => { const b = Buffer.from(data); kept.add(path.resolve(f)); fs.mkdirSync(path.dirname(f), { recursive: true }); if (fs.existsSync(f) && retry(() => fs.readFileSync(f)).equals(b)) return; retry(() => fs.writeFileSync(f, b)); };
const write = (u, s) => save(path.join(out, u.endsWith('/') ? u + 'index.html' : u), s);

/* Dateien mit Prüfsumme im Namen: dürfen dauerhaft zwischengespeichert werden */
const css = fs.readFileSync('src/styles.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '');
const assets = {};
const put = (key, name, ext, s) => { assets[key] = `/assets/${name}.${hash(s)}.${ext}`; write(assets[key], s); };
put('css', 'stil', 'css', css); put('main', 'main', 'js', fs.readFileSync('src/main.js', 'utf8')); put('tools', 'tools', 'js', fs.readFileSync('src/tools.js', 'utf8')); put('kino', 'kino', 'js', fs.readFileSync('src/kino.js', 'utf8'));
// Filme für die Startseite: von `npm run filme` vorbereitet. Fehlen sie, beginnt die Startseite mit dem Fernseher.
const FD = 'content/data/filme.json'; if (fs.existsSync(FD)) { assets.filmdaten = JSON.parse(fs.readFileSync(FD, 'utf8')); assets.filme = '/assets/filme/'; for (const f of fs.readdirSync('content/data/filme')) write('/assets/filme/' + f, fs.readFileSync(path.join('content/data/filme', f))); }
if (fs.existsSync('src/assets/tmdb.svg')) { assets.tmdb = '/assets/img/tmdb.svg'; write(assets.tmdb, fs.readFileSync('src/assets/tmdb.svg')); }
assets.fotos = Object.fromEntries(fs.readdirSync('src/assets/fotos').map((f) => { const d = fs.readFileSync(path.join('src/assets/fotos', f)), u = `/assets/fotos/${f.replace('.webp', '')}.${hash(d)}.webp`; write(u, d); return [f.replace('.webp', ''), u]; }));
for (const f of fs.readdirSync('src/assets/fonts')) save(path.join(out, 'assets/fonts', f), fs.readFileSync(path.join('src/assets/fonts', f)));

/* Inhalte */
const metas = {}; const missing = [];
const load = (f) => { const m = render(f); for (const p of m.problems) errors.push(`${f}: ${p}`); return m; };
for (const p of pages) { const f = `content/pages/${p.id}.md`; if (!fs.existsSync(f)) { missing.push(p.id); if (!draft) errors.push(`Text fehlt: ${f}`); continue; } metas[p.id] = load(f); }
const ready = pages.filter((p) => metas[p.id]);

const index = ready.map((p) => ({ n: p.tafel, t: p.h1, u: p.url, d: metas[p.id].desc, k: '' }));
const kw = JSON.parse(fs.readFileSync('content/keywords.json', 'utf8')).secondary;
index.forEach((x, i) => { const p = ready[i]; x.k = [p.kw, ...kw[p.id]].join(' '); });
for (const h of hubs) if (!h.contentPage) index.push({ n: h.tafel, t: h.h1, u: h.url, d: `Alle Seiten im Bereich ${h.name}.`, k: h.name });
put('index', 'suche', 'json', JSON.stringify(index));

for (const p of ready) write(p.url, T.article(p, metas[p.id], assets));
for (const h of hubs) if (!h.contentPage) { const f = `content/hubs/${h.id}.md`; if (fs.existsSync(f)) write(h.url, T.hubPage(h, load(f), metas, assets)); else if (!draft) errors.push(`Text fehlt: ${f}`); }

const statics = [
  { id: 'ueber-uns', url: '/ueber-uns/', h1: 'Über IPTV-Lotse', title: 'Über IPTV-Lotse', index: true },
  { id: 'so-arbeiten-wir', url: '/so-arbeiten-wir/', h1: 'So arbeiten wir', title: 'So arbeiten wir: Redaktion und Quellen', index: true },
  { id: 'kontakt', url: '/kontakt/', h1: 'Kontakt', title: 'Kontakt', index: true },
  { id: 'impressum', url: '/impressum/', h1: 'Impressum', title: 'Impressum', index: false },
  { id: 'datenschutz', url: '/datenschutz/', h1: 'Datenschutz', title: 'Datenschutzerklärung', index: false },
];
const op = cfg.operator, vorhanden = op.name && op.street && op.city && op.email;
const fill = {
  IMPRESSUM: vorhanden ? `<p>${[op.name, op.representative && `Vertreten durch: ${op.representative}`, op.street, op.city, op.country].filter(Boolean).map(T.esc).join('<br>')}</p><h2 id="kontakt">Kontakt</h2><p>E-Mail: <a href="mailto:${op.email}">${op.email}</a>${op.phone ? `<br>Telefon: ${T.esc(op.phone)}` : ''}</p>${op.register ? `<h2 id="register">Register</h2><p>${T.esc(op.register)}</p>` : ''}${op.vatId ? `<h2 id="ust">Umsatzsteuer-Identifikationsnummer</h2><p>${T.esc(op.vatId)}</p>` : ''}<h2 id="verantwortlich">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2><p>${T.esc(op.editorResponsible || `${op.name}, Anschrift wie oben`)}</p>` : '<div class="kasten achtung"><p class="kasten-t">Diese Website ist noch nicht gestartet</p><p>Die Angaben zum Betreiber werden vor der Veröffentlichung eingetragen. Bis dahin ist dies eine Vorschau.</p></div>',
  EMAIL: op.email ? `<a href="mailto:${op.email}">${op.email}</a>` : '<strong>Die E-Mail-Adresse wird vor der Veröffentlichung eingetragen.</strong>',
  VERANTWORTLICH: vorhanden ? `${T.esc(op.name)}, ${T.esc(op.street)}, ${T.esc(op.city)}` : '<strong>Die Angaben werden vor der Veröffentlichung eingetragen.</strong>',
  HOSTER: cfg.hosting.provider ? `${T.esc(cfg.hosting.provider)}${cfg.hosting.address ? ', ' + T.esc(cfg.hosting.address) : ''}` : '<strong>Der Name des Hosters wird vor der Veröffentlichung eingetragen.</strong>',
};
for (const s of statics) { const f = `content/static/${s.id}.md`; if (!fs.existsSync(f)) { if (!draft) errors.push(`Text fehlt: ${f}`); continue; } const m = load(f); m.html = m.html.replace(/(?:<p>)?\{\{(IMPRESSUM)\}\}(?:<\/p>)?/g, (_, k) => fill[k]).replace(/\{\{([A-Z]+)\}\}/g, (_, k) => fill[k] ?? errors.push(`Platzhalter ${k}`)); write(s.url, T.staticPage(s, m, assets)); }
if (fs.existsSync('content/home.md')) write('/', T.home(load('content/home.md'), metas, assets)); else if (!draft) errors.push('content/home.md fehlt');
write('/inhalt/', T.allPages(assets)); write('/suche/', T.searchPage(assets)); write('/404.html', T.notFound(assets));

/* Bilder */
const svgLogo = T.logo.replace(' aria-hidden="true"', ' xmlns="http://www.w3.org/2000/svg"'); write('/favicon.svg', svgLogo);
const fontFiles = ['src/fonts-og/sofia-800.ttf', 'src/fonts-og/atkinson-400.ttf']; const cache = '.cache/og'; fs.mkdirSync(cache, { recursive: true });
const png = (svg, w) => { const f = path.join(cache, hash(svg + w) + '.png'); if (!fs.existsSync(f)) fs.writeFileSync(f, new Resvg(svg, { fitTo: { mode: 'width', value: w }, font: { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Atkinson Hyperlegible Next' } }).render().asPng()); return fs.readFileSync(f); };
const wrap = (s, n) => { const L = ['']; for (const w of s.split(' ')) { if ((L.at(-1) + ' ' + w).trim().length > n) L.push(w); else L[L.length - 1] = (L.at(-1) + ' ' + w).trim(); } return L; };
const inner = svgLogo.replace(/<svg[^>]*>|<\/svg>/g, '');
const og = (nr, title) => { const L = wrap(title, 25), fs1 = L.length > 3 ? 76 : 92; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#14206b"/>${nr ? `<text x="80" y="170" font-family="Sofia Sans Semi Condensed" font-weight="800" font-size="120" fill="#ffd21f">${nr}</text>` : ''}${L.map((l, i) => `<text x="80" y="${(nr ? 285 : 220) + i * (fs1 + 2)}" font-family="Sofia Sans Semi Condensed" font-weight="800" font-size="${fs1}" fill="#fff">${T.esc(l)}</text>`).join('')}<g transform="translate(990 60) scale(2.8)">${inner.replace('fill="#14206b"', 'fill="#22318c"')}</g>${['#d2332b', '#17804a', '#ffd21f', '#2147c7'].map((c, i) => `<rect x="${i * 300}" y="606" width="300" height="24" fill="${c}"/>`).join('')}<text x="1120" y="575" text-anchor="end" font-family="Atkinson Hyperlegible Next" font-size="32" fill="#c6d3ff">iptv-lotse.de</text></svg>`; };
for (const p of ready) save(path.join(out, `assets/og/${p.tafel}.png`), png(og(p.tafel, p.h1), 1200));
for (const h of hubs) if (!h.contentPage) save(path.join(out, `assets/og/${h.tafel}.png`), png(og(h.tafel, h.h1), 1200));
save(path.join(out, 'assets/og/start.png'), png(og('', 'Fernsehen über das Internet, verständlich erklärt'), 1200));
const quad = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#fff"/><g transform="translate(0 5)">${inner}</g></svg>`;
save(path.join(out, 'favicon.png'), png(quad, 48)); save(path.join(out, 'apple-touch-icon.png'), png(quad, 180)); save(path.join(out, 'assets/img/logo.png'), png(quad, 512));

/* Sitemap, robots.txt, Servereinstellungen */
const sm = [['/', cfg.published], ...hubs.filter((h) => !h.contentPage).map((h) => [h.url, cfg.published]), ...ready.map((p) => [p.url, metas[p.id].updated > cfg.published ? metas[p.id].updated : cfg.published]), ...statics.filter((s) => s.index).map((s) => [s.url, cfg.published])];
write('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm.map(([u, d]) => `<url><loc>${cfg.baseUrl}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${cfg.baseUrl}/sitemap.xml\n`);
if (cfg.indexNowKey) write(`/${cfg.indexNowKey}.txt`, cfg.indexNowKey);
const csp = "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";
write('/_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Content-Security-Policy: ${csp}\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
write('/.htaccess', `ErrorDocument 404 /404.html\nOptions -Indexes\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]\nRewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]\nRewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]\n</IfModule>\n<IfModule mod_headers.c>\nHeader set X-Content-Type-Options "nosniff"\nHeader set Referrer-Policy "strict-origin-when-cross-origin"\nHeader set Content-Security-Policy "${csp}"\n<FilesMatch "\\.(css|js|json|woff2|png|svg)$">\nHeader set Cache-Control "public, max-age=2592000"\n</FilesMatch>\n</IfModule>\n<IfModule mod_deflate.c>\nAddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml application/xml\n</IfModule>\n`);

/* Veraltete Dateien und leere Ordner entfernen */
for (const d of fs.readdirSync(out, { recursive: true, withFileTypes: true })) { const f = path.resolve(d.parentPath || d.path, d.name); if (d.isFile() && !kept.has(f)) retry(() => fs.rmSync(f, { force: true })); }
for (const d of fs.readdirSync(out, { recursive: true, withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => path.resolve(x.parentPath || x.path, x.name)).sort((a, b) => b.length - a.length)) if (!fs.readdirSync(d).length) retry(() => fs.rmdirSync(d));

const files = fs.readdirSync(out, { recursive: true, withFileTypes: true }).filter((d) => d.isFile()); const bytes = files.reduce((a, d) => a + fs.statSync(path.join(d.parentPath || d.path, d.name)).size, 0);
const rep = { builtAt: new Date().toISOString(), node: process.version, contentPages: ready.length, missing, files: files.length, megabytes: +(bytes / 1e6).toFixed(2), seconds: +((Date.now() - t0) / 1000).toFixed(1), words: Object.fromEntries(ready.map((p) => [p.id, metas[p.id].words])), links: Object.fromEntries(ready.map((p) => [p.id, metas[p.id].outLinks])), cited: Object.fromEntries(ready.map((p) => [p.id, metas[p.id].cited])), errors };
fs.writeFileSync('docs/build-report.json', JSON.stringify(rep, null, 1));
console.log(`${ready.length} von ${pages.length} Inhaltsseiten, ${files.length} Dateien, ${rep.megabytes} MB, ${rep.seconds} s${missing.length ? `, ${missing.length} fehlen` : ''}`);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
