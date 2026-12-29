---
desc: Kodi für IPTV einrichten: PVR IPTV Simple Client installieren, M3U und EPG eintragen, Senderliste ordnen und typische Fehler beheben.
lead: Kodi bringt die nötige Erweiterung im offiziellen Repository mit: den PVR IPTV Simple Client. Sie tragen eine Playlist und eine EPG-Adresse ein, danach erscheint der Menüpunkt „TV“ mit Senderliste und Programmführer.
---
## Einrichten in acht Schritten

1. Kodi von kodi.tv oder aus dem App-Store Ihres Geräts installieren.
2. Zahnrad anklicken und „Addons“ öffnen.
3. „Aus Repository installieren“, dann „PVR-Clients“ wählen.
4. „PVR IPTV Simple Client“ auswählen und installieren[[kodi-wiki]]. Auf manchen Linux-Systemen kommt das Add-on über die Paketverwaltung.
5. Nach der Installation „Konfigurieren“ öffnen. Neuere Versionen verlangen, zuerst eine Konfiguration anzulegen.
6. Unter „Allgemein“ als Ort „Entfernter Pfad (Internetadresse)“ einstellen und die Adresse der M3U-Liste einfügen. Für eine Datei wählen Sie „Lokaler Pfad“[[kodi-github]].
7. Im Bereich „EPG“ die XMLTV-Adresse eintragen.
8. Add-on aktivieren oder Kodi neu starten. Im Hauptmenü steht nun „TV“.

Passende Adressen finden Sie auf den Seiten [M3U-Playlists mit deutschen Sendern](@m3u-playlist-legal) und [EPG für IPTV](@iptv-epg). Das Projekt Kodinerds bietet eine Fassung an, die auf Kodi zugeschnitten ist[[kodinerds]].

## Senderliste ordnen

Unter Einstellungen, „PVR & TV“, „Kanäle“ blenden Sie Sender aus, benennen sie um und ändern Nummern. Die Gruppen stammen aus `group-title` in der Playlist. Wer die Reihenfolge dauerhaft festlegen möchte, [schreibt die Liste selbst](@m3u-playlist-erstellen) und vergibt Nummern über `tvg-chno`.

## Zwei Einstellungen für ein ruhiges Bild

**Bildwiederholrate anpassen:** Einstellungen, Player, Videos, „Bildwiederholfrequenz anpassen“ auf „Bei Start/Stopp“. Damit schaltet Kodi auf 50 Hz, wenn der Sender mit 50 Bildern sendet. Der Punkt erscheint nur, wenn der Einstellungsgrad auf „Fortgeschritten“ oder höher steht.

**Timeshift:** In den Einstellungen des Add-ons lässt sich zeitversetztes Fernsehen einschalten. Kodi nutzt dafür ein zusätzliches Modul namens inputstream.ffmpegdirect[[kodi-github]]. Auf Geräten mit wenig Speicher lassen Sie es besser aus.

## Wenn etwas nicht klappt

| Problem | Ursache | Lösung |
|---|---|---|
| Menüpunkt „TV“ bleibt leer | Liste nicht geladen | Adresse im Browser testen, Add-on neu starten |
| Sender da, Programmführer leer | Kennungen passen nicht | `tvg-id` mit der EPG-Datei vergleichen |
| Alle Zeiten um eine Stunde verschoben | Zeitzone | Zeitzone in Kodi prüfen, sonst EPG-Verschiebung im Add-on setzen |
| Nur einzelne Sender starten nicht | Adresse geändert oder Ländersperre | Stream in [VLC](@iptv-vlc) testen |
| Alte Sender bleiben stehen | Zwischenspeicher | Einstellungen, PVR & TV, „Daten löschen“ |

Das Kodi-Wiki empfiehlt, andere PVR-Add-ons vor der Installation zu deaktivieren, damit sie sich nicht gegenseitig stören[[kodi-wiki]].

## Welche Add-ons Sie meiden sollten

Im Netz kursieren fertige Kodi-Pakete, sogenannte Builds, mit Bezahlsendern und Kinofilmen. Sie stammen nicht vom Kodi-Projekt, greifen auf unlizenzierte Quellen zu und können beliebigen Code ausführen. Schalten Sie die Option „Unbekannte Quellen“ nur ein, wenn Sie genau wissen, wofür.

## Auf welchem Gerät?

Kodi läuft auf Windows, macOS, Linux und auf [Android TV und Google TV](@android-tv-google-tv). Für Samsung, LG und Fire TV mit Vega OS gibt es keine offizielle Fassung.

## Häufige Fragen

### Kann ich mehrere Playlists einbinden?

Ja. Im Add-on legen Sie dafür eine zweite Konfiguration an[[kodi-github]].

### Laufen Zattoo oder waipu.tv in Kodi?

Dafür gibt es nur inoffizielle Erweiterungen, die nach Änderungen des Anbieters ausfallen können. Verlässlicher sind die Apps der Dienste.
