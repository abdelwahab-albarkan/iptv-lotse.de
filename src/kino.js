/* Filmauftakt und Serienreihe der Startseite. Bilder und Daten kommen vom eigenen Server. */
(() => {
  const K = document.querySelector('.kino'); if (!K) return;
  const $$ = (s, r = K) => [...r.querySelectorAll(s)], B = $$('.leinwand figure'), F = $$('.film'), R = $$('.rolle li button'), pause = K.querySelector('.pause'), L = K.querySelector('.leinwand'), ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const DAUER = 9000, schnitt = 'cubic-bezier(.77,0,.18,1)', aus = 'cubic-bezier(.19,1,.22,1)'; let i = 0, ticket = 0, laeuft = false, halt = ruhig, uhr, rest = DAUER, start = 0, sperre = 0;
  const kopf = document.querySelector('.kopf'), fest = () => kopf.classList.toggle('fest', scrollY > 24); fest();
  /* Sanftes Scroll-Parallax auf der Kinoleinwand */
  let pyLock; const parallax = () => { fest(); if (ruhig || pyLock) return; pyLock = requestAnimationFrame(() => { pyLock = null; const y = scrollY, h = K.offsetHeight || 800; if (y < h + 120) L.style.setProperty('--py', `${(y * 0.24).toFixed(1)}px`); }); };
  addEventListener('scroll', parallax, { passive: true });
  /* Feine Kamerabewegung bei Mauszeiger (nur Desktop) */
  if (!ruhig && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    K.addEventListener('pointermove', (e) => { const r = K.getBoundingClientRect(), mx = ((e.clientX - r.left) / r.width - 0.5) * -12, my = ((e.clientY - r.top) / r.height - 0.5) * -7; L.style.setProperty('--mx', `${mx.toFixed(1)}px`); L.style.setProperty('--my', `${my.toFixed(1)}px`); }, { passive: true });
    K.addEventListener('pointerleave', () => { L.style.setProperty('--mx', '0px'); L.style.setProperty('--my', '0px'); });
  }
  const lade = (n) => { const im = B[n].querySelector('img'); if (im.dataset.srcset) { im.srcset = im.dataset.srcset; im.src = im.dataset.src; delete im.dataset.srcset; } return im.decode().catch(() => {}); };
  const balken = () => R.forEach((b, n) => { const l = b.querySelector('i'); l.getAnimations().forEach((a) => a.cancel()); if (n === i && laeuft) l.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: DAUER, fill: 'forwards' }).currentTime = DAUER - rest; });
  const weiter = () => { clearTimeout(uhr); if (!laeuft) return; start = performance.now(); uhr = setTimeout(() => zeige((i + 1) % B.length), rest); balken(); lade((i + 1) % B.length); };
  const los = () => { if (halt || laeuft || document.hidden) return; laeuft = true; weiter(); }, stopp = () => { if (!laeuft) return; laeuft = false; clearTimeout(uhr); rest = Math.max(1500, rest - (performance.now() - start)); R.forEach((b) => b.querySelector('i').getAnimations().forEach((a) => a.pause())); };
  const titel = (f) => { $$('h2 span span', f).forEach((w, n) => w.animate([{ transform: 'translateY(112%) rotate(1.5deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 920, delay: 220 + n * 60, easing: aus, fill: 'backwards' })); $$('.folgt', f).forEach((e, n) => e.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 680, delay: 480 + n * 85, easing: aus, fill: 'backwards' })); };
  /* Ken-Burns-Kamerafahrt: wechselt sanft die Richtung je Film */
  const fahrt = (n) => { if (ruhig) return; const d = n % 2 ? 1 : -1; B[n].querySelector('img').animate([{ transform: `scale(1.13) translate3d(${d * 1.4}%,${d * 0.7}%,0)` }, { transform: 'scale(1.01) translate3d(0,0,0)' }], { duration: DAUER + 1800, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'forwards' }); };
  async function zeige(n) {
    if (n === i) return; const nr = ++ticket; clearTimeout(uhr); await Promise.race([lade(n), new Promise((k) => setTimeout(k, 1200))]); if (nr !== ticket) return; if (sperre) { sperre = 0; B.forEach((b, x) => { b.getAnimations({ subtree: true }).forEach((a) => a.finish()); if (x !== i) b.hidden = true; }); } if (n === i) return; sperre = 1; const alt = i, vor = n > alt || (alt === B.length - 1 && n === 0); i = n; rest = DAUER;
    B[n].hidden = false; B[n].style.zIndex = 2; B[alt].style.zIndex = 1; F[alt].hidden = true; F[n].hidden = false; R.forEach((b, x) => b.setAttribute('aria-current', x === n)); const r = R[n], l = r.closest('ul'); l.scrollTo({ left: r.offsetLeft - (l.clientWidth - r.offsetWidth) / 2, behavior: ruhig ? 'auto' : 'smooth' });
    const fertig = () => { if (nr !== ticket && i !== n) return; B.forEach((b, x) => { if (x !== i) b.hidden = true; }); sperre = 0; }; let a;
    if (ruhig) a = B[n].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    else { a = B[n].animate([{ clipPath: vor ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', filter: 'brightness(1.12)' }, { clipPath: 'inset(0)', filter: 'brightness(1)' }], { duration: 980, easing: schnitt }); B[alt].animate([{ transform: 'scale(1)', filter: 'brightness(1)' }, { transform: `translateX(${vor ? -8 : 8}%) scale(1.04)`, filter: 'brightness(.58)' }], { duration: 980, easing: schnitt }); fahrt(n); titel(F[n]); }
    a.finished.then(fertig, fertig); setTimeout(() => sperre && fertig(), 1300); if (laeuft) weiter(); else balken();
  }
  R.forEach((b, n) => b.addEventListener('click', () => { setze(true); zeige(n); }));
  const setze = (h) => { halt = h; pause.classList.toggle('steht', h); pause.setAttribute('aria-label', h ? 'Automatischen Wechsel starten' : 'Automatischen Wechsel anhalten'); h ? stopp() : los(); };
  pause.addEventListener('click', () => setze(!halt));
  $$('.filme, .rolle').forEach((e) => { e.addEventListener('pointerenter', (x) => x.pointerType === 'mouse' && stopp()); e.addEventListener('pointerleave', (x) => x.pointerType === 'mouse' && los()); }); K.addEventListener('focusin', stopp); K.addEventListener('focusout', (e) => { if (!K.contains(e.relatedTarget)) los(); });
  K.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); setze(true); zeige((i + 1) % B.length); } else if (e.key === 'ArrowLeft') { e.preventDefault(); setze(true); zeige((i - 1 + B.length) % B.length); } });
  document.addEventListener('visibilitychange', () => (document.hidden ? stopp() : los())); new IntersectionObserver(([e]) => (e.isIntersecting ? los() : stopp()), { threshold: .35 }).observe(K);
  /* Wischen auf dem Handy */
  let x0 = null; L.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true }); K.addEventListener('touchend', (e) => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 50) { setze(true); zeige((i + (d < 0 ? 1 : -1) + B.length) % B.length); } }, { passive: true });
  /* Filmplakate gestaffelt wie ein Vorhang einblenden */
  const G = document.querySelector('.gratis');
  if (G) {
    G.querySelectorAll('.plakate li').forEach((li, idx) => li.style.setProperty('--i', idx));
    if (ruhig || !('IntersectionObserver' in window)) G.classList.add('sichtbar');
    else { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { G.classList.add('sichtbar'); io.disconnect(); } }, { threshold: .12, rootMargin: '0px 0px -40px 0px' }); io.observe(G); }
  }
  /* „Auf den Fernseher“: Das Filmbild wandert auf den Fernseher im Wohnzimmer, danach erscheint dort die Auswahl */
  const ziel = document.querySelector('#fernseher'), tv = ziel.querySelector('.schirm');
  K.addEventListener('click', (e) => {
    if (!e.target.closest('a[href="#fernseher"]') || e.ctrlKey || e.metaKey || e.shiftKey || ruhig || !document.startViewTransition) return; e.preventDefault(); stopp();
    const k = new Image(); k.src = B[i].querySelector('img').currentSrc; k.alt = ''; k.className = 'auf-tv'; k.style.objectPosition = getComputedStyle(B[i].querySelector('img')).objectPosition; L.style.viewTransitionName = 'film';
    const v = document.startViewTransition(() => { L.style.viewTransitionName = ''; k.style.viewTransitionName = 'film'; tv.append(k); history.pushState(null, '', '#fernseher'); ziel.scrollIntoView({ behavior: 'instant' }); ziel.tabIndex = -1; ziel.focus({ preventScroll: true }); });
    const weg = () => k.remove(); v.finished.finally(() => { k.style.viewTransitionName = ''; k.animate([{ clipPath: 'inset(0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 420, delay: 450, easing: schnitt, fill: 'forwards' }).finished.then(weg, weg); setTimeout(weg, 1600); });
  });
  if (ruhig) setze(true); fahrt(0);
})();
