// Meldet URLs per IndexNow (Bing, Yandex, api.indexnow.org) nach dem Veröffentlichen der Website.
// Aufruf: npm run indexnow             (liest dist/sitemap.xml)
//         npm run indexnow -- --dry-run (prüft nur ohne Versand)
//         npm run indexnow -- --remote  (lädt Sitemap von der Live-Domain)
//         npm run indexnow -- https://iptv-lotse.de/seite/
import fs from 'node:fs';
import path from 'node:path';
import cfg from '../site.config.mjs';

const SITE_URL = cfg.baseUrl.replace(/\/$/, '');
const HOST = new URL(SITE_URL).hostname;
const KEY = cfg.indexNowKey;
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const ENGINES = [
  'https://api.indexnow.org/IndexNow',
  'https://www.bing.com/IndexNow',
  'https://yandex.com/indexnow',
];

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const remote = args.includes('--remote');
const specificUrls = args.filter((a) => a.startsWith('http'));

if (!KEY) {
  console.error('indexNowKey fehlt in site.config.mjs.');
  process.exit(1);
}

const parseSitemap = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

async function getUrls() {
  if (specificUrls.length > 0) return specificUrls;
  if (remote) {
    const smUrl = `${SITE_URL}/sitemap.xml`;
    console.log(`Lade Sitemap von ${smUrl} ...`);
    const res = await fetch(smUrl, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status} beim Laden von ${smUrl}`);
    return parseSitemap(await res.text());
  }
  const localSm = path.join('dist', 'sitemap.xml');
  if (!fs.existsSync(localSm)) {
    throw new Error(`${localSm} fehlt. Bitte zuerst "npm run build" ausführen.`);
  }
  return parseSitemap(fs.readFileSync(localSm, 'utf8'));
}

async function submit(urls) {
  const batchSize = 1000;
  console.log(`IndexNow für ${HOST}: ${urls.length} URLs, Schlüsseldatei: ${KEY_LOCATION}`);
  if (dryRun) {
    console.log('Dry-Run aktiv: keine Anfrage gesendet.');
    console.log('Beispiele:', urls.slice(0, 5));
    return;
  }

  for (let i = 0; i < urls.length; i += batchSize) {
    const urlList = urls.slice(i, i + batchSize);
    const payload = JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList });
    for (const engine of ENGINES) {
      try {
        const res = await fetch(engine, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: payload,
          signal: AbortSignal.timeout(15000),
        });
        if (res.ok || res.status === 202) {
          console.log(`ok     ${engine} (HTTP ${res.status})`);
        } else {
          const text = await res.text().catch(() => '');
          console.log(`FEHLER ${engine} (HTTP ${res.status})${text ? `: ${text.slice(0, 120)}` : ''}`);
        }
      } catch (err) {
        console.log(`FEHLER ${engine}: ${err.message}`);
      }
    }
  }
}

try {
  const urls = await getUrls();
  if (!urls.length) throw new Error('Keine URLs gefunden.');
  await submit(urls);
} catch (err) {
  console.error(`Fehler: ${err.message}`);
  process.exit(1);
}
