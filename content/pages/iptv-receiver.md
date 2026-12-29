---
desc: Was ein IPTV-Receiver kann, wann er sich gegenüber Stick und App lohnt und welche Rolle Enigma2, SAT>IP und eigene Server spielen.
lead: Für Zattoo, waipu.tv oder MagentaTV brauchen Sie keinen Receiver. Er lohnt sich, wenn Sie Satellit, Kabel oder Antenne mit Streams aus dem Heimnetz in einer Senderliste vereinen und auf eigene Festplatte aufnehmen möchten.
---
## Receiver, Box, Stick: der Unterschied

| | Stick oder Box | Receiver mit Netzwerkfunktion |
|---|---|---|
| Empfang | nur Internet | Satellit, Kabel oder Antenne, dazu Streams |
| Aufnahme | in der Cloud des Anbieters | auf eigene Festplatte |
| TV-Dienste als App | ja | selten |
| Einrichtung | wenige Minuten | mehrere Stunden |
| Geeignet für | die meisten Haushalte | Bastler und Nutzer mit Schüssel |

Der Begriff wird im Handel unscharf verwendet. Auch die Boxen der Telekom und von Vodafone heißen dort „Receiver“. Diese brauchen Sie nur zum jeweiligen Vertrag, und selbst dort oft nicht: MagentaTV läuft auch als App[[netzwelt-iptv]].

## Wann sich ein Receiver lohnt

- Eine **Satellitenschüssel** ist vorhanden, und Sie möchten freie Sender dauerhaft auf Festplatte behalten.
- Sie wollen das Signal auf **mehrere Räume** verteilen, zum Beispiel per [SAT>IP](@sat-ip-server).
- Sie möchten eine **eigene Senderliste**, in der Antenne und Webstreams gemischt stehen.

## Enigma2: das System vieler Linux-Receiver

Geräte wie Dreambox oder Vu+ arbeiten mit Enigma2. Es ist weit anpassbar, verlangt aber Einarbeitung: Senderlisten heißen Bouquets, Erweiterungen kommen als Plug-ins. Programmdaten lassen sich im sogenannten Rytec-Format einbinden, das zum Beispiel FreeEPG bereitstellt[[free-epg]]. Wie Programmdaten allgemein funktionieren, steht unter [EPG für IPTV](@iptv-epg).

:::achtung Finger weg von „fertigen Bouquets“
Im Netz werden Listen und Zugänge angeboten, die verschlüsselte Sender freischalten sollen. Das ist nicht erlaubt. Für Bezahlsender brauchen Sie das Abo und die Technik des Anbieters.
:::

## Die moderne Alternative: ein kleiner Server

Statt eines Receivers übernimmt ein stromsparender Rechner oder ein NAS die Arbeit. Das freie Programm Jellyfin nimmt M3U-Listen oder Netzwerktuner entgegen, verbindet sie mit Programmdaten im XMLTV-Format und zeichnet auf[[jellyfin]]. Die Oberfläche läuft dann als App auf Fernseher, Handy und Tablet.

**Für wen?** Wenn Sie bereits ein NAS betreiben, ist das der flexibelste Weg. Wenn nicht, überwiegt der Aufwand den Nutzen.

## Rechnung: lohnt sich das finanziell?

Ein Receiver spart nur dann Geld, wenn er ein Abo ersetzt. Beispiel: Sie zahlen waipu.tv Perfect Plus hauptsächlich wegen der Aufnahmen, also 14,99 Euro im Monat oder rund 180 Euro im Jahr. Genügen Ihnen die freien Sender über Satellit, macht sich ein Receiver nach ein bis zwei Jahren bezahlt. Schauen Sie überwiegend Privatsender in HD, klappt die Rechnung nicht, denn deren Aufnahme ist bei HD+ eingeschränkt. Was bei Diensten möglich ist, vergleicht [IPTV aufnehmen](@iptv-aufnehmen).

## Häufige Fragen

### Brauche ich für IPTV einen Receiver?

Nein. Eine App auf dem Fernseher oder ein Stick reicht.

### Kann mein alter Sat-Receiver IPTV?

Nur wenn er einen Netzwerkanschluss und passende Software hat. Einfache Receiver ohne Netzwerk lassen sich nicht nachrüsten. Dann ist eine [IPTV-Box](@iptv-box) oder ein Stick am zweiten HDMI-Eingang die einfachere Lösung.
