---
desc: Kostenlose M3U-Playlists mit deutschen Sendern: welche Listen unbedenklich sind, woran Sie illegale erkennen und wie Sie eine Liste prüfen.
lead: Eine M3U-Playlist ist nur eine Textdatei mit Adressen. Unbedenklich ist sie, wenn alle Adressen zu Streams führen, die der Sender selbst frei anbietet. Listen mit Sky, DAZN oder RTL in HD gehören nicht dazu.
---
## Kurzer Test: Ist die Liste in Ordnung?

| Merkmal | Unbedenklich | Finger weg |
|---|---|---|
| Sender | ARD, ZDF, Dritte, ARTE, regionale Kanäle | Pay-TV, Kinofilme, private Sender in HD |
| Adressen | führen zu Servern der Sender | IP-Nummern oder unbekannte Domains mit Zugangsdaten |
| Herkunft | öffentliches Projekt mit sichtbarer Pflege | Forum, Messenger, „neue Liste täglich“ |
| Preis | kostenlos | Spende, Kryptowährung, Testzugang |

Sobald eine einzige Zeile verschlüsselte Bezahlsender verspricht, ist die ganze Liste nicht vertrauenswürdig.

## Listen, die freie Streams sammeln

**Kodinerds IPTV** ist ein deutschsprachiges Projekt auf GitHub. Es sammelt nach eigener Beschreibung frei empfangbare Streams von Fernseh- und Radiosendern und bietet verschiedene Fassungen, darunter „kodi“ für Kodi und „clean“ für VLC[[kodinerds]].

**iptv-org** führt eine internationale Sammlung mit einer eigenen Datei für Deutschland[[iptv-org]]. Sie ist umfangreicher und uneinheitlicher. Prüfen Sie Einträge, die Ihnen unbekannt vorkommen.

Beide Projekte speichern keine Videos, sondern nur Adressen. Eine Garantie, dass jeder Eintrag vom Sender freigegeben ist, geben sie nicht, und wir können sie ebenfalls nicht geben. Der sicherste Weg bleibt die Mediathek des Senders, zum Beispiel die [Livestreams der ARD](https://www.ardmediathek.de/live)[[ard-live]].

## Was sagt das Recht?

Beim Streamen entstehen kurzzeitige Kopien im Gerät. Das Urheberrechtsgesetz erlaubt sie, wenn die Nutzung rechtmäßig ist[[urhg44a]]. Stellt ein Sender seinen Stream frei ins Netz, dürfen Sie ihn ansehen, auch in einem anderen Programm. Bei Listen mit offensichtlich nicht lizenzierten Inhalten greift diese Erlaubnis nicht. Ausführlicher erklärt das [Ist IPTV legal?](@ist-iptv-legal)

## So prüfen Sie eine Liste selbst

1. Speichern Sie die Datei und öffnen Sie sie mit einem Texteditor, nicht mit dem Player.
2. Suchen Sie nach `#EXTINF`. Dahinter steht der Sendername, in der nächsten Zeile die Adresse.
3. Schauen Sie auf die Domain. `ard-mcdn.de`, `br.de` oder `ndr.de` lassen sich Sendern zuordnen. Bei großen Verteildiensten wie `akamaized.net` zeigt der Rest der Adresse, um wen es geht.
4. Enthält die Adresse Felder wie `username=` und `password=`, stammt sie aus einem fremden Zugang. Löschen Sie die Liste.

## Warum Sender aus der Liste nicht starten

- **Adresse geändert:** Sender ziehen ihre Streams um. Laden Sie die Liste neu.
- **Ländersperre:** Viele Streams laufen nur in Deutschland. Ein aktives VPN löst denselben Fehler aus.
- **Zugriff gesperrt:** Manche Server lehnen fremde Programme ab. Bei unserer Messung am 25. Dezember 2026 antworteten mehrere Streams von ZDF, ARTE und anderen auf automatische Abrufe mit dem Fehler 403[[eigene-messung]]. In der offiziellen App laufen sie.

## Liste einbinden

Kopieren Sie die Adresse der Liste in Ihren Player, statt die Datei herunterzuladen. So bekommen Sie Änderungen automatisch. Den genauen Weg zeigen die Anleitungen für [VLC](@iptv-vlc) und [Kodi](@iptv-kodi-einrichten). Programmdaten kommen über eine zusätzliche [EPG-Adresse](@iptv-epg) hinzu.

Möchten Sie nur zehn bestimmte Sender, ist eine [eigene Playlist](@m3u-playlist-erstellen) übersichtlicher.

## Häufige Fragen

### Gibt es RTL oder ProSieben als freie M3U?

Nein. Die großen Privatsender stellen ihre Streams nicht frei zur Verfügung. ProSieben und SAT.1 sehen Sie kostenlos bei [Joyn](@joyn), RTL nur mit einem Paket.

### Was ist der Unterschied zwischen M3U und M3U8?

M3U8 ist dieselbe Textdatei mit festgelegter Zeichenkodierung UTF-8, damit Umlaute stimmen. Zusätzlich verwendet das Streamingverfahren HLS dieses Format für seine Stücklisten.
