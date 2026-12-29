// Holt Filme und Serien für die Startseite von TMDB: Titel, Bilder und legale Anbieter in Deutschland (Anbieterdaten: JustWatch).
// Aufruf: npm run filme   Der Zugang steht in .env oder in den Umgebungsvariablen und gelangt nie in dist/.
// Ergebnis: content/data/filme.json und content/data/filme/*.webp. Der normale Build nutzt nur diese Dateien und braucht keinen Zugang.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const env = { ...Object.fromEntries((fs.existsSync('.env') ? fs.readFileSync('.env', 'utf8') : '').split(/\r?\n/).map((l) => l.match(/^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/)).filter(Boolean).map((m) => [m[1], m[2]])), ...process.env };
if (!env.TMDB_ACCESS_TOKEN) { console.error('TMDB_ACCESS_TOKEN fehlt. Bitte in .env eintragen. Die vorhandenen Filmdaten bleiben unverändert.'); process.exit(1); }
const HERO = 7, GRATIS = 12, dir = 'content/data/filme', BILD = 'https://image.tmdb.org/t/p/';
const get = async (p, q = {}) => { const u = new URL('https://api.themoviedb.org/3' + p); for (const [k, v] of Object.entries({ language: 'de-DE', ...q })) u.searchParams.set(k, v); const r = await fetch(u, { headers: { authorization: `Bearer ${env.TMDB_ACCESS_TOKEN}`, accept: 'application/json' }, signal: AbortSignal.timeout(15000) }); if (!r.ok) throw new Error(`TMDB ${r.status} bei ${p}`); return r.json(); };
const reihe = async (l, n, fn) => { const out = []; let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < l.length) { const k = i++; try { out[k] = await fn(l[k], k); } catch (e) { console.warn('übersprungen:', l[k].title || l[k].name || l[k].id, e.message); } } })); return out.filter(Boolean); };

