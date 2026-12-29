---
desc: Kabelfernsehen über FRITZ!Box Cable ins WLAN bringen: geeignete Modelle, Suchlauf, M3U-Liste für VLC, FRITZ!App TV und Grenzen.
lead: Eine FRITZ!Box Cable mit eingebauten TV-Tunern streamt unverschlüsselte Kabelsender auf Tablet, Laptop und Fernseher. Die passende M3U-Liste erzeugt sie selbst. Voraussetzung ist, dass an Ihrer Kabeldose noch Fernsehen ankommt.
---
## Welche Modelle können das?

HIFI.DE nennt die Modelle 6490, 6590, 6591 und die 6600er-Reihe mit Vierfachtuner[[hifi-fritzbox]]. Für die FRITZ!Box 6690 Cable gibt der Hersteller bis zu vier gleichzeitige Kabelsender auf verschiedenen Geräten an[[fritz-6690]]. Router für DSL oder Glasfaser haben keinen TV-Tuner.

**Router vom Netzbetreiber:** Bei Leihgeräten kann der Menüpunkt fehlen, weil der Anbieter ihn abgeschaltet hat. Schauen Sie nach, ob links im Menü „DVB-C“ steht.

## Voraussetzung: ein Kabel-TV-Vertrag

Internet über Kabel und Fernsehen über Kabel sind getrennte Leistungen. Seit dem Ende der Umlage über die Nebenkosten brauchen Sie fürs Fernsehen in der Regel einen eigenen Vertrag, bei Vodafone heißt er TV Connect[[vodafone-tv]]. Ohne ihn sind die TV-Frequenzen häufig gesperrt, und der Suchlauf findet nichts.

## Einrichten

1. Oberfläche der FRITZ!Box öffnen (fritz.box) und anmelden.
2. Im Menü „DVB-C“ Live-TV aktivieren. Die Box startet dabei neu.
3. „Sendersuchlauf“ starten. Er dauert laut HIFI.DE 5 bis 20 Minuten und ist nur einmal nötig[[hifi-fritzbox]].
4. Unter „Senderliste“ prüfen, ob die Sender vollständig sind.

## Auf den Geräten ansehen

### Handy und Tablet

Installieren Sie FRITZ!App TV. Sie findet die Box im Heimnetz automatisch und zeigt die unverschlüsselten Programme Ihres Kabelanbieters[[fritz-satip]].

### Computer mit VLC

1. In der Senderliste den Bereich „Senderliste für VLC media Player“ suchen.
2. „Senderliste erzeugen“ anklicken, jeweils getrennt für SD, HD und Radio.
3. Die gespeicherte M3U-Datei in das Fenster von [VLC](@iptv-vlc) ziehen.

### Fernseher

Auf einem Gerät mit Android TV können Sie die Liste in Kodi oder einem anderen Player verwenden. HIFI.DE berichtet allerdings von Schwierigkeiten mit Kodi[[hifi-fritzbox]]. Testen Sie die Liste zuerst in VLC. Läuft sie dort, liegt es am Player.

## Diese Grenzen gelten

- **Nur unverschlüsselte Sender.** Private Sender in HD sind im Kabel meist verschlüsselt und fehlen. In einfacher Auflösung laufen sie.
- **Nur im eigenen Netz.** Unterwegs funktioniert es nicht.
- **Vier Sender gleichzeitig,** weil jeder Stream einen Tuner belegt.
- **Keine Aufnahme durch die Box.** Mitschneiden geht am PC mit VLC.

## WLAN entlasten

Kabelsender werden unverändert übertragen und brauchen mehr Daten als eine Streaming-App. Stockt das Bild am Tablet, hilft das 5-GHz-Netz oder ein Repeater auf halber Strecke. Welche Einstellungen der Box Live-TV bevorzugen, steht unter [FRITZ!Box für IPTV einstellen](@iptv-fritzbox-einstellungen).

## Alternativen

Kommt das Fernsehen bei Ihnen über die Schüssel, brauchen Sie statt der FRITZ!Box einen [SAT>IP-Server](@sat-ip-server). Haben Sie gar keinen TV-Vertrag mehr und überlegen, einen abzuschließen, vergleichen Sie vorher [IPTV und Kabel](@iptv-oder-kabel). Oft ist eine TV-App günstiger.

## Häufige Fragen

### Der Suchlauf findet nur Radiosender. Warum?

Vermutlich ist an der Dose ein Filter eingebaut oder der TV-Vertrag fehlt. Fragen Sie beim Netzbetreiber nach dem Stand Ihres Anschlusses.

### Kann ich die M3U-Liste weitergeben?

Sie nützt niemandem außerhalb Ihres Heimnetzes, da die Adressen auf Ihre FRITZ!Box zeigen.
