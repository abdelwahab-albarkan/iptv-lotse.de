---
desc: IPTV funktioniert nicht oder Senderliste leer? In sechs Minuten zur Ursache: Anbieter, Internet, App, Konto oder abgeschalteter Dienst.
lead: Prüfen Sie zuerst, ob andere Internetdienste am selben Gerät laufen. Funktioniert die ARD Mediathek, liegt es am TV-Dienst oder Ihrem Konto. Funktioniert auch sie nicht, liegt es an Gerät, WLAN oder Anschluss.
---
## Schnelltest: Wo liegt der Fehler?

1. **ARD Mediathek am selben Gerät öffnen** und einen Livestream starten.
2. **TV-Dienst am Handy im WLAN** starten.
3. **TV-Dienst am Handy mit mobilen Daten** starten, WLAN dafür kurz ausschalten.

| Mediathek am TV | Dienst im WLAN | Dienst mobil | Ursache |
|---|---|---|---|
| läuft | läuft nicht | läuft nicht | Dienst gestört oder Konto gesperrt |
| läuft | läuft | läuft | App auf dem Fernseher |
| läuft nicht | läuft | läuft | Fernseher oder seine Verbindung |
| läuft nicht | läuft nicht | läuft | Router oder Internetanschluss |

## Der Dienst ist gestört

Schauen Sie, ob andere dasselbe melden. Wie Sie das zuverlässig herausfinden, beschreibt [IPTV-Störung heute](@iptv-stoerung-heute). Ist es eine Störung, hilft Warten mehr als jedes Zurücksetzen.

## Das Konto ist das Problem

- Abo abgelaufen, Zahlung fehlgeschlagen oder Probemonat zu Ende
- zu viele Geräte gleichzeitig angemeldet
- Kontingent verbraucht, zum Beispiel bei Zattoo Free nach 30 Stunden am Fernseher

Melden Sie sich im Browser an und öffnen Sie die Kontoübersicht. Dort steht meist mehr als in der TV-App.

## Die App spinnt

1. App vollständig beenden, nicht nur zur Startseite wechseln.
2. Gerät eine Minute vom Strom trennen.
3. Nach Updates für App und Gerät suchen.
4. App löschen und neu installieren.

Für einzelne Dienste gibt es eigene Seiten: [waipu.tv](@waipu-tv-funktioniert-nicht), [Zattoo](@zattoo-funktioniert-nicht), [Joyn](@joyn-funktioniert-nicht).

## Leere Senderliste im IPTV-Player

Dieser Fall betrifft nur Player mit eigener Playlist.

- **Adresse der Liste im Browser öffnen.** Kommt Text mit `#EXTM3U`, ist die Liste in Ordnung.
- **Fehler 404:** Die Liste wurde verschoben.
- **Fehler 403:** Der Zugriff ist gesperrt, oft wegen einer Ländersperre oder eines VPN.
- **Einzelne Sender fehlen:** Der Player bekommt für jeden Sender eine Stückliste vom Server[[rfc8216]]. Ist sie nicht erreichbar, bleibt nur dieser Sender schwarz.

Im VLC Media Player sehen Sie die genaue Meldung, die Anleitung steht unter [IPTV mit VLC](@iptv-vlc).

## Billiger Anbieter plötzlich weg?

Haben Sie ein sehr günstiges Paket mit Bezahlsendern gekauft und seit heute geht gar nichts mehr, wurde der Dienst wahrscheinlich abgeschaltet oder gesperrt. In Deutschland setzen Internetanbieter nach gerichtlichen Entscheidungen Sperren für Seiten um, die systematisch Urheberrechte verletzen. Koordiniert wird das über die Clearingstelle CUII[[cuii]]. Kaufen Sie keinen Ersatzzugang beim selben Verkäufer. Was Sie jetzt tun sollten, steht unter [Illegales IPTV: Risiken und erste Schritte](@illegales-iptv-risiken).

## Internet ganz ausgefallen

Leuchtet am Router die Anzeige für das Internet rot oder gar nicht, starten Sie ihn einmal neu. Hilft das nicht, melden Sie die Störung beim Netzbetreiber. Die Bundesnetzagentur erklärt, dass Anbieter Störungen unverzüglich beheben müssen und ab dem dritten Tag eines vollständigen Ausfalls eine Entschädigung fällig werden kann[[bnetza-stoerung]].

## Häufige Fragen

### Es läuft, stockt aber ständig. Bin ich hier richtig?

Nein, dafür gibt es die Seite [IPTV ruckelt](@iptv-ruckelt).

### Nur im WLAN geht es nicht. Was tun?

Dann hilft [IPTV funktioniert im WLAN nicht](@iptv-funktioniert-nicht-wlan) weiter.
