---
desc: IPTV mit dem VLC Player öffnen: Netzwerkstream und M3U-Playlist abspielen, Puffer erhöhen und Fehlermeldungen lesen, für Windows, macOS und Handy.
lead: VLC spielt einzelne Streams und M3U-Listen ohne Zusatzprogramme ab. Vor allem taugt es als Prüfwerkzeug: Läuft ein Sender in VLC, liegt das Problem an Ihrem IPTV-Player und nicht am Stream.
---
## Einen Stream öffnen

1. „Medien“, „Netzwerkstream öffnen“ wählen oder Strg + N drücken. Unter macOS: „Ablage“, „Netzwerk öffnen“.
2. Adresse einfügen. VLC versteht unter anderem http, https, rtsp und rtp[[vlc-wiki]].
3. „Wiedergabe“ anklicken und einige Sekunden warten.

## Eine Playlist öffnen

Ziehen Sie die M3U-Datei in das Fenster oder fügen Sie ihre Internetadresse wie einen Stream ein. Mit Strg + L erscheint die Wiedergabeliste. Über das Suchfeld rechts oben filtern Sie nach Sendernamen.

Eine Gruppenansicht oder einen Programmführer bietet VLC nicht. Für tägliches Fernsehen sind andere [Player für Windows](@iptv-player-windows) bequemer.

## Puffer vergrößern

Stockt das Bild, erhöhen Sie den Vorrat:

1. „Werkzeuge“, „Einstellungen“ öffnen.
2. Unten links „Alle“ anzeigen lassen.
3. „Input / Codecs“ wählen und nach „Netzwerk-Caching“ suchen.
4. Den Wert von 1.000 auf 3.000 Millisekunden setzen und VLC neu starten.

Das Umschalten dauert dadurch zwei Sekunden länger. Für einen einzelnen Versuch genügt das Feld „Zwischenspeicherung“ unter „Mehr Optionen anzeigen“ im Fenster für Netzwerkstreams.

## VLC als Prüfwerkzeug

**Welche Qualität kommt an?** „Werkzeuge“, „Codec-Informationen“ zeigt Auflösung und Bildrate. Unter „Statistiken“ sehen Sie die Datenrate und ob Bilder verloren gehen.

**Warum startet der Stream nicht?** „Werkzeuge“, „Meldungen“ öffnen, Ausführlichkeit auf 2 stellen, Stream neu starten. Achten Sie auf diese Hinweise:

| Meldung enthält | Bedeutung |
|---|---|
| 403 Forbidden | Server verweigert den Zugriff, oft Ländersperre oder Schutz vor fremden Programmen |
| 404 Not Found | Adresse gibt es nicht mehr |
| Connection failed oder Timeout | Server nicht erreichbar oder von Firewall blockiert |
| no suitable decoder | Format wird nicht unterstützt oder ist verschlüsselt |

Mit dem Ergebnis kommen Sie auf der Seite [IPTV funktioniert nicht](@iptv-funktioniert-nicht) schneller zur Lösung.

:::hinweis Adressen aus der Playlist
Öffnet VLC bei einer Adresse mehrere Einträge, haben Sie eine Senderliste vor sich. Beginnt sofort ein Bild, war es ein einzelner Stream. Beide Dateien können auf `.m3u8` enden, weil das Streamingverfahren HLS dasselbe Format nutzt[[rfc8216]].
:::

## VLC auf iPhone, Android und Apple TV

Die App ist kostenlos und enthält keine Zusatzkäufe[[vlc-appstore]]. Unter „Netzwerk“ oder „Mehr“ finden Sie das Feld für Streams. Zuletzt geöffnete Adressen bleiben gespeichert. Bequemere Programme für den Fernseher nennt die Seite zu [Apps für Apple TV](@iptv-app-apple-tv).

## Einen eigenen Stream senden

VLC kann eine Datei oder einen Empfänger auch im Heimnetz bereitstellen, das Programm spricht dann von „Streamen“[[vlc-docs]]. Andere Geräte öffnen die Adresse Ihres Computers wie einen Sender. So testen Sie zum Beispiel, ob WLAN und Fernseher mit einer bestimmten Datenrate zurechtkommen.

## Häufige Fragen

### Kann VLC aufnehmen?

Ja, frei zugängliche Streams. Die Anleitung steht unter [Streams am PC aufnehmen](@iptv-aufnehmen-pc).

### Wie speichere ich eine bereinigte Senderliste?

Unerwünschte Einträge in der Wiedergabeliste löschen, dann „Medien“, „Wiedergabeliste speichern“ und als Typ M3U8 wählen. Zusätzliche Kennungen für das EPG gehen dabei verloren. Möchten Sie sie behalten, [bearbeiten Sie die Datei im Editor](@m3u-playlist-erstellen).
