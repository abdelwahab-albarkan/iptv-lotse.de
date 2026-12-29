import cfg from '../site.config.mjs';
import { hubs, pages, byId } from '../content/plan.mjs';
import fs from 'node:fs';
import { sources } from '../content/sources.mjs';

export const esc = (s) => String(s).replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const datum = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const abs = (u) => cfg.baseUrl + u;

export const logo = `<svg viewBox="0 0 48 38" aria-hidden="true"><rect x="1.5" y="1.5" width="45" height="35" rx="5" fill="#14206b"/><path d="M24 5.5l5.2 13.5L24 32.5 18.8 19z" fill="#fff"/><path d="M24 5.5l5.2 13.5H18.8z" fill="#ffd21f"/><circle cx="24" cy="19" r="2" fill="#14206b"/><path d="M6 19h5M37 19h5" stroke="#c6d3ff" stroke-width="2.4"/></svg>`;

const org = {
  '@type': 'Organization',
  '@id': abs('/#organisation'),
  name: cfg.name,
  url: abs('/'),
  logo: { '@type': 'ImageObject', url: abs('/assets/img/logo.png'), width: 512, height: 512 },
  ...(cfg.operator.email || cfg.operator.phone ? {
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      ...(cfg.operator.phone ? { telephone: cfg.operator.phone } : {}),
      ...(cfg.operator.email ? { email: cfg.operator.email } : {}),
      availableLanguage: ['de', 'en'],
    },
  } : {}),
};
const crumbs = (list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(u) })) });

