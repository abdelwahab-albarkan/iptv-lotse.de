import fs from 'node:fs';
export function readCsv(f) {
  const t = fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '');
  const rows = []; let r = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; }
    else if (x === '"') q = true;
    else if (x === ',') { r.push(c); c = ''; }
    else if (x === '\n') { r.push(c.replace(/\r$/, '')); rows.push(r); r = []; c = ''; }
    else c += x;
  }
  const h = rows[0];
  return rows.slice(1).filter((x) => x.length === h.length).map((x) => Object.fromEntries(h.map((k, i) => [k, x[i]])));
}
export function writeCsv(f, cols, rows) {
  const e = (v) => { v = String(v ?? ''); return /[",\n;]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  fs.writeFileSync(f, '\uFEFF' + [cols.join(','), ...rows.map((r) => cols.map((c) => e(r[c])).join(','))].join('\n') + '\n');
}
