---
desc: M3U-Playlist selbst schreiben: Aufbau, wichtige Kennungen wie tvg-id und group-title, Beispiel zum Kopieren und ein Generator im Browser.
lead: Für eine eigene Playlist brauchen Sie nur einen Texteditor. Pro Sender schreiben Sie zwei Zeilen: eine mit dem Namen, eine mit der Adresse. Speichern Sie die Datei als UTF-8 mit der Endung .m3u.
---
:::tool m3u

## Aufbau an einem Beispiel

```
#EXTM3U
#EXTINF:-1 tvg-id="wohnzimmer.sat" group-title="Heimnetz",Satellit Wohnzimmer
http://192.168.178.50/stream/1
#EXTINF:-1 tvg-id="kamera.tor" group-title="Zuhause",Kamera Einfahrt
http://192.168.178.40/stream.m3u8
```

Die Adressen sind Beispiele aus einem Heimnetz. Ersetzen Sie sie durch Ihre eigenen.

| Bestandteil | Bedeutung |
|---|---|
| `#EXTM3U` | erste Zeile, kennzeichnet die Datei |
| `#EXTINF:-1` | leitet einen Eintrag ein, −1 steht für eine unbegrenzte Dauer, also Live |
| `tvg-id` | Kennung, über die der Player Programmdaten zuordnet |
| `tvg-name` | Ersatz, falls der angezeigte Name vom Namen in den Programmdaten abweicht |
| `tvg-logo` | Adresse eines Senderlogos |
| `group-title` | Name der Gruppe in der Senderliste |
| Text nach dem Komma | angezeigter Sendername |

Diese Kennungen versteht unter anderem das Kodi-Add-on PVR IPTV Simple Client[[kodi-github]]. Andere Player lesen nicht immer alle davon.

## Schritt für Schritt

1. **Adressen sammeln.** Nehmen Sie nur Streams, die Ihnen gehören oder die ein Sender frei anbietet. Quellen nennt [M3U-Playlists mit deutschen Sendern](@m3u-playlist-legal).
2. **Editor öffnen.** Unter Windows genügt der Editor, unter macOS TextEdit im Modus „Reiner Text“. Word eignet sich nicht, es fügt unsichtbare Zeichen ein.
3. **Einträge schreiben,** jeweils zwei Zeilen, ohne Leerzeichen am Ende.
4. **Speichern** als „sender.m3u“. Wählen Sie als Codierung UTF-8 und als Dateityp „Alle Dateien“, sonst heißt die Datei am Ende „sender.m3u.txt“.
5. **Testen.** Öffnen Sie die Datei in [VLC](@iptv-vlc). Startet jeder Eintrag, übernehmen Sie sie in den eigentlichen Player.

## Liste für mehrere Geräte bereitstellen

Damit Fernseher und Tablet dieselbe Liste nutzen, legen Sie die Datei auf ein Netzlaufwerk oder auf einen Webserver im Heimnetz. Tragen Sie im Player die Adresse statt der Datei ein. Ändern Sie später etwas, gilt es überall.

Veröffentlichen Sie eigene Listen nicht im Internet, wenn darin Adressen aus Ihrem Heimnetz oder Zugangsdaten stehen.

## Reihenfolge und Nummern

Die meisten Player übernehmen die Reihenfolge der Datei. Möchten Sie feste Nummern, ergänzen Sie `tvg-chno="1"`. Kodi berücksichtigt diese Angabe[[kodi-github]].

## Typische Fehler

- **Alle Sender heißen gleich:** Das Komma vor dem Namen fehlt.
- **Umlaute erscheinen als Kästchen:** Die Datei ist nicht als UTF-8 gespeichert.
- **Nur der erste Sender läuft:** Zwischen Beschreibung und Adresse steht eine Leerzeile oder die Adresse ist umgebrochen.
- **Programmübersicht bleibt leer:** `tvg-id` stimmt nicht mit der Kennung in der EPG-Datei überein, auch Groß- und Kleinschreibung kann zählen. Woher Sie die richtige Kennung bekommen, steht unter [EPG für IPTV](@iptv-epg).

## Verwechslungsgefahr: M3U8 beim Streaming

Öffnen Sie die Adresse eines Livestreams im Editor, sehen Sie oft ebenfalls eine M3U-Datei. Darin stehen aber keine Sender, sondern Qualitätsstufen und kurze Videostücke. So arbeitet das Verfahren HLS[[rfc8216]]. In Ihre Playlist gehört die oberste Adresse, nicht der Inhalt dieser Datei.

## Häufige Fragen

### Mit welchem Programm geht es bequemer?

Für kleine Listen reicht der Generator oben. Größere lassen sich in einer Tabellenkalkulation vorbereiten und als Text zusammensetzen.

### Kann ich die Liste in Kodi nutzen?

Ja, die Einrichtung zeigt [IPTV in Kodi](@iptv-kodi-einrichten).
