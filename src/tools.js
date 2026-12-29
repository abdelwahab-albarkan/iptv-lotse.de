/* Rechner und Wegweiser. Alles läuft im Browser, es werden keine Eingaben übertragen. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const euro = (n) => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
  const zahl = (n, d = 1) => n.toLocaleString('de-DE', { maximumFractionDigits: d });
  const live = (form, fn) => { if (!form) return; form.addEventListener('input', fn); form.addEventListener('submit', (e) => e.preventDefault()); fn(); };
  const val = (f, n) => { const v = parseFloat(String(f.elements[n].value).replace(',', '.')); return Number.isFinite(v) && v >= 0 ? v : 0; };

  /* Wegweiser: Der Fernseher auf der Startseite zeigt die passenden Seiten */
  const finder = $('#finder');
  if (finder) {
    const L = JSON.parse($('#finder-daten').textContent), rat = $('#rat'), ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches; let erst = true;
    live(finder, () => {
      const a = finder.elements.anschluss.value, g = finder.elements.geraet.value, w = finder.elements.wunsch.value; let satz, ziele;
      if (a === 'kein') { satz = 'Antenne und Satellit zeigen ARD und ZDF ohne Abo.' + (w === 'hd' ? ' Private in HD kosten extra.' : ''); ziele = ['dvb-t2-antenne', 'satellit-oder-antenne', 'fernsehen-ohne-kabel']; }
      else if (a === 'unterwegs') { satz = 'Unterwegs entscheidet das Datenvolumen Ihres Tarifs.'; ziele = ['wohnmobil', 'iptv-datenverbrauch', w === 'gratis' ? 'kostenlos-fernsehen-internet' : 'deutsches-fernsehen-ausland']; }
      else {
        const ger = { smart: 'smart-tv-ohne-antennenanschluss', alt: 'tv-stick-ohne-vertrag', mobil: 'iptv-app-android' }[g], gs = { smart: 'Ihr Smart-TV braucht nur eine App.', alt: 'Ein Stick am HDMI-Anschluss genügt.', mobil: 'Auf Handy und PC reicht App oder Browser.' }[g];
        const W = { gratis: ['Vieles ist gratis, nur RTL fehlt.', ['kostenlos-fernsehen-internet', ger, 'zattoo-oder-joyn']], hd: ['Private in HD gibt es ab 6,99 € im Monat.', ['iptv-anbieter-vergleich', ger, 'iptv-kosten']], aufnehmen: ['Beim Speicherplatz sind die Unterschiede groß.', ['iptv-aufnehmen', 'waipu-tv-oder-zattoo', ger]], sport: ['Die Bundesliga braucht ein Sportabo.', ['bundesliga-streamen', 'fussball-kostenlos-live', ger]] }[w];
        satz = gs + ' ' + W[0]; ziele = W[1];
      }
      rat.innerHTML = `<p class="oben"><b>${L[ziele[0]].n}</b><span>Ihre Seiten</span></p><p>${satz}</p><ul>${ziele.map((id) => `<li><a href="${L[id].u}"><span>${L[id].t}</span><span class="nr">${L[id].n}</span></a></li>`).join('')}</ul>`;
      if (!erst && !ruhig) [...$$('.oben, #rat > p:not(.oben), #rat li', rat.parentNode)].forEach((e, n) => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 60, delay: n * 45, fill: 'backwards', easing: 'steps(1,end)' })); if (!erst) { clearTimeout(finder.t); finder.t = setTimeout(() => rat.getAnimations({ subtree: true }).forEach((x) => x.cancel()), 450); } erst = false;
    });
  }

  /* Bandbreite */
  const bw = $('#t-bandbreite');
  live(bw, () => {
    const hd = val(bw, 'hd'), fhd = val(bw, 'fhd'), uhd = val(bw, 'uhd'), rest = val(bw, 'rest'), da = val(bw, 'da');
    const strom = hd * 5 + fhd * 8 + uhd * 25, soll = (strom + rest) * 1.3;
    $('#e-bandbreite').innerHTML = strom + rest === 0 ? '<p>Tragen Sie mindestens einen Stream ein.</p>' :
      `<p class="gross">rund ${zahl(Math.ceil(soll), 0)} Mbit/s</p><p>${zahl(strom, 0)} Mbit/s für die Streams, ${zahl(rest, 0)} Mbit/s für andere Geräte, dazu 30 Prozent Reserve.</p>` +
      (da ? `<p><strong>${da >= soll ? 'Ihre gemessene Geschwindigkeit reicht rechnerisch aus.' : da >= strom + rest ? 'Es wird knapp: Die Reserve fehlt.' : 'Ihre gemessene Geschwindigkeit reicht rechnerisch nicht.'}</strong> ${da >= soll ? 'Ruckelt es trotzdem, liegt es eher am WLAN, am Gerät oder am Anbieter.' : 'Senken Sie die Bildqualität oder verteilen Sie große Downloads auf andere Zeiten.'}</p>` : '');
  });

  /* Datenverbrauch */
  const dv = $('#t-daten');
  live(dv, () => {
    const rate = val(dv, 'rate'), std = val(dv, 'std'), tage = val(dv, 'tage'), vol = val(dv, 'vol');
    const jeStd = rate * 0.45, monat = jeStd * std * tage;
    $('#e-daten').innerHTML = `<p class="gross">${zahl(jeStd, 2)} GB pro Stunde</p><p>Bei ${zahl(std)} Stunden an ${zahl(tage, 0)} Tagen sind das rund <strong>${zahl(monat, 0)} GB</strong> im Monat.</p>` +
      (vol && jeStd ? `<p>${zahl(vol, 0)} GB reichen für etwa <strong>${zahl(vol / jeStd, 0)} Stunden</strong>.</p>` : '');
  });

  /* Kosten */
  const ko = $('#t-kosten');
  live(ko, () => {
    const m = val(ko, 'tv') + val(ko, 'extra'), einmal = val(ko, 'einmal'), kabel = val(ko, 'kabel');
    const j1 = m * 12 + einmal, j2 = m * 24 + einmal;
    $('#e-kosten').innerHTML = `<p class="gross">${euro(j2)} in zwei Jahren</p><p>Im ersten Jahr ${euro(j1)}, umgerechnet ${euro(j2 / 24)} im Monat über 24 Monate.</p>` +
      (kabel ? `<p>${Math.abs(j2 - kabel * 24) < 0.005 ? 'Beide Lösungen kosten in zwei Jahren gleich viel.' : j2 < kabel * 24 ? `Gegenüber Ihrem Kabelvertrag sparen Sie in zwei Jahren ${euro(kabel * 24 - j2)}.` : `Ihr Kabelvertrag wäre in zwei Jahren ${euro(j2 - kabel * 24)} günstiger.`}</p>` : '');
  });

  /* Diagnose */
  const di = $('#t-diagnose');
  live(di, () => {
    const s = di.elements.symptom.value, w = di.elements.wo.value, z = di.elements.zeit.value;
    const L = JSON.parse($('#diagnose-daten').textContent); const a = (id) => `<a href="${L[id].u}">${L[id].t}</a>`;
    let u, tun;
    if (s === 'gleichmaessig') { u = 'Bildrate, nicht Internet'; tun = `Bei Schwenks und Laufschriften fallen Ruckler auf, das Bild bleibt aber nie stehen. Stellen Sie das Gerät auf 50 Hz: ${a('bild-ruckelt-50-hz')}.`; }
    else if (w === 'ein-sender') { u = 'Quelle oder Sender'; tun = 'Nur ein Programm ist betroffen. Prüfen Sie denselben Sender auf der Website oder in der Mediathek. Stockt er auch dort, hilft nur warten.'; }
    else if (w === 'ein-geraet' || w === 'wlan') { u = w === 'wlan' ? 'WLAN' : 'Gerät oder dessen WLAN-Empfang'; tun = `Verbinden Sie das Gerät testweise per Netzwerkkabel. Läuft es dann sauber, geht es hier weiter: ${a('iptv-funktioniert-nicht-wlan')}.`; }
    else if (z === 'abends') { u = 'Auslastung am Abend, im Haus oder beim Netzbetreiber'; tun = `Messen Sie abends und vormittags per Kabel und vergleichen Sie die Werte mit Ihrem Bedarf: ${a('iptv-bandbreite')}.`; }
    else { u = 'Router, Leitung oder Anbieter'; tun = `Starten Sie den Router neu und prüfen Sie dann, ob andere Dienste ebenfalls betroffen sind: ${a('iptv-stoerung-heute')}. Bleibt es dabei, prüfen Sie die ${a('iptv-fritzbox-einstellungen')}.`; }
    $('#e-diagnose').innerHTML = `<p class="gross">${u}</p><p>${tun}</p>`;
  });

  /* Playlist-Baukasten */
  const pl = $('#t-m3u');
  live(pl, () => {
    const esc = (x) => x.replace(/"/g, "'").replace(/[\r\n]+/g, ' ').trim();
    const zeilen = pl.elements.liste.value.split(/\n/).map((z) => z.trim()).filter(Boolean); const out = ['#EXTM3U']; const fehler = [];
    zeilen.forEach((z, i) => { const [name, url, gruppe] = z.split('|').map((x) => (x || '').trim()); if (!name || !/^(https?|rtsp|udp|rtp):\/\//i.test(url || '')) { fehler.push(i + 1); return; } out.push(`#EXTINF:-1 tvg-name="${esc(name)}"${gruppe ? ` group-title="${esc(gruppe)}"` : ''},${esc(name)}`, url); });
    const text = out.join('\n') + '\n'; $('#e-m3u-text').textContent = text;
    $('#e-m3u-hinweis').textContent = fehler.length ? `Zeile ${fehler.join(', ')}: Es fehlt der Name oder eine Adresse, die mit http, https, rtsp, rtp oder udp beginnt.` : out.length === 3 ? '1 Eintrag.' : `${(out.length - 1) / 2} Einträge.`;
    const b = $('#e-m3u-datei'); if (b.dataset.url) URL.revokeObjectURL(b.dataset.url); b.dataset.url = b.href = URL.createObjectURL(new Blob([text], { type: 'audio/x-mpegurl' }));
  });

  /* Prüfliste seriöse Anbieter */
  const pr = $('#t-pruefung');
  live(pr, () => {
    const rot = $$('[data-w="rot"]:checked', pr).length, gruen = $$('[data-w="gruen"]:checked', pr).length;
    $('#e-pruefung').innerHTML = rot >= 2 ? '<p class="gross">Finger weg</p><p>Mehrere typische Merkmale nicht lizenzierter Angebote treffen zu.</p>' : rot === 1 ? '<p class="gross">Erst klären, dann zahlen</p><p>Ein Warnzeichen reicht, um vor der Zahlung nachzufragen. Eine ausweichende Antwort ist auch eine Antwort.</p>' : gruen >= 3 ? '<p class="gross">Unauffällig</p><p>Die geprüften Punkte sprechen für ein reguläres Angebot. Eine Garantie ist das nicht.</p>' : '<p class="gross">Noch keine Einschätzung</p><p>Haken Sie an, was auf das Angebot zutrifft.</p>';
  });

  /* Suche */
  const sb = $('#treffer');
  if (sb) {
    const norm = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9+&]+/g, ' ').trim();
    const q = new URLSearchParams(location.search).get('q') || ''; $$('input[name=q]').forEach((i) => { i.value = q; });
    const st = $('#such-status'); const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    if (!q.trim()) st.textContent = 'Geben Sie einen Begriff oder eine Seitennummer ein, zum Beispiel „ruckelt“ oder 601.';
    else fetch(sb.dataset.index).then((r) => r.json()).then((idx) => {
      const nr = idx.find((x) => String(x.n) === q.trim()); if (nr) { location.replace(nr.u); return; }
      const w = norm(q).split(' ').filter((x) => x.length > 1);
      const hits = idx.map((x) => { const t = norm(x.t), k = norm(x.k), d = norm(x.d); let p = 0; for (const y of w) { let s = 0; if (t.includes(y)) s += 6; if (k.includes(y)) s += 3; if (d.includes(y)) s += 1; if (!s) p -= 4; p += s; } if (t.includes(norm(q)) || k.includes(norm(q))) p += 6; return { x, p }; }).filter((h) => h.p > 0).sort((a, b) => b.p - a.p).slice(0, 20);
      st.textContent = hits.length ? `${hits.length} Treffer für „${q}“` : `Nichts gefunden für „${q}“. Versuchen Sie einen kürzeren Begriff oder öffnen Sie das Verzeichnis aller Seiten.`;
      sb.innerHTML = hits.map(({ x }) => `<li><a href="${x.u}">${esc(x.t)}</a><p>${esc(x.d)}</p></li>`).join('');
    }).catch(() => { st.textContent = 'Die Suche konnte nicht geladen werden. Alle Seiten finden Sie im Verzeichnis.'; });
  }
})();
