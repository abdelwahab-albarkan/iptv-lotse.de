// Liest Markdown-Dateien und wandelt sie in geprüftes HTML um.
import { senderTabelle } from '../src/sender-tabelle.mjs';
import fs from 'node:fs';
import { marked } from 'marked';
import cfg from '../site.config.mjs';
import { byId, hubs } from '../content/plan.mjs';
import { sources } from '../content/sources.mjs';
import { diagrams } from '../src/diagrams.mjs';
import { tools } from '../src/tool-html.mjs';

export const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&amp;/g, 'und').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const statics = { kontakt: '/kontakt/', impressum: '/impressum/', datenschutz: '/datenschutz/', 'ueber-uns': '/ueber-uns/', 'so-arbeiten-wir': '/so-arbeiten-wir/', inhalt: '/inhalt/' };

export function parse(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/\r/g, '').replace(/^\uFEFF/, '');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`Kopfdaten fehlen: ${file}`);
  const meta = Object.fromEntries(m[1].split('\n').filter(Boolean).map((l) => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
  return { ...meta, body: m[2] };
}

const nbsp = (s) => s.replace(/(\d) (€|Euro|Mbit\/s|kbit\/s|GB|MB|TB|Hz|GHz|MHz|Prozent|Uhr|Stunden?|Minuten?|Sekunden?|Monate?n?|Tage?n?|Jahre?n?|Sender|Zoll|Volt|Watt|cm|Meter)(?![\wäöüß])/g, '$1\u00a0$2').replace(/§ (\d)/g, '§\u00a0$1').replace(/z\. B\./g, 'z.\u00a0B.').replace(/Abs\. (\d)/g, 'Abs.\u00a0$1');

export function render(file) {
  const meta = parse(file); const cited = [], outLinks = []; const problems = [];
  const resolve = (href) => {
    if (href.startsWith('@hub:')) { const h = hubs.find((x) => x.id === href.slice(5)); if (!h) problems.push(`Hub ${href}`); return h?.url || '#'; }
    if (href.startsWith('@static:')) { const u = statics[href.slice(8)]; if (!u) problems.push(`Statisch ${href}`); return u || '#'; }
    if (href.startsWith('@')) { const [id, hash] = href.slice(1).split('#'); if (!byId[id]) { problems.push(`Linkziel ${href}`); return '#'; } outLinks.push(id); return byId[id].url + (hash ? '#' + hash : ''); }
    return href;
  };
  const cite = (s) => s.replace(/((?:\[\[[a-z0-9-]+\]\])+)/g, (all) => { const ks = [...all.matchAll(/\[\[([a-z0-9-]+)\]\]/g)].map((x) => x[1]); return `<sup class="q">${ks.map((k) => { if (!sources[k]) { problems.push(`Quelle ${k}`); return ''; } if (!cited.includes(k)) cited.push(k); const n = cited.indexOf(k) + 1; return `<a href="#q${n}" aria-label="Quelle ${n}: ${sources[k].p}">${n}</a>`; }).join(' ')}</sup>`; });
  const toc = [], ids = new Set(); let usesTools = false;
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) { const html = this.parser.parseInline(tokens); let id = slugify(html); while (ids.has(id)) id += '-2'; ids.add(id); if (depth === 1) problems.push('H1 im Text'); if (depth === 2) toc.push({ id, html: html.replace(/<sup[\s\S]*?<\/sup>/g, '') }); return `<h${depth} id="${id}">${html}</h${depth}>\n`; };
  renderer.link = function ({ href, tokens }) { const h = resolve(href); return `<a href="${h.replace(/&(?!amp;)/g, '&amp;')}"${/^http/.test(h) ? ' rel="noopener"' : ''}>${this.parser.parseInline(tokens)}</a>`; };
  renderer.table = function (t) {
    const cell = (c) => this.parser.parseInline(c.tokens);
    const label = t.header.map((c) => cell(c).replace(/<[^>]+>/g, '')).slice(0, 3).join(', ');
    return `<div class="tabelle${t.header.length > 5 ? ' breit' : ''}${label === 'Weg, Verfügbar, Qualität oder Frequenz' ? ' daten' : ''}" tabindex="0" role="region" aria-label="Tabelle: ${label.replace(/"/g, '')}"><table><thead><tr>${t.header.map((c) => `<th scope="col">${cell(c)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${cell(c)}</td>` : `<th scope="row">${cell(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>\n`;
  };
  renderer.image = () => { problems.push('Bild im Markdown, bitte :::grafik nutzen'); return ''; };
  const md = (s) => marked.parse(s, { renderer, gfm: true });
  meta.body = meta.body.replace(/^:::sender ([a-z0-9]+)$/gm, (_, k) => senderTabelle(k) ?? (problems.push(`Sender ${k}`), ''));
  let src = nbsp(cite(meta.body));
  const parts = src.split(/^:::/m); let html = md(parts[0]);
  for (let i = 1; i < parts.length; i++) {
    const nl = parts[i].indexOf('\n'); const head = parts[i].slice(0, nl === -1 ? undefined : nl).trim(); const rest = nl === -1 ? '' : parts[i].slice(nl + 1);
    if (!head) { html += md(rest); continue; }
    const [kind, ...a] = head.split(' '); const arg = a.join(' ');
    if (kind === 'grafik') { const [name, cap] = arg.split('|').map((x) => x.trim()); if (!diagrams[name]) problems.push(`Grafik ${name}`); else html += `<figure class="grafik">${diagrams[name].svg}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>\n`; html += md(rest); }
    else if (kind === 'tool') { if (!tools[arg]) problems.push(`Werkzeug ${arg}`); else { usesTools = true; html += tools[arg](byId); } html += md(rest); }
    else if (['hinweis', 'achtung', 'recht'].includes(kind)) html += `<div class="kasten ${kind}">${arg ? `<p class="kasten-t">${marked.parseInline(arg)}</p>` : ''}${md(rest)}</div>\n`;
    else problems.push(`Unbekannter Block ${kind}`);
  }
  const leadHtml = meta.lead ? marked.parseInline(nbsp(cite(meta.lead)), { renderer }) : '';
  if (cited.length && /\[\[/.test(leadHtml)) problems.push('Quelle im Vorspann nicht aufgelöst');
  if (!meta.desc) problems.push('Beschreibung fehlt');
  return { title: meta.title, desc: meta.desc || '', leadHtml, html, toc, cited, outLinks: [...new Set(outLinks)], tools: usesTools, updated: meta.updated || cfg.checked, problems, words: (leadHtml + ' ' + html).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter((w) => /[a-zäöü0-9]/i.test(w)).length };
}
