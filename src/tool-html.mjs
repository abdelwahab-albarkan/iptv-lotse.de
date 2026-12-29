// HTML der Rechner. Die Logik steht in src/tools.js, ohne JavaScript bleiben die Tabellen im Artikel nutzbar.
const feld = (n, l, small, v, attr = 'min="0" step="1"') => `<label>${l}${small ? `<small>${small}</small>` : ''}<input type="number" inputmode="decimal" name="${n}" value="${v}" ${attr}></label>`;
const rahmen = (titel, inhalt) => `<div class="werkzeug"><p class="kasten-t">${titel}</p>${inhalt}</div>\n`;
const ohneJs = '<noscript><p>Der Rechner braucht JavaScript. Die Werte zum Selbstrechnen stehen im Text.</p></noscript>';

export const tools = {
  bandbreite: () => rahmen('Bandbreite berechnen', `<form id="t-bandbreite" class="spalten">
${feld('hd', 'Streams in HD (720p)', 'je 5 Mbit/s', 1)}${feld('fhd', 'Streams in Full HD (1080p)', 'je 8 Mbit/s', 1)}
${feld('uhd', 'Streams in 4K', 'je 25 Mbit/s, Empfehlung der Telekom', 0)}${feld('rest', 'Andere Nutzung in Mbit/s', 'Videokonferenz, Spiele, Downloads', 10)}
${feld('da', 'Gemessene Geschwindigkeit in Mbit/s', 'freiwillig, aus Ihrem Speedtest', '')}</form><div class="ergebnis" id="e-bandbreite" aria-live="polite">${ohneJs}</div>`),
  daten: () => rahmen('Datenverbrauch berechnen', `<form id="t-daten" class="spalten">
<label>Bildqualität<select name="rate"><option value="1.7">Niedrig, 360p (1,7 Mbit/s)</option><option value="2.2">Mittel, 540p (2,2 Mbit/s)</option><option value="5" selected>HD, 720p (5 Mbit/s)</option><option value="8">Full HD, 1080p (8 Mbit/s)</option><option value="25">4K (25 Mbit/s)</option></select></label>
${feld('std', 'Stunden pro Tag', '', 2, 'min="0" max="24" step="0.5"')}${feld('tage', 'Tage im Monat', '', 30, 'min="0" max="31" step="1"')}${feld('vol', 'Datenvolumen in GB', 'freiwillig, aus Ihrem Tarif', '')}</form><div class="ergebnis" id="e-daten" aria-live="polite">${ohneJs}</div>`),
  kosten: () => rahmen('Kosten über zwei Jahre', `<form id="t-kosten" class="spalten">
${feld('tv', 'TV-Paket pro Monat in Euro', 'zum Beispiel 6,99', 6.99, 'min="0" step="0.01"')}${feld('extra', 'Zusatzoptionen pro Monat in Euro', 'Sportabo, Pay-TV, Aufnahmespeicher', 0, 'min="0" step="0.01"')}
${feld('einmal', 'Einmalige Kosten in Euro', 'Stick, Versand, Aktivierung', 40, 'min="0" step="0.01"')}${feld('kabel', 'Bisheriger Kabelvertrag pro Monat in Euro', 'freiwillig, für den Vergleich', '', 'min="0" step="0.01"')}</form><div class="ergebnis" id="e-kosten" aria-live="polite">${ohneJs}</div>`),
  diagnose: (byId) => rahmen('Ursache eingrenzen', `<form id="t-diagnose">
<label>Was sehen Sie?<select name="symptom"><option value="stockt">Das Bild steht oder lädt nach</option><option value="gleichmaessig">Es läuft durch, wirkt aber unruhig</option><option value="kloetzchen">Unschärfe oder Klötzchen</option></select></label>
<label>Wo tritt es auf?<select name="wo"><option value="alle">Auf allen Geräten und Sendern</option><option value="ein-geraet">Nur auf einem Gerät</option><option value="wlan">Nur im WLAN, per Kabel läuft es</option><option value="ein-sender">Nur bei einem Sender</option></select></label>
<label>Wann tritt es auf?<select name="zeit"><option value="immer">Zu jeder Zeit</option><option value="abends">Vor allem abends</option></select></label></form><div class="ergebnis" id="e-diagnose" aria-live="polite">${ohneJs}</div><script type="application/json" id="diagnose-daten">${JSON.stringify(Object.fromEntries(['bild-ruckelt-50-hz', 'iptv-funktioniert-nicht-wlan', 'iptv-bandbreite', 'iptv-stoerung-heute', 'iptv-fritzbox-einstellungen'].map((i) => [i, { u: byId[i].url, t: byId[i].h1 }])))}</script>`),
  m3u: () => rahmen('Playlist zusammenstellen', `<form id="t-m3u"><label>Eine Zeile pro Sender: Name | Adresse | Gruppe<small>Die Gruppe können Sie weglassen. Ihre Eingaben bleiben im Browser.</small><textarea name="liste" rows="5" spellcheck="false">Mein Kabelsender 1 | rtsp://192.168.178.1:554/ | Wohnzimmer
Eigene Kamera | http://192.168.178.40/stream.m3u8 | Zuhause</textarea></label></form><div class="ergebnis"><p id="e-m3u-hinweis" aria-live="polite"></p><pre><code id="e-m3u-text"></code></pre><p><a class="knopf" id="e-m3u-datei" download="playlist.m3u" href="#">Playlist speichern</a></p>${ohneJs}</div>`),
  pruefung: () => rahmen('Angebot prüfen', `<form id="t-pruefung">${[
    ['rot', 'Tausende Sender samt Sky und DAZN kosten nur wenige Euro im Monat oder einmalig'], ['rot', 'Bezahlt werden soll per Kryptowährung, Gutscheinkarte oder an eine Privatperson'], ['rot', 'Bestellung und Hilfe laufen nur über WhatsApp, Telegram oder Discord'], ['rot', 'Es gibt kein Impressum, oder Name und Anschrift lassen sich nicht nachprüfen'], ['rot', 'Der Anbieter rät zu einem VPN, damit niemand etwas merkt'],
    ['gruen', 'Im Impressum stehen Firma, Anschrift, E-Mail und Registernummer'], ['gruen', 'Die App liegt unter dem Namen des Anbieters im Store von Google, Apple, Samsung, LG oder Amazon'], ['gruen', 'Es gibt AGB, Widerrufsbelehrung und eine Kündigungsmöglichkeit auf der Website'], ['gruen', 'Sky und DAZN fehlen oder kosten ungefähr so viel wie beim Original'],
  ].map(([w, l]) => `<label class="haken"><input type="checkbox" data-w="${w}"><span>${l}</span></label>`).join('')}</form><div class="ergebnis" id="e-pruefung" aria-live="polite">${ohneJs}</div>`),
};
