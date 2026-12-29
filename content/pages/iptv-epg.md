---
desc: EPG-Adressen für deutsche Sender und so binden Sie sie ein: XMLTV, Rytec für Enigma2, Zuordnung per tvg-id und Hilfe bei leerer Programmübersicht.
lead: Ein EPG ist die elektronische Programmzeitschrift im Player. Sie tragen dafür eine zweite Adresse neben der Playlist ein. Damit Sendungen erscheinen, müssen die Kennungen in beiden Dateien übereinstimmen.
---
## Kostenlose Quellen für Deutschland

Alle vier Seiten waren am 25. Dezember 2026 erreichbar.

| Quelle | Format | Was Sie wissen sollten |
|---|---|---|
| FreeEPG[[free-epg]] | XMLTV, Rytec für Enigma2 | deutsche Oberfläche, passende tvg-id-Listen |
| Open-EPG[[open-epg]] | XMLTV, gepackt | Vorschau bis zu zwei Tage, höchstens 20 Abrufe pro Datei und Tag |
| epgshare01[[epgshare]] | XMLTV, gepackt | sehr schlichte Seite, dafür Textdateien mit allen Kennungen |
| iptv-epg.org[[iptv-epg-org]] | XMLTV | Übersicht mit Zahl der Sender und letzter Aktualisierung |

Es sind private Projekte ohne Garantie. Notieren Sie sich eine zweite Quelle für den Fall, dass eine ausfällt. TV-Dienste wie Zattoo oder waipu.tv haben den Programmführer eingebaut, dort brauchen Sie nichts davon.

## So kommt das EPG in den Player

1. Öffnen Sie die Seite der Quelle und kopieren Sie die Adresse für Deutschland. Sie endet auf `.xml` oder `.xml.gz`.
2. Suchen Sie in den Einstellungen des Players den Punkt „EPG“, „XMLTV“ oder „Programmführer“.
3. Adresse einfügen und einen Abruf pro Tag einstellen. Häufiger ist unnötig und belastet die Anbieter.
4. Daten laden lassen. Bei großen Dateien dauert das auf einem Stick mehrere Minuten.
5. Zeitzone prüfen: Weichen alle Sendungen um dieselbe Zahl von Stunden ab, gibt es meist eine Einstellung für die Zeitverschiebung.

In Kodi heißt das Feld „XMLTV-URL“ im Add-on PVR IPTV Simple Client, siehe [IPTV in Kodi](@iptv-kodi-einrichten). Bei [TiviMate](@tivimate) fragt die Einrichtung nach der Playlist automatisch danach.

## Warum Sender leer bleiben

In der Playlist hat jeder Sender eine `tvg-id`, in der EPG-Datei eine Kanal-ID. Nur wenn beide gleich sind, ordnet der Player die Sendungen zu. Fehlt die Kennung, versuchen es manche Programme über den Namen.

**Beispiel:** In Ihrer Liste steht `tvg-id="DasErste.de"`, in der EPG-Datei heißt der Kanal `ARD.de`. Ergebnis: leere Zeile. Zwei Lösungen:

- In der Playlist die Kennung ändern. Wie das geht, zeigt [M3U-Playlist erstellen](@m3u-playlist-erstellen).
- Im Player den Sender lange drücken und die EPG-Quelle von Hand zuweisen, falls angeboten.

## Kennungen nachschlagen

Bei epgshare01 liegt neben jeder Datendatei eine kleine Textdatei mit allen Kennungen. Sie können sie im Browser öffnen und nach dem Sendernamen suchen. Bei FreeEPG gibt es eine M3U mit passenden Kennungen für das jeweilige Land.

## EPG für Enigma2 und eigene Server

Receiver mit Enigma2 nutzen das Rytec-Format zusammen mit einem Import-Plug-in. Medienserver wie Jellyfin verlangen XMLTV und verbinden die Daten danach in der Verwaltung mit den Kanälen[[jellyfin]]. Ob sich so ein Aufbau lohnt, beantwortet die Seite zum [IPTV-Receiver](@iptv-receiver).

## Häufige Fragen

### Muss ich für ein EPG bezahlen?

Nein, für deutsche Sender reichen die freien Quellen. Bezahlte Dienste bieten oft längere Vorschau und Bilder.

### Warum fehlen Beschreibungen?

Die Datei enthält je nach Quelle nur Titel und Zeit. Probieren Sie eine andere oder nutzen Sie die Programmseite des Senders.

### Kann ich die EPG-Datei verkleinern?

Bei Open-EPG lässt sich ein persönlicher Programmführer zusammenstellen, der nur ausgewählte Sender enthält[[open-epg]]. Das beschleunigt schwache Geräte spürbar.