const lupe = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.44 15.1L2 22l5.05-1.56A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3 .93.96-2.92-.2-.31a8.18 8.18 0 1 1 6.71 3.62zm4.49-6.13c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.55.12-.64.8-.78.97-.29.18-.53.06a6.68 6.68 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.7c-.14-.24-.01-.37.11-.5s.25-.29.37-.43.16-.25.25-.41.04-.31-.02-.43-.55-1.34-.76-1.83c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31 2.74 2.74 0 0 0-.86 2.04 4.75 4.75 0 0 0 1 2.52 10.9 10.9 0 0 0 4.18 3.69c.58.25 1.04.4 1.39.51a3.35 3.35 0 0 0 1.54.1 2.52 2.52 0 0 0 1.65-1.16 2.04 2.04 0 0 0 .14-1.16c-.06-.1-.22-.16-.47-.29z"/></svg>';
const suchfeld = (id, assets) => `<form class="suche" action="/suche/" role="search" data-index="${assets.index}"><label class="vh" for="${id}">Suche oder Seitennummer</label><input id="${id}" name="q" type="search" placeholder="Suche oder Seitennummer" autocomplete="off"><button type="submit" aria-label="Suchen">${lupe}</button></form>`;
// Einstiege je Bereich: Menü, Startseite und Bereichsseiten
const TOP = { ratgeber: ['was-ist-iptv', 'kostenlos-fernsehen-internet', 'iptv-kosten'], anbieter: ['iptv-anbieter-vergleich', 'waipu-tv', 'zattoo'], vergleich: ['waipu-tv-oder-zattoo', 'iptv-oder-kabel', 'tuerkische-sender-legal'], geraete: ['tv-stick-ohne-vertrag', 'iptv-app-samsung-tv', 'fire-tv-vega-os'], technik: ['iptv-bandbreite', 'm3u-playlist-legal', 'iptv-epg'], hilfe: ['iptv-ruckelt', 'iptv-funktioniert-nicht', 'iptv-fritzbox-einstellungen'], 'fernsehen-ohne-kabel': ['nebenkostenprivileg', 'dvb-t2-antenne', 'wohnmobil'], recht: ['ist-iptv-legal', 'serioese-iptv-anbieter-erkennen', 'iptv-vpn'], sender: ['das-erste-live', 'rtl-live', 'prosieben-live'] };
const FOTO = { 'wohnzimmer-fernseher': [1344, 768, 'Helles Wohnzimmer mit einem Fernseher an der Wand'], 'wohnzimmer-hell': [1344, 768, 'Wohnzimmer mit Sofa, Couchtisch und Fernseher an der Wand'], 'streaming-stick': [1344, 768, 'Streaming-Stick mit kurzem Kabel an einem Fernseher'], 'tv-box': [1400, 781, 'Schwarze TV-Box mit Fernbedienung auf einem Holzmöbel'], 'fernseher-abend': [1400, 781, 'Fernseher mit App-Kacheln in einem Wohnzimmer am Abend'], fernsehabend: [1344, 768, 'Familie sieht an einem Regentag gemeinsam fern'], geraete: [1344, 768, 'Fernseher, Laptop, Tablet und Smartphone nebeneinander'] };
const foto = (n, assets, eager) => `<img src="${assets.fotos[n]}" width="${FOTO[n][0]}" height="${FOTO[n][1]}" alt="${FOTO[n][2]}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
const HUBFOTO = { ratgeber: 'wohnzimmer-hell', anbieter: 'fernseher-abend', vergleich: 'geraete', geraete: 'streaming-stick', technik: 'tv-box', sender: 'fernsehabend' };
const SEITENFOTO = { 'tv-stick-ohne-vertrag': 'streaming-stick', 'iptv-box': 'tv-box', 'iptv-anbieter-vergleich': 'fernseher-abend', 'fernsehen-ohne-kabel': 'wohnzimmer-hell', 'was-ist-iptv': 'wohnzimmer-fernseher', 'fussball-kostenlos-live': 'fernsehabend', 'iptv-einrichten': 'geraete' };
const GRUPPEN = [['ARD, ZDF und Partner', ['das-erste', 'zdf', 'arte', 'kika', '3sat', 'phoenix', 'one', 'tagesschau24', 'ard-alpha', 'zdfneo', 'zdfinfo']], ['Dritte Programme', ['wdr', 'ndr', 'mdr', 'br', 'swr', 'hr', 'rbb', 'sr', 'radio-bremen']], ['RTL-Gruppe und RTLZWEI', ['rtl', 'vox', 'rtlzwei', 'ntv', 'nitro', 'super-rtl', 'rtlup', 'voxup', 'toggo-plus']], ['ProSiebenSat.1', ['prosieben', 'sat1', 'kabel-eins', 'sixx', 'prosieben-maxx', 'sat1-gold', 'kabel-eins-doku']], ['Dokumentation und Wissen', ['dmax', 'tlc', 'hgtv', 'n24-doku', 'dokusat', 'welt-der-wunder']], ['Kinder und Familie', ['nickelodeon', 'disney-channel', 'ric']], ['Nachrichten, Sport, Unterhaltung', null]];
const sendername = (p) => p.h1.replace(/ live sehen$/, '');

export function layout({ title, desc, url, body, robots = 'index, follow, max-image-preview:large', og = '/assets/og/start.png', ogType = 'website', graph = [], assets, tools = false, hub = '', published, modified, kino = false }) {
  const full = title.includes(cfg.name) || title.length > 48 ? title : `${title} | ${cfg.name}`;
  const ld = graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>` : '';
  return `<!DOCTYPE html>
<html lang="de"${kino ? ' class="start"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots}">
${url ? `<link rel="canonical" href="${abs(url)}">` : ''}
<meta property="og:site_name" content="${cfg.name}">
<meta property="og:locale" content="de_DE">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${url ? `<meta property="og:url" content="${abs(url)}">` : ''}
<meta property="og:image" content="${abs(og)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
${published ? `<meta property="article:published_time" content="${published}">\n<meta property="article:modified_time" content="${modified}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${abs(og)}">
<meta name="theme-color" content="#14206b">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/atkinson-next.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/sofia-sans-semi-condensed.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets.css}">
<script src="${assets.main}"></script>
${tools ? `<script src="${assets.tools}" defer></script>` : ''}
${kino ? `<script src="${assets.kino}" defer></script>` : ''}
${ld}
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
<header class="kopf"><div class="innen">
<a class="marke" href="/">${logo}<span>${cfg.name}</span></a>
<nav class="direkt" aria-label="Wichtige Bereiche"><ul>${[['anbieter', 'Anbieter'], ['geraete', 'Geräte'], ['hilfe', 'Hilfe'], ['sender', 'Sender']].map(([id, name]) => { const h = hubs.find((x) => x.id === id); return `<li><a href="${h.url}"${id === hub ? ' aria-current="true"' : ''}><b class="nr">${h.tafel}</b><span>${name}</span></a></li>`; }).join('')}<li><a class="direkt-pakete" href="/#pakete"><span>Pakete</span></a></li></ul></nav>
${suchfeld('suche-kopf', assets)}
<a class="kopf-wa" href="${waUrl('Hallo, ich habe eine Frage zu Ihren IPTV-Paketen.')}" rel="noopener" aria-label="WhatsApp ${WA_LABEL}">${waIcon}<span>WhatsApp</span></a>
<button class="such-knopf" type="button" aria-label="Suche öffnen">${lupe}</button>
<button class="menue-knopf" type="button" aria-expanded="false" aria-controls="themen">Menü</button>
<nav class="themen" id="themen" aria-label="Alle Bereiche"><div class="innen">${suchfeld('suche-menue', assets)}<div class="themen-aktion"><div><strong>IPTV-Pakete für 1 bis 4 Konten</strong><p>3 Monate ab $39.99, 6 Monate ab $56.99, 12 Monate ab $79.99.</p></div><div class="themen-knoepfe"><a class="knopf gelb" href="/#pakete">Pakete ansehen</a><a class="knopf wa" href="${waUrl('Hallo, ich interessiere mich für Ihre IPTV-Pakete.')}" rel="noopener">${waIcon}<span>WhatsApp ${WA_LABEL}</span></a><a class="themen-mail" href="mailto:${SUPPORT_MAIL}">${SUPPORT_MAIL}</a></div></div><ul>${hubs.map((h) => `<li><strong><a href="${h.url}"${h.id === hub ? ' aria-current="true"' : ''}><span class="nr">${h.tafel}</span><span>${h.name}</span></a></strong><ul>${TOP[h.id].map((i) => `<li><a href="${byId[i].url}">${esc(byId[i].h1)}</a></li>`).join('')}</ul></li>`).join('')}</ul></div></nav>
</div></header>
<main id="inhalt">
${body}
</main>
<footer class="fuss dunkel"><div class="innen">
<div class="spalten">
<div><h2>Bereiche</h2><ul>${hubs.map((h) => `<li><a href="${h.url}"><span class="nr">${h.tafel}</span>${h.name}</a></li>`).join('')}</ul></div>
<div><h2>Oft gebraucht</h2><ul>${['iptv-anbieter-vergleich', 'iptv-ruckelt', 'iptv-bandbreite', 'kabelanschluss-kuendigen', 'ist-iptv-legal', 'kostenlos-fernsehen-internet', 'tv-stick-ohne-vertrag'].map((i) => `<li><a href="${byId[i].url}">${esc(byId[i].h1)}</a></li>`).join('')}</ul></div>
<div><h2>Über die Website</h2><ul><li><a href="/ueber-uns/">Über uns</a></li><li><a href="/so-arbeiten-wir/">So arbeiten wir</a></li><li><a href="/inhalt/">Alle ${pages.length} Seiten</a></li><li><a href="/kontakt/">Kontakt</a></li><li><a href="/impressum/">Impressum</a></li><li><a href="/datenschutz/">Datenschutz</a></li></ul></div>
</div>
<p class="unten">Preise und Funktionen ändern sich. Auf jeder Seite steht, wann die Angaben geprüft wurden. Texte zu Rechtsfragen sind allgemeine Informationen und ersetzen keine Rechtsberatung. Fotos sind Symbolbilder.</p>
</div></footer>
<a class="wa-float" href="${waUrl('Hallo, ich habe eine Frage zu Ihren IPTV-Paketen.')}" rel="noopener" aria-label="Über WhatsApp schreiben (${WA_LABEL})">${waIcon}<span>WhatsApp</span></a>
</body>
</html>
`.replace(/\n{2,}/g, '\n');
}

const verzeichnis = (list, metas) => `<ul class="verzeichnis">${list.map((p) => `<li><a href="${p.url}"><span class="t">${esc(p.h1)}</span><span class="n">${p.tafel}</span></a>${metas ? `<p>${esc(metas[p.id]?.desc || p.intent)}</p>` : ''}</li>`).join('')}</ul>`;

export function article(p, m, assets) {
  const hub = hubs.find((h) => h.id === p.hub), isHub = p.id === hub.contentPage;
  const nb = pages.filter((x) => x.hub === p.hub), i = nb.indexOf(p), prev = nb[i - 1], next = nb[i + 1];
  const trail = isHub ? [['Start', '/'], [p.h1, p.url]] : [['Start', '/'], [hub.name, hub.url], [p.h1, p.url]];
  const toc = m.toc.length > 2 ? `<nav class="toc" aria-label="Inhalt dieser Seite"><details><summary>Auf dieser Seite</summary><ol>${m.toc.map((t) => `<li><a href="#${t.id}">${t.html}</a></li>`).join('')}</ol></details></nav>` : '';
  const quellen = m.cited.length ? `<section class="quellen" aria-labelledby="quellen"><h2 id="quellen">Quellen</h2><ol>${m.cited.map((k, n) => { const s = sources[k]; return `<li id="q${n + 1}"><a href="${s.u}"${/^http/.test(s.u) ? ' rel="noopener"' : ''}>${esc(s.t)}</a>, ${esc(s.p)}, abgerufen am ${datum(s.checked)}${s.note ? `. ${esc(s.note)}` : ''}</li>`; }).join('')}</ol><p>Fehler entdeckt? <a href="/kontakt/">Schreiben Sie uns</a>. Wie wir Angaben prüfen, steht unter <a href="/so-arbeiten-wir/">So arbeiten wir</a>.</p></section>` : '';
  const taste = p.links.slice(0, 4).map((id, n) => { const x = byId[id]; return `<li><a class="f${n + 1}" href="${x.url}"><i></i><span><span>${esc(x.h1)}</span><b>${x.tafel}</b></span></a></li>`; }).join('');
  const body = `<div class="innen">
