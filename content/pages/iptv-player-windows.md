---
desc: Kostenlose IPTV-Player für Windows: VLC, IPTVnator und Kodi im Vergleich, sichere Bezugsquellen und Einrichtung einer Playlist in fünf Minuten.
lead: Für Windows genügen drei kostenlose Programme: VLC zum schnellen Testen, IPTVnator für Senderlisten mit Programmführer und Kodi, wenn der PC am Fernseher hängt. Für Zattoo, Joyn und Mediatheken reicht der Browser.
---
## Player oder Browser?

Prüfen Sie zuerst, ob Sie überhaupt ein Programm brauchen. Zattoo, Joyn, waipu.tv, MagentaTV und alle Mediatheken laufen in Chrome, Edge oder Firefox. Zattoo gibt es zusätzlich als App für Windows 11.

Ein Player lohnt sich für eigene Playlists, für das Signal einer FRITZ!Box Cable oder eines SAT>IP-Servers und zum Prüfen einzelner Streams.

## Die drei Programme im Vergleich

| | VLC | IPTVnator | Kodi |
|---|---|---|---|
| Stärke | spielt fast jeden Stream | Senderliste mit EPG und Favoriten | Oberfläche für den Fernseher |
| Playlist per Adresse | ja | ja | ja, mit Add-on |
| Programmführer | nein | ja[[iptvnator]] | ja |
| Einarbeitung | fünf Minuten | zehn Minuten | eine Stunde |
| Preis | kostenlos | kostenlos | kostenlos |

## Playlist in IPTVnator öffnen

1. Programm von der Projektseite auf GitHub laden[[iptvnator]]. Dort liegen die Installationsdateien unter „Releases“.
2. Beim ersten Start kann Windows vor einem unbekannten Herausgeber warnen, das kommt bei freien Projekten vor. Prüfen Sie, dass die Datei wirklich von der Projektseite stammt.
3. „Playlist hinzufügen“ wählen und entweder eine Datei öffnen oder eine Adresse einfügen.
4. In den Einstellungen eine EPG-Adresse eintragen, falls Sie Programmdaten möchten.
5. Häufig genutzte Sender als Favoriten markieren.

## Sichere Bezugsquellen

- **VLC:** videolan.org oder Microsoft Store
- **Kodi:** kodi.tv oder Microsoft Store
- **IPTVnator:** Projektseite auf GitHub

Meiden Sie Download-Portale, die eigene Installationsprogramme voranstellen. Sie bringen gern Werbung oder Browser-Erweiterungen mit.

## Typische Probleme unter Windows

**Schwarzes Bild, Ton läuft:** Schalten Sie in VLC unter Werkzeuge, Einstellungen, Input/Codecs die Hardwarebeschleunigung testweise ab.

**Bild ruckelt bei Schwenks:** Der Monitor läuft meist mit 60 Hz, Fernsehen mit 50. Stellen Sie in den Anzeigeeinstellungen 50 oder 100 Hz ein, wenn der Bildschirm das kann. Mehr dazu unter [Bildrate prüfen](@bild-ruckelt-50-hz).

**Stream startet nicht:** Öffnen Sie dieselbe Adresse in VLC. Unter Werkzeuge, Meldungen steht der Grund. Eine Anleitung zum Lesen dieser Meldungen finden Sie bei [VLC](@iptv-vlc).

## PC am Fernseher

Per HDMI-Kabel wird der Laptop zur vollwertigen Fernsehquelle. Kodi lässt sich mit einer günstigen Funktastatur oder einer App auf dem Handy steuern. Die Einrichtung beschreibt [IPTV in Kodi](@iptv-kodi-einrichten). Mitschneiden ist ein eigenes Thema: [Freie Streams am PC aufnehmen](@iptv-aufnehmen-pc).

## Häufige Fragen

### Gibt es einen IPTV-Player von Microsoft?

Nein. Die mitgelieferte Medienwiedergabe öffnet einzelne Dateien, verwaltet aber keine Senderlisten.

### Brauche ich einen Codec aus dem Internet?

Nein. VLC, Kodi und IPTVnator bringen alles Nötige mit. Meldungen auf Websites, die einen Codec anbieten, sind ein Warnzeichen.