/* Anbieternamen vereinheitlichen: Werbestufen und Kanäle bei Amazon oder Apple sind derselbe Dienst */
const anbieter = (l) => [...new Set((l || []).sort((a, b) => a.display_priority - b.display_priority).map((p) => p.provider_name.replace(/ (Standard )?with Ads$/i, '').replace(/ (Amazon Channel|Apple TV channel)$/i, '').replace(/^Paramount Plus$/i, 'Paramount+').replace(/^Amazon Prime Video$/i, 'Prime Video').replace(/^Disney Plus$/i, 'Disney+').replace(/^RTL Plus$/i, 'RTL+').replace(/^Arte$/, 'arte').replace(/^Joyn Plus$/i, 'Joyn+').replace(/^HBO Max.*$/i, 'HBO Max').replace(/^Apple TV\+?( Plus)?$/i, 'Apple TV+').trim()))];
/* Nur ganze Sätze. Gelingt das nicht, endet der Text am letzten Wort mit Auslassungspunkten. */
const kurz = (t, max = 170) => { t = (t || '').replace(/\s+/g, ' ').trim(); if (t.length <= max) return t; const ende = [...t.matchAll(/[.!?](?= [A-ZÄÖÜ„"])/g)].map((m) => m.index + 1), p = ende.filter((x) => x <= max && x > 45).pop() || ende.find((x) => x > 45 && x <= 230), s = t.slice(0, max + 1); const k = s.lastIndexOf(','); return p ? t.slice(0, p) : k > 90 ? s.slice(0, k) + ' …' : s.slice(0, s.lastIndexOf(' ')).replace(/[,;:–-]$/, '') + ' …'; };
const GENRE = { 'Science Fiction': 'Science-Fiction', 'Action & Adventure': 'Action', 'Sci-Fi & Fantasy': 'Fantasy', 'War & Politics': 'Politik', Kids: 'Kinder', Soap: 'Seifenoper' };
/* Kostenlose Dienste, die in Deutschland bekannt und ohne Zahlungsdaten nutzbar sind */
const GRATIS_DIENSTE = /^(Joyn|ARD( Mediathek)?|ZDF|ZDFneo|arte|3sat|KiKA|Pluto TV|Rakuten TV|Netzkino|Plex)$/i;
/* Bildwahl: aus den bestbewerteten Szenenbildern ohne Schrift das hellste mit klarem Motiv nehmen; dazu der Blickpunkt für schmale Bildschirme */
const HAND = fs.existsSync('content/data/filme-fokus.json') ? JSON.parse(fs.readFileSync('content/data/filme-fokus.json', 'utf8')) : {}; // von Hand gesetzte Blickpunkte in Prozent, je Bild
const szene = async (d) => {
  const L = (d.bilder.length ? d.bilder : [d.breit]).slice(0, 8), W = await reihe(L.map((p) => ({ id: p, p })), 4, async ({ p }, k) => {
    const buf = Buffer.from(await (await fetch(BILD + 'w300' + p, { signal: AbortSignal.timeout(15000) })).arrayBuffer()), st = await sharp(buf).stats(), hell = st.channels.reduce((s, c) => s + c.mean, 0) / st.channels.length, kontrast = st.channels.reduce((s, c) => s + c.stdev, 0) / st.channels.length;
    const { info } = await sharp(buf).resize({ width: 100, height: 169, position: 'attention' }).toBuffer({ resolveWithObject: true }), x = Math.round(info.attentionX / 3), y = Math.round(info.attentionY / 1.69);
    const rand = y < 4 || x > 90 || x < 8; /* Treffer am Bildrand sind unzuverlässig */ return { p, x: rand ? 52 : Math.min(82, Math.max(18, x)), y: rand ? 22 : Math.min(45, y), wert: -k * 2.2 - Math.max(0, 62 - hell) * 1.4 - Math.max(0, hell - 150) * .5 + Math.min(kontrast, 60) * .5 - (x < 38 ? (38 - x) * .35 : 0) };
  }); W.sort((a, b) => b.wert - a.wert); return W[0];
};
const details = async (x) => {
  const typ = x.media_type || (x.title ? 'movie' : 'tv'), d = await get(`/${typ}/${x.id}`, { append_to_response: `watch/providers,images,${typ === 'movie' ? 'release_dates' : 'content_ratings'}`, include_image_language: 'null,de,en' });
  const de = d['watch/providers']?.results?.DE || {}, fsk = typ === 'movie' ? (d.release_dates?.results?.find((r) => r.iso_3166_1 === 'DE')?.release_dates || []).map((r) => r.certification).filter(Boolean).sort((a, b) => b - a)[0] : d.content_ratings?.results?.find((r) => r.iso_3166_1 === 'DE')?.rating;
  const bilder = (d.images?.backdrops || []).filter((b) => !b.iso_639_1 && b.width >= 1920).sort((a, b) => b.vote_count - a.vote_count || b.vote_average - a.vote_average).map((b) => b.file_path);
  return { id: d.id, typ: typ === 'movie' ? 'Film' : 'Serie', titel: d.title || d.name, jahr: (d.release_date || d.first_air_date || '').slice(0, 4), fsk: fsk || '', genre: (d.genres || []).slice(0, 2).map((g) => GENRE[g.name] || g.name), umfang: typ === 'movie' ? (d.runtime ? `${d.runtime} Minuten` : '') : (d.number_of_seasons ? `${d.number_of_seasons} ${d.number_of_seasons === 1 ? 'Staffel' : 'Staffeln'}` : ''), text: kurz(d.overview), laenge: (d.overview || '').length, abo: anbieter(de.flatrate), gratis: anbieter([...(de.free || []), ...(de.ads || [])]).filter((n) => GRATIS_DIENSTE.test(n)), link: de.link || `https://www.themoviedb.org/${typ}/${d.id}/watch?locale=DE`, breit: bilder[0] || d.backdrop_path, bilder, poster: (d.images?.posters || []).find((p) => p.iso_639_1 === 'de')?.file_path || d.poster_path, adult: d.adult };
};
const jugendfrei = (d) => !d.adult && d.fsk !== '18';

/* Auswahl: gefragte Titel, die heute in Deutschland in einem Abo laufen; dazu Titel, die legal nichts kosten */
const [t1, t2, dm, dt, pm, pt] = await Promise.all([get('/trending/all/week'), get('/trending/all/week', { page: 2 }), get('/discover/movie', { watch_region: 'DE', with_watch_monetization_types: 'flatrate', sort_by: 'popularity.desc' }), get('/discover/tv', { watch_region: 'DE', with_watch_monetization_types: 'flatrate', sort_by: 'popularity.desc' }), get('/watch/providers/movie', { watch_region: 'DE' }), get('/watch/providers/tv', { watch_region: 'DE' })]);
const einmal = (l) => [...new Map(l.filter((x) => x.media_type !== 'person' && !x.adult).map((x) => [(x.media_type || (x.title ? 'movie' : 'tv')) + x.id, x])).values()];
const A = await reihe(einmal([...t1.results, ...t2.results, ...dm.results.slice(0, 8), ...dt.results.slice(0, 8)]).slice(0, 46), 6, details), hero = [], proDienst = {};
for (const d of A) { if (hero.length >= HERO) break; if (!jugendfrei(d) || !d.abo.length || !d.breit || d.laenge < 80 || !d.jahr) continue; if ((proDienst[d.abo[0]] || 0) >= 2) continue; proDienst[d.abo[0]] = (proDienst[d.abo[0]] || 0) + 1; hero.push(d); }
/* Kostenlos: je Dienst die gefragtesten Titel, abwechselnd gemischt, damit nicht ein Dienst die ganze Reihe füllt */
const jeDienst = await Promise.all(['ARD', 'Joyn', 'ZDF', 'arte', 'Pluto TV'].map(async (n) => {
  const id = [...pm.results, ...pt.results].filter((p) => new RegExp('^' + n + '( Mediathek|neo)?$', 'i').test(p.provider_name)).map((p) => p.provider_id); if (!id.length) return [];
  const q = { watch_region: 'DE', with_watch_providers: [...new Set(id)].join('|'), with_watch_monetization_types: 'free|ads', sort_by: 'popularity.desc', 'vote_count.gte': 40 }, [m, t] = await Promise.all([get('/discover/movie', q), get('/discover/tv', q)]), l = [];
  for (let i = 0; i < 8; i++) { if (m.results[i]) l.push(m.results[i]); if (t.results[i]) l.push(t.results[i]); } const D = await reihe(einmal(l).slice(0, 8), 2, details); return D.filter((d) => jugendfrei(d) && d.gratis.length && d.poster && d.laenge > 40).map((d) => ({ ...d, gratis: [...d.gratis].sort((a, b) => b.startsWith(n) - a.startsWith(n)) }));
}));
const B = []; for (let i = 0; i < 8; i++) for (const l of jeDienst) { const d = l[i]; if (d && B.length < GRATIS && !hero.some((h) => h.id === d.id) && !B.some((x) => x.id === d.id || x.titel.toLowerCase() === d.titel.toLowerCase())) B.push(d); }
if (hero.length < 4) { console.error(`Nur ${hero.length} passende Titel gefunden. Die vorhandenen Filmdaten bleiben unverändert.`); process.exit(1); }

/* Bilder verkleinern und selbst ausliefern */
fs.mkdirSync(dir, { recursive: true }); const behalten = new Set();
const bild = async (p, groesse, name, breite, q) => { const f = `${name}.webp`; behalten.add(f); const ziel = path.join(dir, f); if (!fs.existsSync(ziel)) { const r = await fetch(BILD + groesse + p, { signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`Bild ${r.status}`); const quelle = sharp(Buffer.from(await r.arrayBuffer())).resize({ width: breite }), grenze = breite * 75; let aus; for (const g of [q, q - 10, q - 18, q - 25]) { aus = await quelle.clone().webp({ quality: g, effort: 5 }).toBuffer(); if (aus.length <= grenze) break; } fs.writeFileSync(ziel, aus); } return f; };
const schluessel = (d, p) => `${d.typ === 'Film' ? 'f' : 's'}${d.id}-${p.replace(/\W|jpg|png/g, '').slice(0, 8).toLowerCase()}`;
const mitBild = await reihe(hero, 4, async (d) => { const s = await szene(d); if (s) Object.assign(d, { breit: s.p, fokus: [s.x, s.y] }); const k = schluessel(d, d.breit); if (HAND[k]) d.fokus = HAND[k]; return { ...d, gross: await bild(d.breit, 'original', `${k}-1920`, 1920, 62), mittel: await bild(d.breit, 'w1280', `${k}-960`, 960, 62), klein: await bild(d.breit, 'w780', `${k}-360`, 360, 60) }; });
const gratis = await reihe(B, 4, async (d) => ({ ...d, plakat: await bild(d.poster, 'w500', `${schluessel(d, d.poster)}-p`, 400, 66) }));
for (const f of fs.readdirSync(dir)) if (!behalten.has(f)) fs.rmSync(path.join(dir, f));
const rein = ({ breit, bilder, poster, laenge, adult, ...d }) => d; fs.writeFileSync('content/data/filme.json', JSON.stringify({ stand: new Date().toISOString().slice(0, 10), hero: mitBild.map(rein), gratis: gratis.map(rein) }, null, 1));
const kb = fs.readdirSync(dir).reduce((s, f) => s + fs.statSync(path.join(dir, f)).size, 0) / 1024; console.log(`${mitBild.length} Titel für den Auftakt, ${gratis.length} kostenlose Titel, ${behalten.size} Bilder, ${kb.toFixed(0)} KB`);
for (const d of mitBild) console.log(`  ${d.typ} „${d.titel}“ ${d.jahr}, FSK ${d.fsk || '?'}, ${d.genre.join(', ')}, ${d.umfang} | Abo: ${d.abo.join(', ')} | ${d.text.length} Zeichen | ${(fs.statSync(path.join(dir, d.gross)).size / 1024).toFixed(0)} KB`); console.log('  gratis:', gratis.map((d) => `${d.titel} (${d.gratis.slice(0, 2).join(', ')})`).join('; '));
