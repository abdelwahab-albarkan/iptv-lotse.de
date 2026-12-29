import fs from 'fs';
import { DATE, serps, pages, auto, serpUrl, analyse } from './lib.mjs';
import { P } from './plan.mjs'; import { read } from './csvread.mjs';
const K = read('keyword-research.csv').rows, KM = new Map(K.map(k => [k.keyword, k]));
const L = q => `["${q}"](${serpUrl(q)})`;
const stop = new Set('iptv tv die der das ist ein eine auf für mit ohne im in am und oder zu von was wie ich kann man'.split(' '));
const norm = s => [...new Set(s.toLowerCase().replace(/[^a-z0-9äöüß+ ]/g, ' ').split(/\s+/).filter(w => w && !stop.has(w)))].sort().join(' ');
const skip = /reddit|forum|aldi|media ?markt|erwischt|hausdurch|hochgenommen|github|free list|download|apk|alle sender|hot player|usb stick|testsieger|reset knopf|2\. gen|\(2|enigma2|vu\+|illegal melden|illegal vpn/;
const support = p => { const seen = new Set([norm(p.kw)]), out = []; const rank = k => (/^High/.test(k.business_relevance) ? 0 : 1) + (/People|related/.test(k.evidence_type) ? 0 : 2) + (/captured/.test(k.evidence_type) ? -3 : 0);
  for (const k of K.filter(k => k.target_page === p.path && k.keyword !== p.kw && !/^(Avoid|Low)/.test(k.business_relevance) && !skip.test(k.keyword)).sort((a, b) => rank(a) - rank(b))) { const n = norm(k.keyword); if (seen.has(n)) continue; seen.add(n); out.push(k.keyword); if (out.length === 7) break; }
  if (out.length < 3) for (const k of K.filter(k => k.target_page === p.path && k.keyword !== p.kw && !out.includes(k.keyword) && !skip.test(k.keyword)).slice(0, 4)) out.push(k.keyword); return out; };
for (const p of P) { p.diff = KM.get(p.kw).estimated_difficulty; p.basis = KM.get(p.kw).difficulty_basis; p.sup = support(p); p.n = K.filter(k => k.target_page === p.path).length; }
const head = (t, extra = '') => `# ${t}\n\nResearch date: ${DATE}. Market: Germany, language: de-DE, search engine: Google.de.${extra}\n\n`;
const stat = {}; for (const q in serps) { const a = analyse(q); a.res.forEach(r => stat[r.type] = (stat[r.type] || 0) + 1); }
const nQ = Object.keys(serps).length, nR = Object.values(stat).reduce((a, b) => a + b); const pct = n => Math.round(n / nR * 100) + '%';
const row = q => { const a = analyse(q); return `| ${L(q)} | ${a.diff} | ${a.strong} of ${a.res.length} | ${a.weak} | ${a.old} |`; };
const tab = qs => '| Query | Estimated difficulty | Providers, portals and publishers | Small sites, forums, resellers | Dated 2024 or older |\n|---|---|---|---|---|\n' + qs.map(row).join('\n') + '\n';

// ---------------------------------------------------------------- 1 overview
fs.writeFileSync('germany-market-overview.md', head('Germany market overview: IPTV and internet TV') + `## Key findings

1. **iptv-compass.de is not registered.** The .de registry returned "No such domain", so there was no site to audit. The name also needs a check before you buy it (see "Name risk").
2. **The head terms are hard to win.** Licensed providers, tariff portals and publishers fill most results for "iptv", "legale iptv anbieter" and "tv streaming anbieter vergleich".
3. **Problem, device and technology queries are more open.** For "iptv ruckelt was tun", "iptv aufnehmen" and "iptv bandbreite", Google lists small sites, forum threads and old pages.
4. **The word IPTV carries a legal shadow.** Questions about penalties and tracking appear under People Also Ask even for technical searches. A site that covers only licensed services can use this as its main trust argument.
5. **Many ranking helpers sell something.** App vendors and IPTV resellers write much of the troubleshooting and app content. Neutral, tested answers are rare in our sample.

## What was measured

- ${nQ} Google.de result pages with ${nR} listed results, captured in one browser session without login (\`hl=de\`, \`gl=de\`, \`pws=0\`).
- ${Object.keys(auto).length} autocomplete requests, which gave 982 unique suggestions.
- ${Object.values(pages).filter(x => x.status === 200).length} public web addresses opened successfully by script or browser.
- ${K.length.toLocaleString('en')} keywords, of which ${K.filter(k=>/captured/.test(k.evidence_type)).length} have their own captured result page. The difficulty of the others is transferred from the closest captured page and marked as an estimate.

Search volume, CPC, traffic, authority and backlink counts were **not verified** and are not estimated anywhere.

## Who appears in the results (observation)

| Type | Share of ${nR} listed results |
|---|---|
| Portals, publishers, shops, authorities | ${pct(stat.major)} |
| Providers and manufacturers | ${pct(stat.provider)} |
| Small sites and specialists | ${pct(stat.small)} |
| Forums and discussions | ${pct(stat.forum)} |
| Videos | ${pct(stat.video)} |
| IPTV resellers | ${pct(stat.reseller)} |
| Law firms | ${pct(stat.law)} |

Domains seen on the most result pages: YouTube (21 of 44), Reddit and other threads without a readable domain (17), iptv-anbieter.info (14), waipu.tv (14), chip.de (10), computerbild.de (9), dslweb.de (7), amazon.de (7), telekom.de (6). This describes our sample only. It is not a visibility score.

## SERP features (observation)

| Feature | Seen on |
|---|---|
| Related searches | 43 of 44 |
| People Also Ask | 42 of 44 |
| AI Overview | 35 of 44 |
| Video results | 32 of 44 |
| Notice about results removed after copyright complaints (DMCA) | 17 of 44 |
| Ads | 1 of 44 |

**What this suggests (assumption):** short answers may be read directly on Google. Pages should offer something an overview cannot replace: a calculator, a test table, a device check or dated measurements.

## Search intent

| Group | Examples | Dominant format | Fit |
|---|---|---|---|
| Compare and choose | iptv anbieter vergleich, waipu tv oder zattoo | Comparison articles, duels, videos | High |
| Fix a problem | iptv ruckelt was tun, zattoo funktioniert nicht | Step lists, help articles, threads | High |
| Use a device | iptv samsung tv app, iptv app fire tv stick | App lists, store pages | High |
| Understand technology | iptv bandbreite, iptv epg quellen, xtream codes oder m3u | Short guides, threads | Medium |
| Legal safety | ist iptv legal in deutschland, iptv strafe nutzer | Lawyer articles | Medium, with legal review |
| Buy cheap subscriptions | iptv kaufen | Reseller shops | Do not target |

Most frequent questions in our sample: "Kann IPTV nachverfolgt werden?" (7 pages), "Wie hoch ist die Strafe für illegales IPTV?" (5), "Ist IPTV legal in Germany?" (5).

## SERP opportunity analysis

The columns are counts from the captured pages (observation). The difficulty label follows a fixed rule and is an **estimate**: High = six or more strong results, five with fewer than three weak ones, or four or more law firms. Low = at most two strong and at least four weak results. Everything else is Medium.

### Dominated by major brands

${tab(['iptv', 'legale iptv anbieter', 'tv streaming anbieter vergleich', 'waipu tv kosten', 'waipu tv funktioniert nicht', 'joyn kostenlos ohne anmeldung', 'zattoo kostenlos welche sender', 'nebenkostenprivileg'])}
*Assumption:* a new site should not start here. These topics support the structure and can follow later.

### Dominated by small specialist websites

${tab(['iptv ruckelt was tun', 'xtream codes oder m3u', 'iptv epg quellen', 'm3u playlist deutsche sender kostenlos', 'iptv samsung tv app', 'iptv app fire tv stick', 'dvb-i deutschland'])}
*Assumption:* Google accepts smaller sites here, so good content has a fair chance.

### Weak or outdated results

${tab(['iptv bandbreite', 'iptv aufnehmen', 'iptv vs sat bildqualität', 'smart tv ohne antennenanschluss', 'iptv vpn sinnvoll', 'iptv igmp snooping switch', 'sat ip server fritzbox'])}
*Assumption:* old dates do not prove poor quality. They suggest that no strong, current page has replaced these results.

### Realistic for a new website

First choice: ${['iptv ruckelt was tun', 'iptv bandbreite', 'iptv app fire tv stick', 'iptv samsung tv app', 'internet fernsehen wohnmobil', 'dvb-i deutschland'].map(L).join(', ')}. Second choice with commercial value: ${['waipu tv oder zattoo', 'iptv anbieter vergleich'].map(L).join(', ')}.

*Assumption:* low competition can also mean low demand. Autocomplete and related searches suggest that people search for these topics, but not how many.

## Market facts to handle carefully

| Fact | Source | Status |
|---|---|---|
| DVB-I: the planned September 2026 start did not happen and no new date is announced | [Netzwelt, 11.12.2026](https://www.netzwelt.de/live-tv-anbieter/dvb-i.html) | Reported by one publisher; an [it-dock.de](https://www.it-dock.de/) article from 15.10.2026 still expected a 2026 start |
| Zattoo: Smart HD 6.99, Premium 9.99, Ultimate 13.99 euros per month | [zattoo.com](https://zattoo.com/de/angebote) | Seen on the provider page |
| Zattoo Free: the provider page shows both "über 220" and 231 channels | [zattoo.com](https://zattoo.com/de/zattoo-free) | Contradictory; Netzwelt states 207 |
| MagentaTV Flex: 11 euros per month without a fixed term | [telekom.de](https://www.telekom.de/magenta-tv) | Seen on the provider page |
| waipu.tv: Comfort 7.49, Perfect Plus 14.99 euros per month | [Netzwelt, 10.12.2026](https://www.netzwelt.de/live-tv-anbieter/index.html) | Second-hand; check at waipu.tv before publishing |
| Cable TV can no longer be charged to tenants through service charges as before | [Verbraucherzentrale](https://www.verbraucherzentrale.de/wissen/digitale-welt/fernsehen/nebenkostenprivileg-das-bedeutet-die-abschaffung-fuer-ihr-kabeltv-53330) | Consumer association |

## Name risk

- **Near-identical competitor:** [iptv-kompass.de](https://iptv-kompass.de/) is live and covers the same idea. Its legal notice still shows placeholder fields. Its home page describes an independent comparison of licensed providers and also sells its own packages through WhatsApp.
- **Second near-identical name:** [iptvkompass.de](https://iptvkompass.de/) sells IPTV subscriptions. Users could confuse the brands.
- **Existing product name:** three of eight results for ${L('iptv compass')} concern a product called COMPASS by Viaccess-Orca. Whether trademark rights exist in Germany was **not checked**.

*Recommendation:* have the name checked and consider a clearly different one before you register the domain.

## Limits

- One session, one place, one day. Rankings differ by user, device and time.
- Google shortened many addresses, so some result paths in the CSV files end in "...".
- Google showed a bot check at the 45th query. We stopped there, so Kodi, Apple TV, data use and senior-related queries have no captured result page.
- iptv-anbieter.info, the most frequent specialist in our sample, blocks automated checks. Its page quality is unknown.

Details: \`serp-analysis.csv\`, \`keyword-research.csv\`, \`research-sources.md\`.
`);

// ---------------------------------------------------------------- 8 architecture
const byDir = {}; P.forEach(p => (byDir[p.path.split('/')[1]] ??= []).push(p));
const tree = ['/                                         Startseite', ...['iptv-anbieter-vergleich', 'vergleich', 'anbieter', 'fernsehen-ohne-kabel', 'geraete', 'technik', 'hilfe', 'recht', 'ratgeber'].flatMap(d => { const own = byDir[d].find(p => p.path === `/${d}/`); return [`/${d}/`.padEnd(42) + (own ? own.kw + ` [Phase ${own.phase}]` : 'Übersichtsseite'), ...byDir[d].filter(p => p.path !== `/${d}/`).map(p => ('  ' + p.path).padEnd(42 + Math.max(0, p.path.length - 38)) + ` ${p.kw} [Phase ${p.phase}]`)]; }), '/so-testen-wir/                           Prüfmethode', '/ueber-uns/                               Redaktion und Finanzierung', '/impressum/  /datenschutz/'].join('\n');
const mc = JSON.parse(fs.readFileSync('research/mobile-check.json', 'utf8')).pages;
fs.writeFileSync('website-architecture.md', head('Website architecture', ' Site status: not live, domain not registered.') + `## Recommendation in short

- Eight topic folders, at most three levels deep, 40 content pages, published in three phases.
- One search intent per page. Close keyword variants become sections, not extra pages.
- Every page is reachable from the home page in three clicks or fewer.
- No city pages, no pages per router model and no pages per TV model. They would be thin copies.

## What competitors do (observation)

| Website | URL pattern | Structure and internal links | Lesson |
|---|---|---|---|
| [netzwelt.de](https://www.netzwelt.de/live-tv-anbieter/index.html) | \`/live-tv-anbieter/name-testbericht.html\` | One topic folder; the same box with about 14 TV guides on each guide page | Copy the idea of a topic box, but keep it short |
| [iptv-kompass.de](https://iptv-kompass.de/) | \`/vergleich/waipu-vs-zattoo/\` | 28 addresses in the sitemap, six topic folders plus a checkout page | Clear folders; closest structural rival |
| [dslweb.de](https://www.dslweb.de/tv/) | \`/zattoo.php\` | Flat files, over 260 internal links on a page, old brands such as Unitymedia still in the menu | Remove outdated pages from the navigation |
| [waipu.tv](https://www.waipu.tv/iptv/) | \`/iptv/\`, \`/so-gehts/fire-tv/\`, \`/sender/zdf/\` | Product, device and channel pages | Channel pages suit a provider, not a guide |
| [zattoo.com](https://zattoo.com/de/zattoo-free) | \`/de/tv-ratgeber/...\` | Offers, channels, devices and a guide folder | Clean separation by language and purpose |
| [telekom.de](https://www.telekom.de/magenta-tv) | \`/magenta-tv/tarife-und-optionen/...\` | Deep product tree with several similar tariff pages | Hard to compare, which is a gap for us |
| [easy-ip.tv](https://easy-ip.tv/de/blog) | \`/de/blog/bester-iptv-player-lg-tv\` | One post per device and problem | Shows which device topics are worth a page |
| [marovisiptv.com](https://marovisiptv.com/) | \`/geraete/\`, \`/apps/\`, \`/ratgeber/\` | Reseller with about 88 internal links to devices, apps and guides | Broad coverage, but a commercial motive |
| [maxplayer.tv](https://maxplayer.tv/de/blog) | \`/de/blog/how-to-install-iptv-samsung-smart-tv\` | English URL text on German pages | Use German words in the URL |

### Technical findings (observation)

Based on the inspected page of 38 competitors (two could not be opened):

- **Mobile:** 37 of 38 set a mobile viewport tag. No tag was found on the inspected teltarif.de page.
- **Structured data:** 19 use an article type, 17 breadcrumbs and 9 an FAQ type. None was detected on seven pages, for example joyn.de and hd-plus.de.
- **Missing basics:** no H1 was found in the HTML of the computerbild.de home page and the fritz.com help page. No meta description was found for heise.de, teltarif.de, fritz.com, iptv.blog and ihgp-recht.de.
- **Long titles:** six titles are longer than 80 characters (digitalfernsehen.de, netzwelt.de, heise.de, verbraucherzentrale.de, the kodinerds GitHub page and teltarif.de). Google may shorten them.
- **Heavy HTML:** waipu.tv/fernsehen-ohne-kabel/ about 3.4 MB, waipu.tv/iptv/ about 2.5 MB, the Netzwelt main comparison about 1.6 MB. The iptv-kompass.de home page has about 0.14 MB.
- **Indexing:** none of the inspected pages carried a noindex tag.

### Mobile check

One load per page in a 375 × 812 pixel view. Times are single values from one computer and only show rough differences. They are not Core Web Vitals.

| Page | Fits the width | Page height (px) | HTML ready | Links | Remark |
|---|---|---|---|---|---|
${mc.map(m => m.scroll_width ? `| [${new URL(m.url).hostname.replace('www.', '')}](${m.url}) | ${m.scroll_width <= m.viewport_width ? 'yes' : 'no'} | ${m.page_height.toLocaleString('en')} | ${(m.dom_ready_ms / 1000).toFixed(1)} s | ${m.links.toLocaleString('en')} | ${m.note || ''} |` : `| [${new URL(m.url).hostname.replace('www.', '')}](${m.url}) | not measured | | | | page had not finished rendering |`).join('\n')}

*Assumption:* a light page with a short answer at the top is a visible advantage over very long pages with consent dialogs.

## Proposed URL structure

\`\`\`text
${tree}
\`\`\`

"Übersichtsseite" means a short overview page for the folder. Publish it once the folder has at least three finished pages. Until then, link the pages from the home page and leave the folder out of the breadcrumb.

### URL rules

- German words, lower case, hyphens, \`ue/ae/oe\` instead of umlauts, trailing slash.
- No year in the URL. The year may appear in the title when the content was really checked.
- One canonical address per page; http and www redirect to it.
- Filter and calculator results get no indexable addresses of their own.

## Internal links

1. **Breadcrumbs** on every page: Startseite > folder > page.
2. **Topic box** with four to six related pages, chosen by hand.
3. **Links in the text** as listed below. Use descriptive link text, for example "Bandbreite für IPTV berechnen".
4. **Problem to solution:** help pages link to the comparison only where changing the provider really helps.
5. **Trust links:** each comparison links to \`/so-testen-wir/\` and shows how the site earns money.

| From | To |
|---|---|
${P.map(p => `| \`${p.path}\` | ${p.links.map(l => `\`${l}\``).join(', ')} |`).join('\n')}

If a target page is not live yet, leave the link out and add it at publication. Never link to an empty page.

## Page template

1. H1 and a two-sentence answer
2. Check date, author and "what changed"
3. Table, calculator or decision box
4. Details in H2 sections, with H3 for devices or steps
5. Method and sources
6. Short FAQ only for questions not answered above
7. Topic box

## Structured data

| Page type | Schema |
|---|---|
| All pages | \`BreadcrumbList\`, \`Organization\` |
| Guides | \`Article\` with real author and dates |
| Comparisons | \`Article\` and, where it fits, \`ItemList\` |
| Calculators | \`WebApplication\` |

Mark up only what is visible. Do not add star ratings without a real, documented test.

## Technical checklist before launch

- [ ] Name and trademark check finished, domain registered
- [ ] Complete legal notice and privacy policy, no placeholders
- [ ] Affiliate links labelled and marked \`rel="sponsored"\`
- [ ] Text visible in the HTML without JavaScript
- [ ] Tables usable at 375 pixels, tap targets at least 24 pixels high
- [ ] Images sized and compressed, consent dialog small and fast
- [ ] XML sitemap with real change dates, robots.txt open for content
- [ ] Unfinished pages set to noindex or not published
- [ ] Search Console connected
`);