<nav class="brot" aria-label="Brotkrumen"><ol>${trail.slice(0, -1).map(([n, u]) => `<li><a href="${u}">${esc(n)}</a></li>`).join('')}<li aria-current="page">${esc(p.h1)}</li></ol></nav>
<header class="artikel-kopf${SEITENFOTO[p.id] ? ' bild' : ''}"><div><span class="tafel-nr" data-n="${p.tafel}">${p.tafel}</span><h1>${esc(p.h1)}</h1><p class="vorspann">${m.leadHtml}</p>
<p class="stand">Geprüft am <time datetime="${m.updated}">${datum(m.updated)}</time>, <a href="/so-arbeiten-wir/">${cfg.author}</a></p></div>${SEITENFOTO[p.id] ? foto(SEITENFOTO[p.id], assets, true) : ''}</header>
<div class="artikel">${toc ? `<aside class="rand">${toc}</aside>` : ''}<article class="text">
${m.html}
${quellen}
</article></div>
${isHub ? `<section class="block"><h2>Alle Seiten in diesem Bereich</h2>${verzeichnis(nb.filter((x) => x !== p), null)}</section>` : ''}
</div>
<nav class="tasten" aria-labelledby="weiter"><div class="innen"><h2 id="weiter">Passt dazu</h2><ul>${taste}</ul>
<p class="blaettern">${prev ? `<a href="${prev.url}" rel="prev">Zurück zu ${prev.tafel}: ${esc(prev.h1)}</a>` : '<span></span>'}${next ? `<a href="${next.url}" rel="next">Weiter zu ${next.tafel}: ${esc(next.h1)}</a>` : ''}</p></div></nav>`;
  const og = `/assets/og/${p.tafel}.png`;
  const graph = [org, crumbs(trail), { '@type': 'Article', '@id': abs(p.url) + '#artikel', headline: p.h1, description: m.desc, inLanguage: 'de-DE', datePublished: cfg.published, dateModified: (m.updated > cfg.published ? m.updated : cfg.published), author: { '@type': 'Organization', name: cfg.author, url: abs('/so-arbeiten-wir/') }, publisher: { '@id': abs('/#organisation') }, image: abs(og), mainEntityOfPage: abs(p.url), articleSection: hub.name }];
  return layout({ title: p.title, desc: m.desc, url: p.url, body, og, ogType: 'article', graph, assets, tools: m.tools, hub: p.hub, published: cfg.published, modified: (m.updated > cfg.published ? m.updated : cfg.published) });
}

export function hubPage(h, m, metas, assets) {
  const list = pages.filter((p) => p.hub === h.id), bild = HUBFOTO[h.id];
  const kurz = (l) => `<ul class="verzeichnis">${l.map((p) => `<li><a href="${p.url}"><span class="t">${esc(sendername(p))}</span><span class="n">${p.tafel}</span></a></li>`).join('')}</ul>`;
  let liste;
  if (h.id === 'sender') { const rest = new Set(list); liste = GRUPPEN.map(([name, s]) => { const l = s ? s.map((x) => list.find((p) => p.id === x + '-live')).filter(Boolean) : [...rest].sort((a, b) => a.h1.localeCompare(b.h1, 'de')); l.forEach((p) => rest.delete(p)); return `<section class="gruppe"><h3>${name}</h3>${kurz(l)}</section>`; }).join(''); } else liste = verzeichnis(list, metas);
  const body = `<div class="bereich-kopf${bild ? ' bild' : ''}"><div class="innen"><nav class="brot" aria-label="Brotkrumen"><ol><li><a href="/">Start</a></li><li aria-current="page">${h.name}</li></ol></nav>
