---
desc: IPTV-Datenverbrauch pro Stunde in SD, HD, Full HD und 4K, mit Rechner und Beispielen für Handytarif, mobilen Router und Wohnmobil.
lead: Eine Stunde Fernsehen in HD verbraucht bis zu 2,3 GB, in Full HD bis zu 3,6 GB. Mit reduzierter Qualität kommen Sie unter 1 GB. Zu Hause mit Flatrate spielt das keine Rolle, im Mobilfunk entscheidet es über den Tarif.
---
:::tool daten

## Verbrauch pro Stunde

| Qualität | Datenrate | Pro Stunde | 20 GB reichen für |
|---|---|---|---|
| Niedrig, 360 Zeilen | 1,7 Mbit/s | 0,8 GB | 26 Stunden |
| Mittel, 540 Zeilen | 2,2 Mbit/s | 1,0 GB | 20 Stunden |
| HD, 720 Zeilen | 5 Mbit/s[[zattoo-ultimate]] | 2,3 GB | 9 Stunden |
| Full HD, 1080 Zeilen | 8 Mbit/s[[zattoo-ultimate]] | 3,6 GB | 5,5 Stunden |
| 4K | 25 Mbit/s | 11,3 GB | knapp 2 Stunden |

Die beiden unteren Stufen haben wir der Streambeschreibung von tagesschau24 entnommen[[eigene-messung]]. Es sind Spitzenwerte, der tatsächliche Verbrauch liegt oft darunter.

**Formel zum Nachrechnen:** Mbit/s × 3.600 Sekunden ÷ 8 Bit ÷ 1.000 = GB pro Stunde. Kurz: Datenrate mal 0,45.

## Warum Ihr Zähler andere Werte zeigt

Streaming-Apps halten mehrere Qualitätsstufen bereit und wechseln während der Wiedergabe. Technisch steht jede Stufe mit ihrer Datenrate in einer Liste, aus der sich die App bedient[[rfc8216]]. Bei gutem Empfang nimmt sie die höchste, bei schlechtem eine kleinere. Deshalb verbraucht derselbe Film im Zug weniger als auf dem Balkon.

Dazu kommt der Inhalt: Ein Nachrichtenstudio ändert sich kaum von Bild zu Bild, ein Skirennen ständig.

## Drei Beispiele

**Handytarif mit 20 GB:** Täglich 30 Minuten Nachrichten in mittlerer Qualität ergeben 15 GB im Monat. Das passt, lässt aber wenig für anderes. Laden Sie Sendungen besser zu Hause herunter.

**Mobiler Router im Garten, Wochenende:** Zweimal drei Stunden in HD sind 13,5 GB. An vier Wochenenden kommen 54 GB zusammen.

**Wohnmobil, drei Wochen, jeden Abend zwei Stunden:** in HD 95 GB, in mittlerer Qualität 42 GB. Welche Alternativen es unterwegs gibt, steht unter [Internetfernsehen im Wohnmobil](@wohnmobil).

## So senken Sie den Verbrauch

1. **Qualität in der App begrenzen.** Der größte Hebel. Auf dem Handy sehen Sie den Unterschied kaum.
2. **Autoplay abschalten,** damit nach dem Film nicht die nächste Folge läuft.
3. **App beenden** statt nur den Fernseher auszuschalten. Sticks streamen sonst manchmal weiter.
4. **Themenkanäle des Herstellers deaktivieren.** Samsung TV Plus und LG Channels starten auf manchen Geräten von selbst.
5. **Datenwarnung** am Handy oder Router einrichten.

Welche Apps auf dem Handy welche Sender zeigen, vergleicht [IPTV-Apps für Android](@iptv-app-android).

## Zu Hause: egal oder nicht?

Festnetzanschlüsse haben in der Regel kein Volumenlimit. Bei vier Stunden HD am Tag kommen rund 270 GB im Monat zusammen, das ist für DSL, Kabel und Glasfaser unproblematisch. Aufpassen müssen Sie bei Heimroutern mit Mobilfunk: Prüfen Sie im Vertrag, ab wann gedrosselt wird.

Wichtiger als das Volumen ist zu Hause das Tempo. Wie viel Sie brauchen, berechnet die Seite [Bandbreite für IPTV](@iptv-bandbreite).

## Häufige Fragen

### Verbraucht WLAN mein Datenvolumen?

Nein, solange der Router an einem Festnetzanschluss hängt. Nutzen Sie dagegen das Handy als Hotspot, zählt alles, was der Fernseher lädt. Mehr dazu unter [Fernsehen über WLAN](@fernsehen-ueber-wlan).

### Wie viel verbraucht Radio über das Internet?

Deutlich weniger. Bei 128 kbit/s sind es knapp 0,06 GB pro Stunde, also etwa ein Vierzigstel eines HD-Senders.
