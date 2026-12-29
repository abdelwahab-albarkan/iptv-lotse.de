// Erstellt die Berichte in docs/ aus den Prüfergebnissen. Aufruf: npm run build && npm run check && npm run reports
// Alle Zahlen stammen aus docs/build-report.json, docs/check-report.json, docs/external-links.json und den Texten selbst.
import fs from 'node:fs';
import cfg from '../site.config.mjs';
import { pages, hubs, byId, merged } from '../content/plan.mjs';
import { sources } from '../content/sources.mjs';
import { parse } from './content.mjs';
import { writeCsv } from './csv.mjs';

const json = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const build = json('docs/build-report.json'), check = json('docs/check-report.json'), ext = json('docs/external-links.json', { results: [] }), manual = json('docs/external-links-manual.json', {});
if (!build || !check) { console.error('Bitte zuerst npm run build und npm run check ausführen.'); process.exit(1); }
const day = (s) => s.slice(0, 10), today = day(check.checkedAt);
const kw = JSON.parse(fs.readFileSync('content/keywords.json', 'utf8')).secondary;
const hub = Object.fromEntries(hubs.map((h) => [h.id, h])), byUrl = Object.fromEntries(pages.map((p) => [p.url, p]));
const count = (s, r) => (s.match(r) || []).length, avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const table = (head, rows) => `| ${head.join(' | ')} |\n|${head.map(() => '---').join('|')}|\n${rows.map((r) => `| ${r.map((c) => String(c ?? '').replace(/\|/g, '\\|')).join(' | ')} |`).join('\n')}\n`;
const md = (f, s) => fs.writeFileSync(`docs/${f}`, s.replace(/\n{3,}/g, '\n\n'));

