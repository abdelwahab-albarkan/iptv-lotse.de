// Shared helpers: load evidence, classify SERP domains, rate difficulty by a documented rule.
import fs from 'fs';
export const DATE = '2026-12-25';
export const serps = JSON.parse(fs.readFileSync('research/serps.json', 'utf8'));
export const auto = JSON.parse(fs.readFileSync('research/autocomplete.json', 'utf8'));
export const pages = JSON.parse(fs.readFileSync('research/pages.json', 'utf8'));
export const serpUrl = q => 'https://www.google.de/search?q=' + encodeURIComponent(q).replace(/%20/g, '+') + '&hl=de&gl=de&pws=0';
export const autoUrl = q => 'https://suggestqueries.google.com/complete/search?client=firefox&hl=de&gl=de&q=' + encodeURIComponent(q);

const provider = 'waipu.tv zattoo.com telekom.de joyn.de joyn.ch hd-plus.de vodafone.de forum.vodafone.de o2online.de pyur.com deutsche-glasfaser.de freenet.tv tng.de netaachen.de leonet.de greenfiber.de vereinigte-stadtwerke.de r-kom.de fritz.com samsung.com telekomhilft.telekom.de telekom-profis.de logitel.de sky.de wow.de rtl.de plus.rtl.de amazon.com lg.com de.lgappstv.com cisco.com support.omadanetworks.com fs.com apple.com apps.apple.com help.youtv.de support.zattoo.com';
const major = 'chip.de computerbild.de heise.de connect.de netzwelt.de inside-digital.de giga.de focus.de merkur.de welt.de pcwelt.de test.de verivox.de check24.de internet.check24.de dslweb.de digitalfernsehen.de teltarif.de techbook.de tvmovie.de de.wikipedia.org verbraucherzentrale.de vzhh.de bundesnetzagentur.de amazon.de ebay.de mediamarkt.de play.google.com tarifcheck.de t3n.de golem.de kleinanzeigen.de baur.de vergleich.org pincamp.de promobil.de mieterbund.de mieterverein-muenchen.de wirtschaftslexikon.gabler.de surfshark.com nordvpn.com 01net.com github.com trustpilot.com de.trustpilot.com hama.com adac.de stern.de t-online.de saturn.de otto.de idealo.de euronics.de trendblog.euronics.de wertgarantie.de allestörungen.de finanztip.de spiegel.de faz.net bild.de n-tv.de';
const forum = 'gutefrage.net computerbase.de kodinerds.net forum.digitalfernsehen.de digital-eliteboard.com forum.iptv.blog dvbviewer.tv vuplus-support.org boxpirates.to vlc-forum.de forum.linuxguides.de my-pepper.de hardwareluxx.de administrator.de tarnkappe.info ducatoforum.de facebook.com reddit.com community.samsung.com de.amazonforum.com forum.heimnetz.de ip-phone-forum.de satanlagenforum.de snbforums.com indiehackers.com';
const law = 'anwalt.de bms-rechtsanwaelte.de die-anwalts-kanzlei.de kanzlei-kaempf.net nemo-strafrecht.de anwalt-loew.de ihgp-recht.de ferner-alsdorf.de';
const reseller = 'genovatv.net iptvallesender.com iptvkaufenx.de marovisiptv.com ott-genuss.de tvflash.shop germanyiptvpro.com kaufeniptv.tv iptv-kaufen-jetzt.de iptvkonings.com iptv-kaufe.de turkisch-iptv.com sizintv.com iptvkaufen.pro iptvkompass.de iptv-kompass.de';
const map = {};
for (const [k, s] of Object.entries({ provider, major, forum, law, reseller })) s.split(' ').forEach(d => map[d] = k);
export function domType(d) { return map[d] || 'small'; }
export function parseResult(r) {
  const p = r.split(' | ');
  const last = /^\d{2}\.\d{2}\.\d{4}$/.test(p[p.length - 1]) ? p.pop() : '';
  const src = p.pop(); const title = p.join(' | ');
  if (/Aufruf/.test(src)) return { title, domain: 'youtube.com', path: '', type: 'video', date: last, src };
  if (/Kommentar|Reaktion/.test(src)) return { title, domain: 'reddit.com / forum thread', path: '', type: 'forum', date: last, src };
  const host = src.replace(/^https?:\/\//, '').split(/[ ·]/)[0].replace(/^www\./, '').toLowerCase();
  return { title, domain: host, path: src, type: domType(host), date: last, src };
}
export function analyse(q) {
  const s = serps[q]; const res = s.r.map(parseResult); const n = t => res.filter(r => r.type === t).length;
  const strong = n('provider') + n('major'); const weak = n('small') + n('forum') + n('reseller');
  const old = res.filter(r => r.date && +r.date.slice(6) <= 2024).length;
  // Rule: High = 6+ strong results, or 5 strong with <3 weak. Low = at most 2 strong and 4+ weak. Otherwise Medium.
  let diff = strong >= 6 || (strong >= 5 && weak < 3) ? 'High' : (strong <= 2 && weak >= 4 ? 'Low' : 'Medium');
  if (n('law') >= 4) diff = 'High'; // specialist lawyers on a legal-risk topic
  return { res, strong, weak, old, diff, counts: { provider: n('provider'), major: n('major'), small: n('small'), forum: n('forum'), video: n('video'), law: n('law'), reseller: n('reseller') }, f: s.f, paa: s.p, rel: s.l, captured: s.captured };
}
export function csv(rows, cols) {
  const e = v => { v = String(v ?? '').replace(/\s+/g, ' ').trim(); return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  return '\uFEFF' + [cols.join(','), ...rows.map(r => cols.map(c => e(r[c])).join(','))].join('\r\n') + '\r\n';
}