// ---------------------------------------------------------------- 9 strategy
const block = p => `### ${p.h1}

- **URL:** \`${p.path}\`
- **Primary keyword:** ${p.kw} (estimated difficulty: ${p.diff}${/^Observed/.test(p.basis) ? '' : ', transferred estimate'})
- **Supporting keywords:** ${p.sup.join('; ')}
- **Search intent:** ${p.intent}
- **Title tag:** ${p.title}
- **What makes it better:** ${p.angle}
- **Outline (H2):**
${p.outline.map(o => '  - ' + o).join('\n')}
- **Link to:** ${p.links.map(l => `\`${l}\``).join(', ')}
`;
const planTab = f => '| URL | Primary keyword | Intent | Estimated difficulty | Keywords assigned |\n|---|---|---|---|---|\n' + P.filter(p => p.phase === f).map(p => `| \`${p.path}\` | ${p.kw} | ${p.intent} | ${p.diff} | ${p.n} |`).join('\n') + '\n';
fs.writeFileSync('germany-seo-strategy.md', head('SEO strategy for Germany', ' Site status: planned, not live.') + `## The plan in five points

1. **Decide the name first.** iptv-compass.de was not registered on 25.12.2026, but two near-identical IPTV sites already exist and "COMPASS" is an IPTV product name. Have it checked, or choose a clearly different name.
2. **Be the independent guide to licensed internet TV.** No subscriptions for sale, no playlists of doubtful origin, no advice on hiding.
3. **Start with problems, devices and measurements.** These result pages are the most open. Provider comparisons follow as the commercial core.
4. **Use own measurements as the difference.** Data use, delay, recording rules and app availability are rarely documented with a method.
5. **Publish ten strong pages, check the results, then go on.** The other 30 pages are a plan, not a duty.

## Positioning

| Topic | Decision | Reason (evidence) |
|---|---|---|
| Audience | People in Germany who want to watch TV over the internet legally | Legal questions appear even on technical result pages |
| Offer | Comparison, help, measurements | Many ranking helpers are vendors or resellers |
| Not offered | "IPTV kaufen", all-channel lists, links to unlicensed sources | 5 of 10 results for ${L('iptv kaufen')} are resellers and Google shows a DMCA notice |
| Income | Labelled affiliate links to licensed services | Zattoo links to a [public affiliate page](https://zattoo.com/de/affiliate); terms and other programmes were not verified |

${K.filter(k=>/^Avoid/.test(k.business_relevance)).length} keywords in the database are marked "Avoid" for this reason.

## Priorities

Priority combines estimated difficulty, usefulness for the audience and the role in the site structure. It is a judgement, not a measured value.

### Phase 1, priority High

${planTab(1)}
Suggested order: legality page and test method, then problem and device pages, then the two comparisons. The cable-free hub is hard to rank, but it holds the structure together.

### Phase 2, priority Medium

${planTab(2)}
### Phase 3, priority Low

${planTab(3)}
Check the Google.de result page by hand before writing the Kodi, Apple TV and Joyn help pages. Their difficulty is only transferred from other queries.

## Phase 1 pages in detail

${P.filter(p => p.phase === 1).map(block).join('\n')}
## Phase 2 pages in detail

${P.filter(p => p.phase === 2).map(block).join('\n')}
## Phase 3 pages in detail

${P.filter(p => p.phase === 3).map(block).join('\n')}
## Existing pages to improve

There are none, because the site is not live. If you already have drafts, compare them with the table above and merge drafts that answer the same question.

After launch, improve a page when Search Console shows one of these patterns:

| Pattern | Action |
|---|---|
| Impressions but few clicks | Rewrite the title and the first answer |
| Two pages shown for the same query | Merge them or separate their purpose |
| New questions in the query report | Add a section before creating a new page |
| Prices or apps changed | Update the content and the check date together |

## Own research

| Test | Method | Used on |
|---|---|---|
| Data use per hour | Router counter, one hour per service and quality level, three runs | Bandwidth, camper, waipu.tv or Zattoo |
| Delay to live | Same channel next to an antenna or satellite signal, ten runs | Duels, IPTV or satellite |
| Recording rules | Record a programme and log when it disappears | Recording, provider pages |
| App availability | Check the store on each test device, once a month | Fire TV, Samsung, LG |
| Free channels | Count by hand, once a quarter | Zattoo, free TV |
| Wi-Fi, powerline, LAN | Same stream and room, log interruptions | IPTV stutters |

Publish device, software version, connection, date and raw data. State clearly what was not tested.

## Links and awareness

Start with the contacts rated "High" and "Medium" in \`backlink-opportunities.csv\`.

1. **Data for camper guides:** measured GB per hour for German TV services.
2. **DVB-I timeline:** sourced status for blogs with an outdated date.
3. **Licence checklist:** for consumer, media-skills and fact-checking sites, after legal review.
4. **Technical method:** ask specialist forums for criticism instead of dropping links.

Do not buy links or place articles on unrelated sites. While searching, we saw IPTV sales content on pages of unrelated institutions. That is a pattern to stay away from.

## Internal links

- Help pages link to the bandwidth page and the matching device page.
- Provider pages link to their duel and their help page.
- Every comparison links to the legality page and the test method.
- The full link table is in \`website-architecture.md\`.

## What to measure

Set up Search Console on launch day. Compare periods of equal length, and record the date of each change.

| Question | Source |
|---|---|
| Are all published pages indexed? | Search Console, page indexing |
| Which queries bring impressions? | Search Console, performance |
| Do phase 1 topics gain impressions before comparisons do? | Search Console, by folder |
| Do people use calculators and tables? | Privacy-friendly analytics |

**Go on to phase 2** when the phase 1 pages are indexed and the first clusters gain impressions. **Stop and rethink** when pages are indexed but get no impressions over a longer period: then demand or trust is the problem, not the number of pages.

## What not to do

- No page per city, router model, TV model or keyword variant.
- No copied channel lists and no unverified "Testsieger" claims.
- No invented tests, authors or reviews.
- No legal advice without a named, qualified reviewer.
- No new date without a real check.

## Open points and risks

| Point | Status | What to do |
|---|---|---|
| Name and trademark | Not checked | Ask a trademark lawyer before registering |
| Search volume and CPC | Not verified | Use Search Console data after launch |
| Legal pages | Draft outline only | Legal review before publication |
| waipu.tv prices | Second-hand | Check on the provider site |
| iptv-anbieter.info | Could not be inspected | Read its main pages by hand |
| AI Overviews | Seen on 35 of 44 result pages | Favour tools, tests and tables over simple definitions |
| Demand for technical topics | Unknown | Start with one page per topic |
`);

