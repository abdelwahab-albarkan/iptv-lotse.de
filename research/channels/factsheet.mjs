// Druckt das Datenblatt ausgewählter Sender, damit Texte nur belegte Angaben enthalten. Aufruf: node research/channels/factsheet.mjs <suchwort> [...]
import fs from 'node:fs';
const J = (f) => JSON.parse(fs.readFileSync(f, 'utf8')), S = J('content/data/sender.json').sender, W = J('research/channels/waipu-all.json'), Z = Object.values(J('research/channels/channels.json').zattoo), A = Object.values(J('research/channels/astra.json')), P = J('research/channels/profiles.json');
const plain = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/&#x2f;/g, '/').replace(/[^a-z0-9]/g, '');
for (const q of process.argv.slice(2)) {
  const r = new RegExp(q, 'i'), t = (n) => r.test(plain(n)); console.log(`\n## ${q}`);
  console.log(' Zattoo:', Z.filter((c) => t(c.name)).map((c) => `${c.name.replace('&#x2F;', '/')} [${Object.keys(c.pk).includes('Free') ? 'Free' : Object.keys(c.pk)[0]}]`).join('; ') || '-');
  console.log(' waipu:', Object.keys(W).filter((n) => t(n) && !/Livestream/.test(n)).map((n) => `${n} [${/ee5d2a9d/.test(Object.keys(W[n]).join()) ? 'Free-TV' : /086e4456/.test(Object.keys(W[n]).join()) ? 'Pay-TV' : 'Themenkanal'}]`).join('; ') || '-');
  console.log(' ASTRA:', A.filter((c) => t(c.name)).map((c) => `${c.name} ${c.frequency}${c.polarisation} ${c.standard === 'DVB-S2' ? 'S2' : 'S'} ${c.encryption === 'None' ? 'frei' : 'verschl'}`).join('; ') || '-');
  console.log(' sonst:', S.filter((c) => t(c.key)).map((c) => `${c.key}: Antenne ${c.dvbt2 || '-'}, HD+ ${c.hdplus ? 'ja' : '-'}, UHD ${c.uhd ? 'ja' : '-'}, Joyn ${c.joyn || '-'}`).join('; ') || '-');
}