<p class="gross-nr" aria-hidden="true">${h.tafel}</p><h1>${esc(h.h1)}</h1><p class="vorspann">${m.leadHtml}</p></div>${bild ? foto(bild, assets, true) : ''}</div>
<div class="innen block"><div class="zwei schief"><section aria-labelledby="alle"><h2 id="alle">Alle ${list.length} Seiten</h2><div class="filter"><label for="filter">${h.id === 'sender' ? 'Sender finden' : 'Liste durchsuchen'}</label><input id="filter" type="text" autocomplete="off"><p id="filter-status" role="status"></p></div><div data-liste>${liste}</div></section><div class="text">${m.html}</div></div></div>`;
  const graph = [org, crumbs([['Start', '/'], [h.name, h.url]]), { '@type': 'CollectionPage', name: h.h1, description: m.desc, url: abs(h.url), inLanguage: 'de-DE', isPartOf: { '@id': abs('/#website') } }];
  return layout({ title: h.title, desc: m.desc, url: h.url, body, graph, assets, hub: h.id, og: `/assets/og/${h.tafel}.png` });
}

export function staticPage(s, m, assets) {
  const body = `<div class="innen"><nav class="brot" aria-label="Brotkrumen"><ol><li><a href="/">Start</a></li><li aria-current="page">${esc(s.h1)}</li></ol></nav><header class="artikel-kopf"><h1>${esc(s.h1)}</h1>${m.leadHtml ? `<p class="vorspann">${m.leadHtml}</p>` : ''}</header><div class="text schlicht">${m.html}</div></div>`;
  return layout({ title: s.title, desc: m.desc, url: s.url, body, graph: s.index ? [org, crumbs([['Start', '/'], [s.h1, s.url]])] : [], assets, robots: s.index ? undefined : 'noindex, follow', tools: s.tools });
}

// Zweijahrespreise kommen aus der Tabelle des Anbietervergleichs, damit beide Stellen immer übereinstimmen
const zweiJahre = () => { const x = fs.readFileSync('content/pages/iptv-anbieter-vergleich.md', 'utf8'), a = x.slice(x.indexOf('| Dienst und Paket | Rechnung | Summe |')).split('\n').slice(2).filter((l, i, all) => l.startsWith('|') && all.slice(0, i).every((y) => y.startsWith('|'))); return a.map((l) => l.split('|').map((c) => c.trim())).map((c) => ({ n: c[1].split(',')[0], z: c[1].split(',').slice(1).join(',').trim(), s: parseFloat(c[3].replace('.', '').replace(',', '.')), t: c[3] })); };
const schirme = {
  steht: '<svg viewBox="0 0 240 135" aria-hidden="true"><rect width="240" height="135" fill="#14206b"/><path d="M0 104l52-38 36 26 48-44 104 62v25H0z" fill="#2a3a9c"/><circle cx="190" cy="30" r="12" fill="#c6d3ff" opacity=".5"/><g class="kreis"><circle cx="120" cy="67" r="19" fill="none" stroke="#c6d3ff" stroke-opacity=".3" stroke-width="6"/><path d="M120 48a19 19 0 0 1 19 19" fill="none" stroke="#ffd21f" stroke-width="6" stroke-linecap="round"/></g></svg>',
  zuckt: '<svg viewBox="0 0 240 135" aria-hidden="true"><rect width="240" height="135" fill="#14206b"/><g class="zuck" fill="#ffd21f"><circle cx="150" cy="62" r="17"/><circle cx="122" cy="62" r="17" opacity=".45"/><circle cx="94" cy="62" r="17" opacity=".22"/><circle cx="66" cy="62" r="17" opacity=".1"/></g><rect y="106" width="240" height="29" fill="#0c1446"/><path d="M16 120h54M82 120h30M124 120h72M208 120h32" stroke="#c6d3ff" stroke-width="5"/></svg>',
  schwarz: '<svg viewBox="0 0 240 135" aria-hidden="true"><rect width="240" height="135" fill="#090d22"/><circle cx="222" cy="120" r="4" fill="#d2332b"/><rect x="82" y="56" width="76" height="24" rx="3" fill="#1d2548"/><path d="M94 68h52" stroke="#6f7bb4" stroke-width="5"/></svg>',
  dienst: '<svg viewBox="0 0 240 135" aria-hidden="true"><rect width="240" height="135" fill="#14206b"/><g fill="#2a3a9c"><rect x="20" y="24" width="60" height="38" rx="4"/><rect x="90" y="24" width="60" height="38" rx="4"/><rect x="160" y="24" width="60" height="38" rx="4"/><rect x="20" y="73" width="60" height="38" rx="4"/><rect x="160" y="73" width="60" height="38" rx="4"/></g><rect x="90" y="73" width="60" height="38" rx="4" fill="#ffd21f"/><path d="M111 83l18 18M129 83l-18 18" stroke="#14206b" stroke-width="5" stroke-linecap="round"/></svg>',
};

/* Filmauftakt: Daten aus content/data/filme.json (npm run filme), Bilder vom eigenen Server */
const und = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' und ' + l.at(-1));
const angaben = (d, kurz) => [`${d.typ} von ${d.jahr}`, d.fsk ? (d.fsk === '0' ? 'ohne Altersbeschränkung' : `ab ${d.fsk} Jahren`) : '', und(d.genre.map((g) => g.replace('Action & Adventure', 'Action'))), kurz ? '' : d.umfang].filter(Boolean).join(', ');
const DIENSTSEITE = { Netflix: 'tv-streaming-mit-netflix', Joyn: 'joyn', 'Joyn+': 'joyn', 'RTL+': 'rtl-plus', ARD: 'ard-zdf-live', ZDF: 'ard-zdf-live' };
const dienst = (n) => (DIENSTSEITE[n] ? `<a href="${byId[DIENSTSEITE[n]].url}">${esc(n)}</a>` : esc(n));
const auftakt = (D, A) => { const p = (f) => A.filme + f; return `<section class="kino" aria-roledescription="Karussell" aria-label="Filme und Serien, die in Deutschland legal laufen">
<div class="leinwand">${D.hero.map((d, i) => { const set = `${p(d.mittel)} 960w, ${p(d.gross)} 1920w`; return `<figure${i ? ' hidden' : ''}><img ${i ? `src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" data-src="${p(d.mittel)}" data-srcset="${set}"` : `src="${p(d.mittel)}" srcset="${set}" fetchpriority="high"`} sizes="(max-aspect-ratio:1/1) 178vh, 100vw" width="1920" height="1080" alt="Szenenbild aus ${esc(d.titel)}" decoding="async"${d.fokus ? ` style="--fx:${Math.round(Math.min(100, Math.max(0, (d.fokus[0] - 15) / .7)))}%;--dx:${Math.round(Math.min(100, Math.max(0, (d.fokus[0] - 45) / .28)))}%;--fy:${d.fokus[1]}%"` : ''}></figure>`; }).join('')}</div>
<div class="innen"><h1>Was möchten Sie sehen?</h1><div class="filme" aria-live="off">${D.hero.map((d, i) => `<article class="film"${i ? ' hidden' : ''}><h2 style="--l:${d.titel.length}">${d.titel.split(' ').map((w, n) => `<span><span style="--w:${n}">${esc(w)}</span></span>`).join(' ')}</h2>
<p class="angaben folgt">${esc(angaben(d, true))}${d.umfang ? `<span class="umfang">, ${esc(d.umfang)}</span>` : ''}</p><p class="text-k folgt" style="--w:1">${esc(d.text)}</p><p class="lauf folgt" style="--w:2">Im Abo bei <strong>${und(d.abo.slice(0, 3).map(dienst))}</strong></p>
<p class="knoepfe folgt" style="--w:3"><a class="knopf" href="#fernseher">Auf den Fernseher</a><a class="knopf still" href="${esc(d.link)}" rel="noopener">Alle Anbieter<span class="vh"> für ${esc(d.titel)}</span></a></p></article>`).join('')}</div>
<div class="rolle" style="--w:4"><ul>${D.hero.map((d, i) => `<li><button type="button" aria-current="${!i}" aria-label="${esc(d.titel)} zeigen"><img src="${p(d.klein)}" width="360" height="203" alt="" loading="lazy" decoding="async"><span>${esc(d.titel)}</span><div class="spur"><i></i></div></button></li>`).join('')}</ul><button class="pause" type="button" aria-label="Automatischen Wechsel anhalten"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path class="p1" d="M7 5h3.5v14H7zM13.500 5H17v14h-3.500z"/><path class="p2" d="M8 5l11 7-11 7z"/></svg></button></div>
<p class="stand">Stand ${datum(D.stand)}, Daten: <a href="#nachweis">TMDB, JustWatch</a></p></div></section>`; };
const gratisReihe = (D, A) => `<section class="block voll gratis" aria-labelledby="gratis"><div class="innen"><h2 id="gratis">Kostenlos und legal zu sehen</h2><p class="zu">Diese Filme und Serien laufen in Deutschland ohne Abo, bei Joyn und Pluto TV mit Werbung. Wie Sie die Dienste einrichten, steht unter <a href="${byId['kostenlos-fernsehen-internet'].url}">Kostenlos über das Internet fernsehen</a>.</p>
<ul class="plakate" tabindex="0" aria-label="Kostenlose Filme und Serien">${D.gratis.map((d) => `<li><a href="${esc(d.link)}" rel="noopener"><figure><img src="${A.filme + d.plakat}" width="400" height="600" alt="Plakat: ${esc(d.titel)}" loading="lazy" decoding="async"></figure><h3>${esc(d.titel)}</h3><p>${d.typ} von ${d.jahr}<br>Gratis bei <strong>${esc(und(d.gratis.slice(0, 2)))}</strong></p></a></li>`).join('')}</ul>
<div class="nachweis" id="nachweis">${A.tmdb ? `<a href="https://www.themoviedb.org" rel="noopener"><img src="${A.tmdb}" width="190" height="82" alt="TMDB"></a>` : ''}<p>Filmdaten und Bilder: <a href="https://www.themoviedb.org" rel="noopener">TMDB</a>. This product uses the TMDB API but is not endorsed or certified by TMDB. Anbieter: <a href="https://www.justwatch.com/de" rel="noopener">JustWatch</a>, Stand ${datum(D.stand)}. Wir verkaufen und zeigen keine Filme.</p></div></div></section>`;

const PAKETE = [
  {
    id: '3-monate',
    dauer: '3 Monate',
    monate: 3,
    hinweis: 'Flexibler Einstieg',
    tafel: 'P3',
    tiers: [
      { konten: 1, preis: '39.99' },
      { konten: 2, preis: '59.99' },
      { konten: 3, preis: '79.99' },
      { konten: 4, preis: '99.99' },
    ],
  },
  {
    id: '6-monate',
    dauer: '6 Monate',
    monate: 6,
    hinweis: 'Für regelmäßige Nutzung',
    tafel: 'P6',
    tiers: [
      { konten: 1, preis: '56.99' },
      { konten: 2, preis: '84.99' },
      { konten: 3, preis: '109.99' },
      { konten: 4, preis: '134.99' },
    ],
  },
  {
    id: '12-monate',
    dauer: '12 Monate',
    monate: 12,
    hinweis: 'Günstigster Monatspreis',
    tafel: 'P12',
    beste: true,
    tiers: [
      { konten: 1, preis: '79.99' },
      { konten: 2, preis: '119.99' },
      { konten: 3, preis: '149.99' },
      { konten: 4, preis: '179.99' },
    ],
  },
];
const WA_NUM = (cfg.operator.phone || '+212625218443').replace(/[^0-9]/g, '');
const WA_LABEL = '+212 625 218 443';
const SUPPORT_MAIL = cfg.operator.email || 'support@streamb4.com';
const waUrl = (text) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(text)}`;
const proMonat = (preis, monate) => `$${(Number(preis) / monate).toFixed(2)}`;
const paketeReihe = () => `<section class="block voll pakete" id="pakete" aria-labelledby="pakete-titel"><div class="innen"><h2 id="pakete-titel">Unsere IPTV-Pakete</h2><p class="zu">Drei Laufzeiten für 1 bis 4 Konten. Wählen Sie Ihr gewünschtes Paket und fragen Sie direkt per WhatsApp an.</p>
<div class="paket-liste">${PAKETE.map((p) => `<article class="paket${p.beste ? ' beste' : ''}" aria-labelledby="paket-${p.id}"><header class="paket-kopf"><span class="nr">${p.tafel}</span><h3 id="paket-${p.id}">${p.dauer}</h3><p>${p.hinweis}</p></header>
<p class="paket-ab"><b>$${p.tiers[0].preis}</b> <span>für 1 Konto (${proMonat(p.tiers[0].preis, p.monate)} pro Monat)</span></p>
<ul class="paket-stufen">${p.tiers.map((t) => { const label = `${t.konten} ${t.konten === 1 ? 'Konto' : 'Konten'}`; return `<li><a href="${waUrl(`Hallo, ich interessiere mich für das Paket ${p.dauer} mit ${label} ($${t.preis}).`)}" rel="noopener"><span class="t">${label}</span><span class="n">$${t.preis}</span></a></li>`; }).join('')}</ul>
<a class="knopf" href="${waUrl(`Hallo, ich möchte Informationen zum IPTV-Paket ${p.dauer} (${p.tiers.map((t) => `${t.konten} ${t.konten === 1 ? 'Konto' : 'Konten'}: $${t.preis}`).join(', ')}).`)}" rel="noopener">Über WhatsApp anfragen<span class="vh">: ${p.dauer}</span></a></article>`).join('')}</div>
<div class="paket-kontakt"><p>Direkter Kontakt: <a href="${waUrl('Hallo, ich habe eine Frage zu Ihren IPTV-Paketen.')}" rel="noopener">WhatsApp ${WA_LABEL}</a> · E-Mail: <a href="mailto:${SUPPORT_MAIL}">${SUPPORT_MAIL}</a></p></div></div></section>`;

const kurzListe = (ids) => `<ul class="verzeichnis">${ids.map((i) => `<li><a href="${byId[i].url}"><span class="t">${esc(byId[i].h1)}</span><span class="n">${byId[i].tafel}</span></a></li>`).join('')}</ul>`;
const sportReihe = () => `<section class="block voll wand-band" id="sport" aria-labelledby="sport-titel"><div class="innen"><h2 id="sport-titel">Live-Sport und Streaming-Pakete 2026/27</h2><p class="zu">Welche Wettbewerbe bei welchem Anbieter laufen, was die Pakete kosten und worauf Sie bei der Laufzeit achten sollten.</p>
<div class="tabelle" tabindex="0" role="region" aria-label="Tabelle: Wettbewerb, Anbieter, Ratgeber"><table><thead><tr><th scope="col">Wettbewerb oder Paket</th><th scope="col">Übertragung in Deutschland</th><th scope="col">Direkter Ratgeber</th></tr></thead><tbody>
<tr><th scope="row">Bundesliga 2026/27</th><td>Sky / WOW und DAZN (aufgeteilt nach Spieltagen)</td><td><a href="${byId['bundesliga-streamen'].url}">Bundesliga streamen (${byId['bundesliga-streamen'].tafel})</a></td></tr>
<tr><th scope="row">UEFA Champions League</th><td>DAZN Unlimited (186 Spiele) und Amazon Prime Video</td><td><a href="${byId['champions-league-streamen'].url}">Champions League (${byId['champions-league-streamen'].tafel})</a></td></tr>
<tr><th scope="row">Formel 1 Saison 2026</th><td>Sky Sport F1, WOW Live-Sport und ausgewählte Rennen bei RTL</td><td><a href="${byId['formel-1-streamen'].url}">Formel 1 streamen (${byId['formel-1-streamen'].tafel})</a></td></tr>
<tr><th scope="row">DAZN-Tarife</th><td>Unlimited, Super Sports und Mobile Pass</td><td><a href="${byId['dazn-kosten'].url}">DAZN Kosten und Kündigung (${byId['dazn-kosten'].tafel})</a></td></tr>
<tr><th scope="row">WOW-Tarife</th><td>Live-Sport, Filme und Serien, WOW Premium</td><td><a href="${byId['wow-kosten'].url}">WOW Kosten und Pakete (${byId['wow-kosten'].tafel})</a></td></tr>
<tr><th scope="row">Gratis-Fußball</th><td>Ausgewählte Spiele bei ARD, ZDF, RTL und Sat.1</td><td><a href="${byId['fussball-kostenlos-live'].url}">Fußball kostenlos live (${byId['fussball-kostenlos-live'].tafel})</a></td></tr>
</tbody></table></div></div></section>`;
const playerReihe = () => `<section class="block voll raster-band" id="player" aria-labelledby="player-titel"><div class="innen"><h2 id="player-titel">IPTV-Player, Apps und Streaming-Boxen</h2><p class="zu">Einrichtungen, offizielle Aktivierungsportale und Geräteempfehlungen für Smart-TVs, Fire TV, Android TV, Apple TV und Windows.</p>
<div class="verz-grid">
<div><h3>Smart-TV- und Playlist-Player</h3>${kurzListe(['ibo-player', 'smart-iptv', 'bob-player', 'smartone-iptv', 'hot-iptv', 'net-iptv', 'set-iptv', 'ss-iptv'])}</div>
<div><h3>Android, Apple TV, Boxen und Vergleich</h3>${kurzListe(['iptv-player', 'xciptv', 'tivimate', 'iptv-smarters-pro', 'formuler-z11-pro-max', 'iptv-app-samsung-tv', 'iptv-app-lg-tv', 'iptv-app-apple-tv'])}</div>
</div><a class="knopf" href="${hubs.find((h) => h.id === 'geraete').url}">Alle Geräte und Apps ansehen</a></div></section>`;
const technikReihe = () => `<section class="block voll" id="wissen" aria-labelledby="wissen-titel"><div class="innen"><h2 id="wissen-titel">Technik, Einrichtung und Recht auf einen Blick</h2><p class="zu">Die wichtigsten Grundlagen, bevor Sie Ihren Fernseher verbinden, eine Playlist anlegen oder ein Abo abschließen.</p>
<div class="bereiche drei-sp">
<div><h3><span class="tafel-nr">500</span><a href="${hubs.find((h) => h.id === 'technik').url}">Technik und Bildqualität</a></h3>${kurzListe(['iptv-bandbreite', 'iptv-hdr-uhd', 'iptv-dns-mac', 'iptv-4k', 'm3u-playlist-legal', 'iptv-epg'])}</div>
<div><h3><span class="tafel-nr">100</span><a href="${hubs.find((h) => h.id === 'ratgeber').url}">Einrichtung und Alltag</a></h3>${kurzListe(['was-ist-iptv', 'iptv-einrichten', 'iptv-kosten', 'iptv-datenverbrauch', 'iptv-aufnehmen', 'iptv-fritzbox-einstellungen'])}</div>
<div><h3><span class="tafel-nr">800</span><a href="${hubs.find((h) => h.id === 'recht').url}">Recht und Sicherheit</a></h3>${kurzListe(['ist-iptv-legal', 'serioese-iptv-anbieter-erkennen', 'iptv-strafe', 'illegales-iptv-risiken', 'iptv-vpn', 'deutsches-fernsehen-ausland'])}</div>
</div></div></section>`;

export function home(m, metas, assets) {
  const D = assets.filmdaten;
  const F = ['dvb-t2-antenne', 'satellit-oder-antenne', 'fernsehen-ohne-kabel', 'wohnmobil', 'iptv-datenverbrauch', 'kostenlos-fernsehen-internet', 'deutsches-fernsehen-ausland', 'smart-tv-ohne-antennenanschluss', 'tv-stick-ohne-vertrag', 'iptv-app-android', 'zattoo-oder-joyn', 'iptv-anbieter-vergleich', 'iptv-kosten', 'iptv-aufnehmen', 'waipu-tv-oder-zattoo', 'bundesliga-streamen', 'fussball-kostenlos-live'];
  const radio = (name, opts) => `<div class="wahl">${opts.map(([v, l, c]) => `<label><input type="radio" name="${name}" value="${v}"${c ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>`;
  const zeile = (id) => `<li><a href="${byId[id].url}"><span>${esc(byId[id].h1)}</span><span class="nr">${byId[id].tafel}</span></a></li>`, hub = (id) => hubs.find((h) => h.id === id).url;
  const story = (id, text) => `<li><a href="${byId[id].url}"><span class="nr">${byId[id].tafel}</span><h3>${esc(byId[id].h1)}</h3><p>${text}</p></a></li>`;
  const P = zweiJahre(), max = Math.max(...P.map((x) => x.s));
  const symptom = (bild, id, h, text) => `<li><a href="${byId[id].url}">${schirme[bild]}<h3>${h}<span class="nr">${byId[id].tafel}</span></h3><p>${text}</p></a></li>`;
  const wand = GRUPPEN.flatMap(([, s]) => (s || []).slice(0, 7)).map((x) => byId[x + '-live']).filter(Boolean).concat(['sport1-live', 'eurosport-1-live', 'welt-live', 'tele-5-live', 'comedy-central-live', 'mtv-live'].map((x) => byId[x]).filter(Boolean));
  const body = `${D ? auftakt(D, assets) : ''}<section class="erste" id="fernseher">
<div class="auftakt"><div class="innen">${D ? '<h2>Und nun auf Ihren Fernseher</h2>' : '<h1>Was möchten Sie sehen?</h1>'}<p>${m.leadHtml}</p></div></div>
<div class="buehne"><div class="szene">${foto('wohnzimmer-fernseher', assets, !D)}<div class="schirm"><div id="rat" aria-live="polite"><p class="oben"><b>201</b><span>Ihre Seiten</span></p><p>Der Bildschirm zeigt Ihre Auswahl. Diese drei Seiten helfen fast immer.</p><ul>${['iptv-anbieter-vergleich', 'kostenlos-fernsehen-internet', 'iptv-ruckelt'].map(zeile).join('')}</ul></div><p class="fast"><a href="${hub('anbieter')}" style="--k:#ff8a80">Anbieter</a><a href="${hub('geraete')}" style="--k:#6fdc9a">Geräte</a><a href="${hub('hilfe')}" style="--k:#ffd21f">Hilfe</a><a href="${hub('sender')}" style="--k:#9db4ff">Sender</a></p></div></div></div>
<div class="fern"><div class="innen"><form id="finder">
<fieldset><legend>Was haben Sie zu Hause?</legend>${radio('anschluss', [['netz', 'Internetanschluss', 1], ['kein', 'Kein Internet'], ['unterwegs', 'Wohnmobil, unterwegs']])}</fieldset>
<fieldset><legend>Worauf schauen Sie?</legend>${radio('geraet', [['smart', 'Smart-TV'], ['alt', 'Älterer Fernseher', 1], ['mobil', 'Handy oder PC']])}</fieldset>
<fieldset><legend>Was ist Ihnen wichtig?</legend>${radio('wunsch', [['gratis', 'Nichts bezahlen'], ['hd', 'Private in HD', 1], ['aufnehmen', 'Aufnehmen'], ['sport', 'Fußball']])}</fieldset>
</form></div></div>
<script type="application/json" id="finder-daten">${JSON.stringify(Object.fromEntries(F.map((i) => [i, { u: byId[i].url, t: byId[i].h1, n: byId[i].tafel }])))}</script></section>
${D ? gratisReihe(D, assets) : ''}
${paketeReihe()}
<section class="block voll"><div class="innen leit">
<div class="gross"><figure>${foto('fernseher-abend', assets)}</figure><h2><a href="${byId['iptv-anbieter-vergleich'].url}">Sieben legale TV-Dienste im direkten Vergleich</a></h2><p>Was kostet das kleinste Paket mit RTL und ProSieben in HD, wie viele Geräte dürfen gleichzeitig laufen, und was fehlt? Fünf Fragen führen zu dem Dienst, der zu Ihnen passt.</p></div>
<ul class="reihe">${story('kostenlos-fernsehen-internet', 'Zwei Apps reichen oft aus. Wo die Grenzen liegen und welche Sender fehlen.')}${story('nebenkostenprivileg', 'Was Vermieter seit Juli 2024 nicht mehr abrechnen dürfen.')}${story('tv-stick-ohne-vertrag', 'Der ältere Fernseher kann bleiben. Welcher Stick ohne Abo funktioniert.')}${story('serioese-iptv-anbieter-erkennen', 'Tausende Sender für zehn Euro? Acht Punkte, die Sie vor dem Bezahlen prüfen.')}</ul>
</div></section>
${sportReihe()}
<section class="block voll dunkel" aria-labelledby="kosten"><div class="innen"><h2 id="kosten">Was zwei Jahre Fernsehen kosten</h2><p class="zu">Monatspreise verschweigen Freimonate, Geräte und Gebühren. Das sind die Summen über 24 Monate, gerechnet mit den Preisen vom 25. Dezember 2026.</p>
<ol class="balken">${P.map((x) => `<li><span>${esc(x.n)}${x.z ? `<small>${esc(x.z)}</small>` : ''}</span><b>${x.t}</b><i style="--w:${((x.s / max) * 100).toFixed(1)}%"></i></li>`).join('')}</ol>
<a class="knopf" href="${byId['iptv-anbieter-vergleich'].url}#was-die-dienste-in-zwei-jahren-kosten">Rechnung im Vergleich ansehen</a></div></section>
<section class="block voll"><div class="innen"><h2>Das Bild macht Ärger?</h2><p class="zu">Wählen Sie, was Sie auf dem Fernseher sehen.</p><ul class="symptome">
${symptom('steht', 'iptv-ruckelt', 'Es bleibt stehen', 'Ladekreis, Standbild, dann geht es weiter.')}${symptom('zuckt', 'bild-ruckelt-50-hz', 'Es zuckt gleichmäßig', 'Laufschrift und Fußball ruckeln, der Ton ist sauber.')}${symptom('schwarz', 'iptv-funktioniert-nicht', 'Es bleibt schwarz', 'Kein Bild, kein Sender, vielleicht eine Fehlermeldung.')}${symptom('dienst', 'iptv-stoerung-heute', 'Nur ein Dienst streikt', 'Alles andere läuft. Liegt es am Anbieter?')}</ul>
<div class="dienst-links"><h3>Direkte Störungshilfe nach Dienst und Gerät</h3><ul>${['magentatv-stoerung', 'netflix-stoerung', 'disney-plus-stoerung', 'rtl-plus-stoerung', 'wow-stoerung', 'dazn-stoerung', 'o2-tv-stoerung', 'fire-tv-stick-fernbedienung'].map((i) => `<li><a href="${byId[i].url}">${esc(byId[i].h1)}<span class="nr">${byId[i].tafel}</span></a></li>`).join('')}</ul></div></div></section>
<section class="geteilt"><div class="innen"><h2>Der Kabelvertrag endet. Und jetzt?</h2><p>Ohne Kabeldose bleiben Internet, Antenne und Satellit. Für Mietwohnungen ist das Internet meist der einfachste Weg, und manchmal kostet er gar nichts.</p><ul class="verzeichnis">${['fernsehen-ohne-kabel', 'iptv-oder-kabel', 'smart-tv-ohne-antennenanschluss', 'kabelanschluss-kuendigen'].map((i) => `<li><a href="${byId[i].url}"><span class="t">${esc(byId[i].h1)}</span><span class="n">${byId[i].tafel}</span></a></li>`).join('')}</ul></div>${foto('wohnzimmer-hell', assets)}</section>
<section class="block voll"><div class="innen"><h2>Wo läuft mein Sender?</h2><p class="zu">Je Sender: kostenlose Wege, Pakete, Bildqualität und die Frequenz für den Satellitenreceiver.</p><ul class="senderwand">${wand.map((p) => `<li><a href="${p.url}">${esc(sendername(p))}<span class="nr">${p.tafel}</span></a></li>`).join('')}</ul><a class="knopf" href="${hub('sender')}">Alle ${pages.filter((p) => p.hub === 'sender').length} Sender</a></div></section>
${playerReihe()}
${technikReihe()}
<section class="block voll wand-band" id="ratgeber-uebersicht"><div class="innen"><div class="text home-guide">${m.html}</div></div></section>
<section class="block"><div class="innen"><h2>Alle Bereiche</h2><p class="zu">Jede Seite hat eine Nummer, wie früher im Videotext. Tippen Sie die Nummer in die Suche, und Sie landen direkt dort.</p>
<div class="bereiche">${hubs.map((h) => `<div><h3><span class="tafel-nr">${h.tafel}</span><a href="${h.url}">${h.name}</a></h3><ul>${TOP[h.id].map((i) => `<li><a href="${byId[i].url}">${esc(byId[i].h1)}</a></li>`).join('')}</ul></div>`).join('')}</div></div></section>`;
  const offers = PAKETE.flatMap((p) => p.tiers.map((t) => ({ '@type': 'Offer', name: `IPTV-Paket ${p.dauer} (${t.konten} ${t.konten === 1 ? 'Konto' : 'Konten'})`, price: t.preis, priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: abs('/#pakete'), category: p.dauer })));
  const graph = [
    org,
    { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: cfg.name, inLanguage: 'de-DE', publisher: { '@id': abs('/#organisation') }, potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: abs('/suche/?q={search_term_string}') }, 'query-input': 'required name=search_term_string' } },
    { '@type': 'Service', name: `${cfg.name} IPTV-Pakete`, provider: { '@id': abs('/#organisation') }, areaServed: 'DE', hasOfferCatalog: { '@type': 'OfferCatalog', name: 'IPTV-Pakete (3, 6 und 12 Monate)', itemListElement: offers } },
  ];
  return layout({ title: m.title, desc: m.desc, url: '/', body, graph, assets, tools: true, kino: !!D });
}

export const allPages = (assets) => staticShell(`Alle ${pages.length} Seiten`, `Verzeichnis aller ${pages.length} Seiten von IPTV-Lotse, geordnet nach Bereichen und Seitennummern.`, '/inhalt/', hubs.map((h) => `<section style="margin-top:2.4rem"><h2>${h.tafel} ${h.name}</h2>${verzeichnis(pages.filter((p) => p.hub === h.id), null)}</section>`).join(''), assets);
export const searchPage = (assets) => staticShell('Suche', 'Seiten auf IPTV-Lotse nach Begriff oder Seitennummer finden.', '/suche/', `<p id="such-status" role="status">Die Suche braucht JavaScript. Ohne JavaScript hilft das <a href="/inhalt/">Verzeichnis aller Seiten</a>.</p><ul class="treffer" id="treffer" data-index="${assets.index}"></ul><p style="margin-top:2rem"><a href="/inhalt/">Verzeichnis aller Seiten</a></p>`, assets, true);
export const notFound = (assets) => staticShell('Diese Seite gibt es nicht', 'Die aufgerufene Seite wurde nicht gefunden.', '', `<p>Die Adresse ist falsch geschrieben oder die Seite wurde verschoben. Suchen Sie oben nach einem Begriff oder öffnen Sie eine dieser Seiten:</p><ul class="verzeichnis">${['iptv-ruckelt', 'iptv-anbieter-vergleich', 'kostenlos-fernsehen-internet', 'fernsehen-ohne-kabel'].map((i) => `<li><a href="${byId[i].url}"><span class="t">${esc(byId[i].h1)}</span><span class="n">${byId[i].tafel}</span></a></li>`).join('')}</ul>`, assets);
function staticShell(h1, desc, url, html, assets, tools = false) {
  return layout({ title: `${h1} | ${cfg.name}`, desc, url, body: `<div class="innen"><header class="artikel-kopf" style="padding-top:2.5rem"><h1>${h1}</h1></header><div style="padding-bottom:4rem;max-width:52rem">${html}</div></div>`, assets, robots: 'noindex, follow', tools });
}
