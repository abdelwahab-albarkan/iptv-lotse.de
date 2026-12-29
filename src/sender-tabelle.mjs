// Baut aus content/data/sender.json die Empfangstabelle eines Senders. Im Text: „:::sender schlüssel“
import fs from 'node:fs';
const D = Object.fromEntries(JSON.parse(fs.readFileSync('content/data/sender.json', 'utf8')).sender.map((s) => [s.key, s]));
const uniq = (a) => [...new Set(a)];
export function senderTabelle(key) {
  const s = D[key]; if (!s) return null; const R = [];
  if (s.zattoo) { const p = s.zattoo.pakete, q = s.zattoo.qualitaet, b = p.filter((x) => x !== 'Free'); R.push(['Zattoo[[zattoo-sender]]', p.includes('Free') ? 'ja, auch in Zattoo Free' : p.includes('Smart HD') ? 'ab Smart HD' : `nur ${p.join(', ')}`, q.length === b.length && q.length ? uniq(q).map((x) => `${x} mit ${b.filter((_, i) => q[i] === x).join(' und ')}`).join(', ') : 'keine Angabe']); }
  if (s.waipu) R.push(['waipu.tv[[waipu-sender]]', s.waipu.gruppe === 'Pay-TV' ? 'nur Perfect Plus' : 'ja', s.waipu.fullhd ? 'Full HD mit Perfect Plus' : 'einfache Auflösung oder HD']);
  if (s.joyn) R.push([`Joyn[[${s.joynQuelle || 'joyn-live'}]]`, 'kostenlos', s.joyn === 'hd' ? 'HD' : 'HD nur mit Joyn+']);
  if (s.dvbt2) R.push(['Antenne, DVB-T2 HD[[freenet-sender]]', s.dvbt2 === 'frei' ? 'frei, ohne Abo' : 'mit freenet TV', 'HD']);
  if (s.astra) { const f = (a) => uniq(a.map((x) => `${Number(x.mhz).toLocaleString('de-DE')} MHz ${x.pol === 'H' ? 'horizontal' : 'vertikal'}, Symbolrate ${x.sr}`)).join('; '), sd = s.astra.filter((x) => x.norm === 'DVB-S' && x.frei), hf = s.astra.filter((x) => x.norm === 'DVB-S2' && x.frei), hv = s.astra.filter((x) => x.norm === 'DVB-S2' && !x.frei && !/UHD/.test(x.name)); if (hf.length) R.push(['Satellit ASTRA 19,2° Ost[[astra-sender]]', 'frei, ohne Abo', f(hf)]); if (sd.length) R.push([`Satellit, ältere Norm DVB-S[[astra-sender]]`, 'frei, ohne Abo', f(sd)]); if (hv.length) R.push([`Satellit in HD[[astra-sender]]`, s.hdplus ? 'verschlüsselt, mit HD+' : 'verschlüsselt, Pay-TV', f(hv)]); }
  if (s.uhd) R.push(['Satellit in UHD[[hdplus-sender]]', 'einzelne Sendungen mit HD+', 'UHD']);
  return `| Weg | Verfügbar | Qualität oder Frequenz |\n|---|---|---|\n${R.map((r) => `| ${r.join(' | ')} |`).join('\n')}\n`;
}
