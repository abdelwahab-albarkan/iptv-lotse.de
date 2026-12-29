---
desc: IPTV ruckelt oder lädt ständig nach? Mit drei Fragen prüfen Sie WLAN, Leitung, Gerät oder Anbieter und beheben die Ursache gezielt.
lead: Häufig liegt es am WLAN zwischen Router und Fernseher, manchmal am Internetanschluss oder am Anbieter. Mit einem Kabeltest wissen Sie in fünf Minuten, wo Sie suchen müssen.
---
:::tool diagnose

## Welches Ruckeln ist es?

| Was Sie sehen | Was dahintersteckt | Erster Schritt |
|---|---|---|
| Bild bleibt stehen, Ladekreis erscheint | Vorrat an Bilddaten ist aufgebraucht | Kabeltest, siehe unten |
| Bild wird unscharf und wieder scharf | App schaltet wegen schwankender Leitung herunter | WLAN verbessern |
| Klötzchen, Ton knackt | Datenpakete gehen verloren, typisch bei Multicast-Fernsehen | [Switch und Router prüfen](@igmp-snooping-switch) |
| Bild läuft durch, Schwenks wirken unruhig | Falsche Bildrate, kein Netzproblem | [Auf 50 Hz umstellen](@bild-ruckelt-50-hz) |
| Nur ein Sender stockt | Fehler an der Quelle | Abwarten, Mediathek nutzen |

## Warum der Vorrat entscheidend ist

Livestreams kommen in kurzen Dateien an, von denen jede einige Sekunden Bild enthält[[rfc8216]]. Die App lädt mehrere davon im Voraus. Solange dieser Vorrat reicht, bemerken Sie einen Einbruch der Leitung nicht. Erst wenn neue Dateien dauerhaft langsamer eintreffen, als sie abgespielt werden, bleibt das Bild stehen.

:::grafik puffer | Kurze Einbrüche schluckt der Vorrat. Kritisch wird es, wenn die Leitung über viele Sekunden zu langsam ist.

Deshalb sagt ein einzelner Speedtest wenig. Eine Leitung mit im Schnitt 40 Mbit/s kann schlechter sein als eine mit konstanten 12 Mbit/s, wenn sie alle paar Minuten für zehn Sekunden wegbricht.

## In fünf Schritten zur Ursache

1. **Zweiten Dienst öffnen.** Starten Sie auf demselben Gerät den Livestream der ARD Mediathek. Stockt nur Ihre TV-App, liegt es am Dienst oder an der App. Starten Sie die App neu und prüfen Sie, ob ein Update bereitsteht.
2. **Kabel anschließen.** Verbinden Sie Fernseher oder Stick mit einem Netzwerkkabel direkt mit dem Router. Bei Sticks brauchen Sie dafür einen passenden LAN-Adapter. Läuft es nun sauber, ist das WLAN die Ursache.
3. **Am Gerät messen.** Rufen Sie im Browser des Fernsehers oder auf einem Handy direkt neben dem Fernseher einen Speedtest auf. Zattoo empfiehlt je Stream 5 bis 8 Mbit/s, bezogen auf einen Anschluss mit 50 Mbit/s[[zattoo-ultimate]].
4. **Andere Geräte pausieren.** Cloud-Sicherungen, Spiele-Updates und Videokonferenzen laufen oft unbemerkt. Verschwindet das Stocken, wenn alles andere aus ist, hilft Priorisieren im Router.
5. **Tageszeit vergleichen.** Messen Sie vormittags und zwischen 20 und 22 Uhr mit Kabel am Router. Fällt der Wert abends stark ab, liegt das Problem beim Internetanbieter.

## Lösungen nach Ursache

### WLAN zu schwach

Stellen Sie den Router frei auf, nicht hinter den Fernseher oder in einen Schrank. Verbinden Sie den Fernseher mit dem 5-GHz-Netz, wenn er im selben oder im Nachbarraum steht. Durch mehrere Wände reicht 2,4 GHz oft weiter, ist aber störanfälliger. Bleibt es wacklig, vergleicht die Seite [LAN, WLAN oder Powerline](@powerline-lan-wlan) die Alternativen. Eine ausführliche Fehlersuche finden Sie unter [IPTV funktioniert im WLAN nicht](@iptv-funktioniert-nicht-wlan).

### Leitung ausgelastet

Rechnen Sie nach, ob Ihr Anschluss für alle gleichzeitigen Streams reicht. Der [Bandbreitenrechner](@iptv-bandbreite) berücksichtigt auch andere Nutzung. In der FRITZ!Box können Sie den Fernseher bevorzugen; wie das geht, steht bei den [FRITZ!Box-Einstellungen](@iptv-fritzbox-einstellungen).

### Gerät überlastet

Ältere Smart-TVs verarbeiten neue Apps nur zäh. Schalten Sie den Fernseher für eine Minute stromlos, statt ihn nur in den Standby zu schicken. Hilft das nur kurz, ersetzt ein Stick mit eigenem Prozessor die eingebaute Technik.

### Anschluss langsamer als bezahlt

Die Bundesnetzagentur stellt mit der Breitbandmessung ein eigenes Messprogramm bereit[[breitbandmessung]]. Weicht Ihr Anschluss dauerhaft von den Vertragswerten ab, können Sie das Entgelt mindern oder außerordentlich kündigen. Nötig ist ein Messprotokoll nach den Vorgaben der Behörde[[bnetza-speed]].

## Was selten hilft

- **Ein VPN.** Es verlängert den Weg der Daten und wird von mehreren TV-Diensten blockiert.
- **Der Werksreset als erster Versuch.** Er löscht Anmeldungen und Einstellungen, ändert aber nichts an einem schwachen Funksignal.
- **Ein teurerer Tarif ohne Messung.** Wenn im Wohnzimmer nur 10 Mbit/s ankommen, ändert ein schnellerer Anschluss daran wenig.

## Häufige Fragen

### Warum ruckelt es nur bei Livesendungen und nicht in der Mediathek?

In der Mediathek kann die App weit vorausladen, weil die ganze Sendung schon vorliegt. Live gibt es nur die letzten Sekunden. Derselbe Einbruch der Leitung fällt dort viel schneller auf.

### Warum ruckelt es vor allem beim Fußball?

Viel Bewegung braucht mehr Daten als ein Nachrichtenstudio. In unserer kurzen Messung lag ein Regionalprogramm mit bewegten Bildern bei rund 4 Mbit/s, ein Nachrichtenkanal zur selben Zeit bei rund 1 Mbit/s[[eigene-messung]]. Dazu kommt, dass bei wichtigen Spielen viele Haushalte gleichzeitig streamen.
