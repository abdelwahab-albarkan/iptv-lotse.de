---
desc: IPTV-Bandbreite für HD, Full HD und 4K: Wie viel Mbit/s nötig sind, mit Rechner für mehrere Geräte und eigener Messung an drei Livestreams.
lead: Für einen HD-Sender genügen 5 Mbit/s, für Full HD 8 und für 4K rund 25. Mit etwas Reserve reicht ein Anschluss mit 16 Mbit/s für einen Fernseher und einer mit 50 Mbit/s für die meisten Familien.
---
:::tool bandbreite

Der Rechner schlägt 30 Prozent auf. Diese Reserve fängt kurze Einbrüche ab und ist unser Richtwert, keine Vorgabe eines Anbieters.

## Was die Anbieter nennen

| Quelle | Angabe |
|---|---|
| Zattoo, HD | 5 Mbit/s bei 1280 × 720 Bildpunkten[[zattoo-ultimate]] |
| Zattoo, Full HD | 8 Mbit/s bei 1920 × 1080 Bildpunkten[[zattoo-ultimate]] |
| MagentaTV, HD | 10 bis 16 Mbit/s[[magentatv-stick]] |
| MagentaTV, 4K | 25 Mbit/s[[magentatv-stick]] |
| HD+ IP TV-Stick | mindestens 16 Mbit/s[[hdplus-stick]] |
| 1&1 TV | Anschluss mit 50 Mbit/s[[dslweb-1und1]] |

Die Werte wirken widersprüchlich, meinen aber Verschiedenes. Zattoo beziffert den Datenstrom selbst. Telekom, HD+ und 1&1 empfehlen einen Anschluss, auf dem nebenbei noch gesurft wird.

## Drei Haushalte als Beispiel

**Eine Person, ein Fernseher in HD:** 5 Mbit/s für das Bild, 5 für Handy und Laptop, dazu Reserve. Ergebnis: rund 13 Mbit/s. DSL mit 16 Mbit/s reicht.

**Paar, zwei Streams in Full HD, eine Videokonferenz:** 16 plus 5 Mbit/s, mit Reserve gut 27 Mbit/s. Ein Anschluss mit 50 Mbit/s hat Luft.

**Familie, ein 4K-Film, zwei HD-Sender, Spiele-Download:** 25 plus 10 Mbit/s und dazu ein Download, der nimmt, was er bekommt. Hier helfen 100 Mbit/s oder eine Begrenzung des Downloads.

## Messung

Wir wollten wissen, wie viel freie Sender tatsächlich übertragen. Dazu haben wir am 25. Dezember 2026 gegen 2.30 Uhr UTC die Streambeschreibungen dreier Sender abgerufen und die letzten Segmente der höchsten Stufe gemessen[[eigene-messung]].

| Sender | Höchste Stufe | Angekündigte Spitze | Gemessen | Dauer |
|---|---|---|---|---|
| tagesschau24 | 1280 × 720, 50 Bilder/s | 4,2 Mbit/s | 1,0 Mbit/s | 24 s |
| ARD-alpha | 1920 × 1080, 50 Bilder/s | 8,5 Mbit/s | 1,2 Mbit/s | zweimal 12 s |
| hr-fernsehen | 1920 × 1080, 50 Bilder/s | 8,5 Mbit/s | 4,1 Mbit/s | 12 s |

**Was sich daraus ablesen lässt:** Der Verbrauch hängt stark vom Bild ab. Eine stehende Grafik braucht einen Bruchteil dessen, was Bewegung kostet. Planen müssen Sie trotzdem mit der Spitze, denn genau in der schnellen Szene darf der Vorrat nicht ausgehen.

**Was sich nicht ablesen lässt:** ein Durchschnitt über den Tag. Dafür waren die Proben zu kurz, und nachts laufen andere Inhalte als am Abend. Andere Sender ließen sich nicht messen, weil deren Server unsere Anfragen ablehnten.

## Reicht Ihre Leitung?

1. Verbinden Sie einen Computer per Kabel mit dem Router.
2. Beenden Sie Downloads und andere Streams.
3. Öffnen Sie die Breitbandmessung der Bundesnetzagentur[[breitbandmessung]] und messen Sie an einem Abend dreimal.
4. Wiederholen Sie die Messung per WLAN direkt am Fernseher.

Liegt der Kabelwert deutlich über dem WLAN-Wert, bringt ein teurerer Vertrag nichts. Dann verbessern Sie die Strecke zum Fernseher, siehe [LAN, WLAN oder Powerline](@powerline-lan-wlan). Bleibt auch der Kabelwert weit unter dem vereinbarten Tempo, können Sie den Preis mindern oder kündigen, wenn die Messung nach den Regeln der Behörde erfolgt ist[[bnetza-speed]].

## Warum es trotz hoher Bandbreite ruckelt

Der Speedtest zeigt einen Durchschnitt über wenige Sekunden. Für Fernsehen zählt, dass die Daten **gleichmäßig** eintreffen. Kurze Aussetzer im Funk tauchen im Testergebnis nicht auf, im Bild schon. So finden Sie die [Ursache für Bildaussetzer](@iptv-ruckelt).

## Häufige Fragen

### Reichen 16 Mbit/s für zwei Fernseher?

In HD ja, wenn sonst wenig läuft: zweimal 5 Mbit/s plus Reserve ergibt 13. In Full HD wird es mit 21 Mbit/s zu eng.

### Ist der Upload wichtig?

Für das Fernsehen kaum. Ein ausgelasteter Upload, etwa durch eine Datensicherung in die Cloud, kann aber auch den Empfang ausbremsen.

### Wie viel Datenvolumen ist das?

Rechnen Sie Mbit/s mal 0,45, dann haben Sie Gigabyte pro Stunde. Mehr dazu unter [Datenverbrauch](@iptv-datenverbrauch).