/* Datensatz je Seite */
const LEGAL = new Set(['ist-iptv-legal', 'iptv-strafe', 'iptv-vpn', 'serioese-iptv-anbieter-erkennen', 'illegales-iptv-risiken', 'iptv-nachverfolgen', 'streaming-eu-ausland-recht', 'rundfunkbeitrag-internet-tv', 'nebenkostenprivileg', 'nebenkostenprivileg-eigentuemer', 'kabelanschluss-kuendigen', 'tv-abo-kuendigen', 'm3u-playlist-legal', 'iptv-aufnehmen', 'iptv-aufnehmen-pc', 'iptv-box']);
const data = pages.map((p) => {
  const m = parse(`content/pages/${p.id}.md`), b = m.body, cited = build.cited[p.id] || [];
  const out = check.edges.filter((e) => e[0] === p.url), inn = check.inboundText[p.url] || [];
  return { p, m, b, cited, out, inn, words: check.words[p.id], updated: m.updated || cfg.checked, faq: count(b, /^### .*\?/gm), tables: count(b, /^\|[-| :]+\|$/gm), steps: count(b, /^\d+\. /gm), h2: count(b, /^## /gm), prices: count(b, /\d(?:,\d\d)? (?:€|Euro)/g), open: count(b, /nicht geprüft|nicht genannt|nicht bekannt|keine offizielle|keine eindeutige|siehe Anbieter|haben wir nicht|können wir nicht|keine Zusage|in keiner offiziellen/gi), legal: LEGAL.has(p.id) };
});

/* 1. Inhaltsverzeichnis */
writeCsv('docs/content-inventory.csv', ['page_number', 'tafel', 'url', 'cluster', 'title', 'h1', 'meta_description', 'primary_keyword', 'content_type', 'search_intent', 'intent_type', 'priority', 'words', 'h2_sections', 'faq_questions', 'tables', 'sources_cited', 'text_links_out', 'text_links_in', 'last_checked', 'legal_review', 'price_review', 'source_file'], data.map((d) => ({
  page_number: d.p.nr, tafel: d.p.tafel, url: cfg.baseUrl + d.p.url, cluster: hub[d.p.hub].name, title: d.p.title, h1: d.p.h1, meta_description: d.m.desc, primary_keyword: d.p.kw, content_type: d.p.type, search_intent: d.p.intent, intent_type: d.p.it, priority: d.p.prio, words: d.words, h2_sections: d.h2, faq_questions: d.faq, tables: d.tables, sources_cited: d.cited.length, text_links_out: d.out.length, text_links_in: d.inn.length, last_checked: d.updated, legal_review: d.legal ? 'required' : '', price_review: d.prices > 2 ? 'quarterly' : '', source_file: `content/pages/${d.p.id}.md`,
})));

/* 2. Interne Verlinkung */
const cluster = (u) => byUrl[u]?.hub ?? hubs.find((h) => h.url === u)?.id ?? 'service';
writeCsv('docs/internal-linking-map.csv', ['from_url', 'from_cluster', 'to_url', 'to_cluster', 'anchor_text', 'relation'], check.edges.map(([a, b, t]) => ({ from_url: a, from_cluster: cluster(a), to_url: b, to_cluster: cluster(b), anchor_text: t, relation: cluster(a) === cluster(b) ? 'same cluster' : 'cross cluster' })));
const same = check.edges.filter(([a, b]) => cluster(a) === cluster(b)).length, anchors = {};
for (const [, b, t] of check.edges) ((anchors[b] ??= {})[t] = (anchors[b][t] || 0) + 1);
const rep = Object.entries(anchors).flatMap(([u, o]) => Object.entries(o).map(([t, n]) => [u, t, n])).filter((x) => x[2] > 3).sort((a, b) => b[2] - a[2]);
const inCounts = data.map((d) => d.inn.length), outCounts = data.map((d) => d.out.length);
md('internal-linking-map.md', `# Internal linking map

As of ${today}. Full list with anchor text: \`docs/internal-linking-map.csv\` (${check.edges.length} contextual links).

## How the system works

- **Header, footer and breadcrumbs** connect every page with its category and with the most important guides.
- **Category pages** list every page of their cluster, so no page is orphaned. Every page is at most two clicks from the home page.
- **Contextual links** sit inside the article text. They are the links counted below.
- **"Passt dazu"** shows four related pages at the end of each article. They come from \`content/plan.mjs\` and are not counted below.
- **Next and previous** links follow the page numbers within a cluster.

## Key figures

${table(['Measure', 'Value'], [['Contextual links', check.edges.length], ['Within the same cluster', `${same} (${Math.round((same / check.edges.length) * 100)} %)`], ['Between clusters', check.edges.length - same], ['Outgoing links per page', `${Math.min(...outCounts)} to ${Math.max(...outCounts)}, average ${avg(outCounts).toFixed(1)}`], ['Pages linking to each page', `${Math.min(...inCounts)} to ${Math.max(...inCounts)}, average ${avg(inCounts).toFixed(1)}`]])}
## Clusters

${table(['Cluster', 'Hub', 'Pages', 'Links inside', 'Links to other clusters', 'Links from other clusters'], hubs.map((h) => { const f = check.edges; return [h.name, h.url, pages.filter((p) => p.hub === h.id).length, f.filter(([a, b]) => cluster(a) === h.id && cluster(b) === h.id).length, f.filter(([a, b]) => cluster(a) === h.id && cluster(b) !== h.id).length, f.filter(([a, b]) => cluster(a) !== h.id && cluster(b) === h.id).length]; }))}
## Most linked pages

These are the main guides that the supporting pages point to.

${table(['Page', 'Primary keyword', 'Linking pages'], [...data].sort((a, b) => b.inn.length - a.inn.length).slice(0, 15).map((d) => [d.p.url, d.p.kw, d.inn.length]))}
## Least linked pages

${table(['Page', 'Linking pages'], [...data].sort((a, b) => a.inn.length - b.inn.length).slice(0, 10).map((d) => [d.p.url, d.inn.map((u) => u).join('<br>')]))}
## Repeated anchor texts

${rep.length ? `Anchors used more than three times for the same page:\n\n${table(['Page', 'Anchor', 'Times'], rep)}` : 'No anchor text is used more than three times for the same page.\n'}`);

/* 3. Quellen */
const status = Object.fromEntries(ext.results.map((r) => [r.url, r])), used = {};
for (const d of data) for (const k of d.cited) (used[k] ??= []).push(d.p.url);
const KIND = { anbieter: 'provider or manufacturer', gesetz: 'statute', behoerde: 'authority or official body', norm: 'technical standard', fachportal: 'trade publication', kanzlei: 'law firm', projekt: 'project documentation', eigen: 'own measurement' };
const link = (u) => { if (!u) return 'no link'; const r = status[u], m = manual[u]; if (m) return `opened in browser ${m.date}`; if (!r) return 'not checked'; return r.status === 200 ? `HTTP 200 on ${day(ext.checkedAt)}` : r.status ? `HTTP ${r.status}, not confirmed` : 'no answer'; };
const src = Object.entries(sources).filter(([k]) => used[k]).map(([k, s]) => ({ key: k, title: s.t, publisher: s.p, url: s.u || '', source_type: k === 'cuii' ? 'private clearing body' : KIND[s.art] || s.art, accessed: s.checked, link_status: link(s.u), cited_on_pages: used[k].length, pages: used[k].join(' ') })).sort((a, b) => b.cited_on_pages - a.cited_on_pages);
writeCsv('docs/verified-sources.csv', ['key', 'title', 'publisher', 'url', 'source_type', 'accessed', 'link_status', 'cited_on_pages', 'pages'], src);
const kinds = {}; for (const s of src) (kinds[s.source_type] ??= []).push(s);
md('verified-sources.md', `# Sources cited on the website

As of ${today}. ${src.length} sources are cited in the ${data.length} articles. The CSV version with all pages is \`docs/verified-sources.csv\`.

"Accessed" is the day the source was read for the articles. "Link" shows how the address was checked last.

${Object.entries(kinds).sort((a, b) => b[1].length - a[1].length).map(([k, v]) => `## ${k[0].toUpperCase() + k.slice(1)} (${v.length})\n\n${table(['Source', 'Publisher', 'Accessed', 'Link', 'Pages'], v.map((s) => [s.url ? `[${s.title}](${s.url})` : s.title, s.publisher, s.accessed, s.link_status, s.cited_on_pages]))}`).join('\n')}
## Limits

- Prices from trade publications are used where the provider's own page could not be read. The article text names the publication.
- Own measurement means the public stream descriptions of tagesschau24, ARD-alpha and hr-fernsehen, read on 25 December 2026. Raw data: \`research/measurements/public-streams.json\`.
- A working link does not prove that the page still says the same. Prices and package contents need a new check at regular intervals.
`);

/* 4. Technisches Audit */
const w = check.weight, kb = (n) => `${(n / 1024).toFixed(1)} KB`, fontKb = w.fonts.filter((f) => /woff2$/.test(f[0]));
const op = cfg.operator, ready = op.name && op.street && op.city && op.email && cfg.hosting.provider;
const E = { 'Inhaltsseiten vorhanden': 'All content pages exist and are indexable', 'Titel und Beschreibungen': 'Titles and meta descriptions unique and present', 'Überschriften und IDs': 'One H1 per page, no skipped heading levels, unique IDs', 'Interne Links und Sprungziele': 'Internal links and anchor targets', 'Interne Verlinkung der Inhaltsseiten': 'Contextual linking and click depth', 'Canonical, Open Graph, Twitter': 'Canonical, Open Graph and Twitter tags', 'Strukturierte Daten': 'Structured data', 'Sitemap und robots.txt': 'XML sitemap and robots.txt', 'Barrierefreiheit und Bilder': 'Accessibility basics and image texts', 'Textqualität': 'Text checks', 'Ähnlichkeit zwischen Seiten': 'Overlap between pages', 'Seitengewicht': 'Page weight and third-party files' };
md('technical-seo-audit.md', `# Technical SEO audit

As of ${today}. Based on the built website in \`dist/\` (${check.documents} HTML documents, ${check.indexable} indexable). Repeat with \`npm run build\`, \`npm run check\`, \`npm run check:links\`, \`npm run reports\`.

**Result: ${check.errors.length} errors, ${check.warnings.length} notes.**${ready ? '' : ' The site is not ready to publish yet: the operator and hosting details are missing.'}

## Automated checks

${table(['Check', 'Errors', 'Notes', 'Details (German)'], check.checks.map((c) => [E[c.name] || c.name, c.errors, c.warnings, c.info]))}
${check.warnings.length ? `Notes:\n\n${check.warnings.map((x) => `- ${x.g}: ${x.m}`).join('\n')}\n` : ''}
## Indexing

- Indexable: home page, ${hubs.filter((h) => !h.contentPage).length} category pages, ${data.length} content pages and 3 service pages (about, contact, editorial policy).
- \`noindex, follow\`: legal notice, privacy policy, search, page directory and 404 page. They have no search value.
- The hub for cluster 700 is itself a content page, which is why there are ${hubs.length - 1} separate category pages for ${hubs.length} clusters.
- Every indexable page has a self-referencing canonical. The sitemap contains exactly the indexable pages.

## Structured data

${table(['Type', 'Documents'], Object.entries(check.schemaTypes))}
FAQ markup is left out on purpose. Google has limited FAQ rich results to well-known government and health websites and no longer shows HowTo results ([Google Search Central, August 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes)). The questions remain visible in the text.

## Performance

${table(['File', 'Compressed size'], [['HTML, largest page', kb(w.htmlGzipMax)], ['HTML, average', kb(w.htmlGzipAvg)], ['CSS', kb(w.cssGzip)], ['Main script', kb(w.mainJsGzip)], ['Calculators and search, only where needed', kb(w.toolsJsGzip)], ...fontKb.map(([n, s]) => [n, kb(s)])])}
- No third-party files, no cookies, no tracking.
- Diagrams are inline SVG and need no extra request.
- **Core Web Vitals are not measured.** The preview browser returned no values. Run PageSpeed Insights after launch. Field data needs real visitors.

## Checked in the browser on 25 December 2026

This section is a record and is not renewed by the script.

- All 177 documents at 320, 390, 768 and 1280 pixels after the redesign: no horizontal overflow, menu opens, table of contents opens on desktop.
- Home page: all 36 combinations of the three questions fit the screen in the photo at 320, 360, 390, 1024 and 1280 pixels.
- Instant search by keyboard, channel filter and empty results: work as expected.
- Text contrast of all colour pairs in use: at least 4.5 to 1.
- Screenshots reviewed at 320, 390, 768, 1024, 1280 and 1440 pixels: home, comparison, guide, channel page, section pages, menu, footer.

## Fixed in the final round

- The main script loaded with \`async\` and sometimes missed its start signal. The mobile menu then did not open. It now loads reliably, and \`npm run check\` guards against it.
- Wide tables now fade at the edge while more columns follow. The large comparison table fits completely on desktop.
- Category numbers such as 600 now work in the search.
- The date "Geprüft am" no longer changes when only the launch date changes.
- The build no longer fails when OneDrive or the preview server holds a file open.

## Before launch

${ready ? '- Operator and hosting details are filled in.' : '- Fill in `operator` and `hosting` in `site.config.mjs`. `npm run check:launch` fails until then.'}
- Set up HTTPS and one host name (without www). \`dist/.htaccess\` does this on Apache, \`dist/_headers\` sets security headers on Netlify and Cloudflare Pages.
- Submit \`${cfg.baseUrl}/sitemap.xml\` in Google Search Console.
`);

/* 5. Inhaltsaudit */
const single = data.filter((d) => d.cited.length < 2), legal = data.filter((d) => d.legal), priced = data.filter((d) => d.prices > 2), W = data.map((d) => d.words);
const bySize = [...data].sort((a, b) => a.words - b.words);
md('content-quality-audit.md', `# Content quality audit

As of ${today}. Figures come from the article files and from \`docs/check-report.json\`.

## Overview

${table(['Measure', 'Value'], [['Content pages', data.length], ['Words in total', W.reduce((a, b) => a + b, 0).toLocaleString('en')], ['Words per page', `${Math.min(...W)} to ${Math.max(...W)}, average ${Math.round(avg(W))}`], ['Pages with a table', data.filter((d) => d.tables).length], ['Pages with numbered steps', data.filter((d) => d.steps >= 3).length], ['Pages with questions and answers', data.filter((d) => d.faq).length], ['Sources per page', `${Math.min(...data.map((d) => d.cited.length))} to ${Math.max(...data.map((d) => d.cited.length))}, average ${avg(data.map((d) => d.cited.length)).toFixed(1)}`], ['Pages that openly mark something as unverified', data.filter((d) => d.open).length], ['Highest text overlap between two pages', `${check.similar[0][0]} % (${check.similar[0][1]}, ${check.similar[0][2]})`]])}
Length follows the question. The shortest page is ${bySize[0].p.url} (${bySize[0].words} words), the longest ${bySize.at(-1).p.url} (${bySize.at(-1).words} words).

## What was done

- **Proofreading:** the first 100 pages, the home page, category pages and service pages were read in full. Corrected were unsupported statements such as "most often" or "in most cases", awkward sentences, a duplicate sentence and captions that did not match their diagram.
- **Channel pages:** the 60 pages in the section Sender were written from fact sheets (\`content/data/sender.json\`) and compared with the channel pages of Netzwelt as a second source (\`research/channels/compare.mjs\`). Differences were corrected or named in the text.
- **Numbers:** amounts were compared with the saved source texts. Amounts that do not appear in a source are own calculations or marked examples.
- **Spelling:** words that occur in no source text were listed and reviewed.
- **Overlap:** one primary keyword and one search intent per page. ${merged.length} topic groups were merged into existing pages instead of getting their own page (\`docs/architecture.md\`).
- **No invented tests:** third-party test results are attributed. The site says openly that it has not tested the services itself.

This was a check by an AI system, the same one that wrote the texts. It does not replace an editor.

## Needs human review

### Legal review required (${legal.length} pages)

${legal.map((d) => `- ${d.p.url}`).join('\n')}

The legal notice and the privacy policy also need a legal check.

### Prices to recheck every quarter (${priced.length} pages)

All prices are as of 25 December 2026.

${priced.map((d) => `- ${d.p.url}`).join('\n')}

### Pages with only one source (${single.length})

${single.map((d) => `- ${d.p.url} (${d.cited.map((k) => sources[k].p).join(', ')})`).join('\n')}

They mostly give general instructions. A second source would strengthen them.

## Known limits

- Device menus are described from documentation and trade reports. They change with updates and were not tried on real devices.
- Some provider pages could not be read automatically, for example 1und1.de. The articles use named trade publications there.
- The stream measurement covers three public broadcasters and short samples.
- The research recommended 40 pages to start with. The site has ${data.length} as requested. The next steps are in \`docs/expansion-plan.md\`. Pages with low priority should be judged by their Search Console data after six months.
`);

/* 6. Build-Bericht */
md('production-build-report.md', `# Production build report

${table(['Item', 'Value'], [['Built', build.builtAt.replace('T', ' ').slice(0, 16) + ' UTC'], ['Node.js', build.node], ['Content pages', `${build.contentPages} of ${pages.length}`], ['Missing texts', build.missing.length], ['Build errors', build.errors.length], ['Files in `dist/`', build.files], ['Size', `${build.megabytes} MB, mostly preview images for social networks`], ['Build time', `${build.seconds} s`], ['HTML documents', check.documents], ['Indexable', check.indexable], ['Errors in the check', check.errors.length], ['Notes in the check', check.warnings.length], ['External addresses', `${Object.keys(check.external).length}, of which ${Object.keys(check.external).filter((u) => status[u]?.status === 200 || manual[u]).length} confirmed`], ['Launch check', ready ? 'operator details present' : 'fails, operator and hosting details are missing']])}
## Commands

${table(['Command', 'Purpose'], [['`npm run build`', 'validates the architecture and builds the website into `dist/`'], ['`npm run check`', 'checks the built website'], ['`npm run check:links`', 'checks all external links'], ['`npm run check:launch`', 'additionally checks operator and hosting details'], ['`npm run reports`', 'writes these reports'], ['`npm run dev`', 'preview at http://localhost:4390']])}
## Deliverables

${table(['Deliverable', 'File'], [['Website', '`dist/`'], ['Content inventory', '`docs/content-inventory.csv`'], ['Content matrix', '`docs/content-matrix.csv`'], ['Keyword-to-URL mapping', '`docs/keyword-to-url-mapping.csv`'], ['Internal linking map', '`docs/internal-linking-map.csv`, `docs/internal-linking-map.md`'], ['Technical SEO audit', '`docs/technical-seo-audit.md`'], ['Content quality audit', '`docs/content-quality-audit.md`'], ['Verified sources', '`docs/verified-sources.csv`, `docs/verified-sources.md`'], ['Deployment instructions', '`docs/deployment.md`'], ['Build report', '`docs/production-build-report.md`']])}`);
console.log(`Berichte geschrieben: ${data.length} Seiten, ${check.edges.length} Textlinks, ${src.length} Quellen, ${legal.length} Seiten mit Rechtsprüfung, ${priced.length} mit Preisen, ${single.length} mit nur einer Quelle.`);