// ---------------------------------------------------------------- 10 sources
const used = Object.entries(pages); const okP = used.filter(([, x]) => x.status === 200), badP = used.filter(([, x]) => x.status !== 200);
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
const grp = {}; okP.forEach(([u]) => (grp[host(u)] ??= []).push(u));
const ws = fs.readFileSync('research/websearch-queries.txt', 'utf8').trim().split('\n'); const l1 = fs.readFileSync('research/l1.txt', 'utf8').trim().split('\n');
fs.writeFileSync('research-sources.md', head('Research sources and method') + `## Method

| Step | How | Result |
|---|---|---|
| Google.de results | Built-in browser, no login, \`hl=de&gl=de&pws=0\`, visible results read from the page | ${nQ} pages, ${nR} results |
| Autocomplete | Google suggestion address with \`hl=de&gl=de\` | ${Object.keys(auto).length} requests, 982 unique suggestions |
| Competitor pages | Public pages opened by script; title, headings, links, schema, word count and dates read from the HTML | ${okP.length} addresses opened, ${badP.length} failed or refused |
| Subtopic check | Search for fixed terms in the full text of ${Object.values(JSON.parse(fs.readFileSync('research/coverage.json', 'utf8'))).reduce((n, g) => n + Object.keys(g).length, 0)} ranking or rival pages | \`research/coverage.json\` |
| Mobile check | 375 × 812 pixel view, one load per page | ${mc.filter(m => m.scroll_width).length} pages measured |
| Domain status | DNS and the .de registry, with google.de as a control | iptv-compass.de: "No such domain" |

No Ahrefs, Semrush, paid SEO interface or paid keyword database was used.

## How to read the files

- **Observed:** read directly from a result page or web page on ${DATE}.
- **Estimate or assumption:** our judgement. Columns and paragraphs are labelled.
- **Not verified:** no reliable public source was available. This applies to all search volumes, CPC values, traffic, authority scores and backlink counts.
- **Term not found:** a word search found no match. The page may describe the topic in other words.
- **Position:** the order of results we read from the page, in one session. It is not a stable ranking.
- **Word counts and link counts** are approximate values from the HTML.

## Known limits

- Google showed a bot check twice. You cleared the first one. After the second one, at the 45th query, no further Google requests were made.
- Not captured: "iptv kodi einrichten", "iptv apple tv app", "datenverbrauch fernsehen über internet", "waipu tv kündigen" and queries about older viewers.
- Google shows shortened addresses, so some competing addresses in the CSV files end in "...".
- Some discussion results show no domain. They are listed as "reddit.com / forum thread".
- For ${read('competitor-analysis.csv').rows.filter(r=>/^Home/.test(r.inspection_level)).length} competitors, only the home page or a section page was opened, not a ranking article: ${read('competitor-analysis.csv').rows.filter(r=>/^Home/.test(r.inspection_level)).map(r=>r.domain).join(', ')}. \`competitor-analysis.csv\` marks this in the column \`inspection_level\`.
- The Wayback Machine was not reachable, so the history of iptv-compass.de is unknown.

## Supplementary web search (not Google.de)

A general web search tool that runs from the USA helped to find page addresses and link prospects. Its order of results was not used as ranking evidence. Queries:

${ws.map(q => '- ' + q).join('\n')}

## Google.de result pages

| Query | Captured (UTC) |
|---|---|
${Object.keys(serps).map(q => `| ${L(q)} | ${serps[q].captured.slice(0, 16).replace('T', ' ')} |`).join('\n')}

## Autocomplete start terms

${Object.keys(auto).join(', ')}

Address pattern: \`https://suggestqueries.google.com/complete/search?client=firefox&hl=de&gl=de&q=TERM\`

## Web pages opened

${Object.keys(grp).sort().map(h => `- **${h}:** ${grp[h].map(u => `<${u}>`).join(', ')}`).join('\n')}

## Pages checked for link opportunities

${l1.map(u => `- <${u}>`).join('\n')}

Some of these pages did not answer. fktg.org and verbraucherzentrale.de timed out in this check, and Wikipedia refused the script.

## Pages that failed or refused access

These were not used as evidence for page content.

${badP.map(([u, x]) => `- <${u}>: ${x.status ? 'HTTP ' + x.status : 'no answer'}`).join('\n')}

## Raw data

The folder \`research/\` holds the captured result pages (\`serps.json\`), suggestions (\`autocomplete.json\`), page data (\`pages.json\`), the subtopic check (\`coverage.json\`), the mobile check (\`mobile-check.json\`) and the scripts that build the CSV files.
`);
console.log(P.map(p => p.kw + ' => ' + p.sup.join(', ')).join('\n'));
console.log(['germany-market-overview', 'website-architecture', 'germany-seo-strategy', 'research-sources'].map(f => f + ' ' + fs.readFileSync(f + '.md', 'utf8').split(/\s+/).length + 'w').join(' | '));
