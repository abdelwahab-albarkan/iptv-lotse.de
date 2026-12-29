document.documentElement.classList.add('js');
addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Menü: schließt mit Escape und bei Klick daneben */
  const k = $('.menue-knopf'), n = $('.themen');
  if (k && n) {
    const auf = (o) => { n.classList.toggle('offen', o); k.setAttribute('aria-expanded', o); k.textContent = o ? 'Schließen' : 'Menü'; };
    k.addEventListener('click', () => auf(!n.classList.contains('offen')));
    $('.such-knopf')?.addEventListener('click', () => { auf(true); $('.suche input', n).focus(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && n.classList.contains('offen')) { auf(false); k.focus(); } });
    addEventListener('click', (e) => { if (n.classList.contains('offen') && !e.target.closest('.themen,.menue-knopf,.such-knopf')) auf(false); });
  }

  /* Suche mit Vorschlägen: Begriff oder Seitennummer */
  const norm = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9+&]+/g, ' ').trim();
  let idx, lade; const hole = (u) => (lade ??= fetch(u).then((r) => r.json()).then((x) => (idx = x.map((p) => ({ ...p, a: norm(p.t), b: norm(p.k) })))).catch(() => (lade = null)));
  $$('.suche').forEach((f, nr) => {
    const i = $('input', f), l = document.createElement('ul'); l.className = 'vorschlag'; l.id = 'vorschlag-' + nr; l.hidden = true; l.setAttribute('role', 'listbox'); l.setAttribute('aria-label', 'Vorschläge'); f.append(l);
    i.setAttribute('role', 'combobox'); i.setAttribute('aria-expanded', 'false'); i.setAttribute('aria-controls', l.id); i.setAttribute('aria-autocomplete', 'list'); let h = [], w = -1;
    const zu = () => { l.hidden = true; w = -1; i.setAttribute('aria-expanded', 'false'); i.removeAttribute('aria-activedescendant'); };
    const wahl = (x) => { w = x; $$('li', l).forEach((e, j) => e.setAttribute('aria-selected', j === w)); w < 0 ? i.removeAttribute('aria-activedescendant') : i.setAttribute('aria-activedescendant', `${l.id}-${w}`); };
    const zeige = () => {
      const q = i.value.trim(), t = norm(q); if (!idx || !t) return zu();
      if (/^\d+$/.test(t)) h = idx.filter((p) => String(p.n).startsWith(t)); else { const T = t.split(' '); h = idx.map((p) => { let s = 0; for (const y of T) { const z = p.a.includes(y) ? (p.a.startsWith(y) ? 9 : 6) : p.b.includes(y) ? 3 : -5; s += z; } return [s, p]; }).filter((x) => x[0] > 0).sort((a, b) => b[0] - a[0]).map((x) => x[1]); }
      h = h.slice(0, 6); if (!h.length) return zu(); l.replaceChildren(...h.map((p, j) => { const e = document.createElement('li'), s = document.createElement('span'), b = document.createElement('b'); s.textContent = p.t; b.textContent = p.n; b.className = 'nr'; e.id = `${l.id}-${j}`; e.setAttribute('role', 'option'); e.setAttribute('aria-selected', 'false'); e.append(s, b); e.addEventListener('mousedown', (v) => { v.preventDefault(); location.href = p.u; }); return e; })); w = -1; l.hidden = false; i.setAttribute('aria-expanded', 'true');
    };
    i.addEventListener('focus', () => hole(f.dataset.index).then(zeige)); i.addEventListener('input', () => hole(f.dataset.index).then(zeige)); i.addEventListener('blur', zu);
    i.addEventListener('keydown', (e) => { if (l.hidden) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const m = h.length; wahl(e.key === 'ArrowDown' ? (w + 1) % m : (w - 1 + m) % m); } else if (e.key === 'Escape') { e.stopPropagation(); zu(); } else if (e.key === 'Enter' && w >= 0) { e.preventDefault(); location.href = h[w].u; } });
  });

  /* Die Seitennummer läuft einmal auf ihren Wert, wie beim Videotext */
  const z = $('.artikel-kopf .tafel-nr[data-n]');
  if (z && !ruhig && !document.hidden) { const ziel = +z.dataset.n, von = Math.max(100, ziel - 17), t0 = performance.now(), lauf = (t) => { const p = Math.min(1, (t - t0) / 420), e = 1 - (1 - p) ** 3; z.firstChild.textContent = Math.round(von + (ziel - von) * e); if (p < 1) requestAnimationFrame(lauf); }; requestAnimationFrame(lauf); }

  /* Inhaltsverzeichnis: am Desktop offen, aktueller Abschnitt markiert */
  const t = $('.toc details'), breit = matchMedia('(min-width:68rem)');
  if (t) {
    if (breit.matches) t.open = true;
    const L = $$('.toc a'), H = L.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
    const setze = () => { let a = 0; H.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) a = i; }); L.forEach((x, i) => (i === a ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'))); };
    if (H.length) { new IntersectionObserver(setze, { rootMargin: '-120px 0px -60% 0px' }).observe(H[0]); let w; addEventListener('scroll', () => { w ??= requestAnimationFrame(() => { w = null; setze(); }); }, { passive: true }); setze(); }
    if (!breit.matches) L.forEach((a) => a.addEventListener('click', () => (t.open = false)));
  }

  /* Breite Tabellen: der rechte Rand läuft aus, solange dort noch Spalten folgen */
  const b = $$('.tabelle'), m = (e) => e.classList.toggle('mehr', e.scrollWidth - e.clientWidth - e.scrollLeft > 4);
  b.forEach((e) => { m(e); e.addEventListener('scroll', () => m(e), { passive: true }); }); if (b.length) addEventListener('resize', () => b.forEach(m));

  /* Verzeichnis auf Bereichsseiten filtern */
  const fi = $('#filter'); if (fi) fi.addEventListener('input', () => { const q = norm(fi.value); let c = 0; $$('[data-liste] li').forEach((e) => { const o = !q || norm(e.textContent).includes(q); e.hidden = !o; c += o; }); $$('.gruppe').forEach((g) => (g.hidden = !$('li:not([hidden])', g))); $('#filter-status').textContent = q ? (c ? `${c} gefunden` : 'Nichts gefunden. Versuchen Sie einen kürzeren Begriff.') : ''; });
});
