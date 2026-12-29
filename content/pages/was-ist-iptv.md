---
desc: Was ist IPTV? Fernsehen über das Internetprotokoll einfach erklärt: Unterschiede zu Kabel, Mediatheken und Netflix sowie Voraussetzungen.
lead: IPTV steht für „Internet Protocol Television“: Das laufende Fernsehprogramm kommt nicht über Kabeldose, Schüssel oder Antenne, sondern über Ihren Internetanschluss. Der Begriff beschreibt nur den Transportweg. Ob ein Angebot legal ist, sagt er nicht.
---
## So kommt das Bild auf den Fernseher

Ein Sender liefert sein Programm an einen TV-Dienst. Dessen Server zerlegen das Bild in kurze Dateien von wenigen Sekunden Länge und halten sie in mehreren Qualitätsstufen bereit. Eine Textdatei, die Playlist, nennt der App laufend die nächsten Stücke. Dieses Verfahren heißt HTTP Live Streaming und ist öffentlich dokumentiert[[rfc8216]].

:::grafik iptv-weg | Für Ihren Router ist Fernsehen damit gewöhnlicher Datenverkehr, so wie eine Website oder ein Videoanruf.

Wird die Leitung langsamer, holt die App eine kleinere Stufe. Das Bild wird dann unscharf, läuft aber weiter. Erst wenn auch das nicht reicht, [stockt es](@iptv-ruckelt).

## Zwei Bedeutungen, die oft vermischt werden

**Im engeren Sinn** meint IPTV das Fernsehen eines Netzbetreibers, das über einen reservierten Teil der eigenen Leitung läuft. Lange war MagentaTV am Telekom-Anschluss das bekannteste Beispiel. Ein gemeinsamer Datenstrom geht dabei an alle Haushalte, die gerade denselben Sender sehen. Fachleute nennen das Multicast.

**Im weiteren Sinn** ist jedes lineare Fernsehen über das Internet gemeint, also auch Zattoo, waipu.tv oder Joyn. Diese Dienste laufen an jedem Anschluss und schicken jedem Gerät einen eigenen Strom. Manche sprechen hier von OTT oder TV-Streaming.

Für die Wahl eines Anbieters ist der Unterschied meist unwichtig. Bei der Fehlersuche zählt er: Multicast stellt besondere Ansprüche an [Router und Switch](@igmp-snooping-switch), gewöhnliches Streaming nicht.

## Abgrenzung auf einen Blick

| Angebot | Läuft ein festes Programm? | Über welchen Weg? |
|---|---|---|
| Zattoo, waipu.tv, MagentaTV | ja, dazu Abrufinhalte | Internet |
| ARD und ZDF Mediathek | auf Abruf, dazu Livestreams | Internet |
| Netflix, Disney+ | überwiegend auf Abruf | Internet |
| Kabelfernsehen | ja | Kabelnetz, eigene Dose in der Wand |
| Satellit, Antenne | ja | Funk |

## Was Sie brauchen

- einen Internetanschluss, der für die Zahl Ihrer Streams reicht ([Rechner](@iptv-bandbreite))
- einen Smart-TV mit passender App oder einen [Streaming-Stick](@tv-stick-ohne-vertrag) am HDMI-Anschluss
- ein Konto bei einem Dienst, der Senderrechte für Deutschland hat

Eine Kabeldose, eine Schüssel oder ein Receiver ist nicht nötig. Wie Sie beginnen, zeigt die [Einrichtung in sechs Schritten](@iptv-einrichten). Rund 17,7 Prozent der Fernsehhaushalte in Deutschland empfingen ihr Programm im zweiten Halbjahr 2025 über das Internet, Tendenz steigend. Vorn liegen weiterhin Satellit und Kabel[[netzwelt-empfang]].

## Vorteile und Nachteile

**Dafür spricht:** Kein Kabelvertrag, oft monatlich kündbar, Fernsehen auf Handy und Tablet, Sendungen lassen sich je nach Paket neu starten oder aufnehmen.

**Dagegen spricht:** Fällt das Internet aus, bleibt der Bildschirm schwarz. Das Signal kommt später an als über Satellit, was beim Fußball auffällt. Private Sender in HD kosten auch hier Geld.

## Warum der Begriff einen schlechten Ruf hat

Unter „IPTV“ werden im Netz auch Zugänge zu Tausenden Sendern samt Sky und DAZN verkauft, für einen Bruchteil des regulären Preises. Den Verkäufern fehlen die Rechte. Das betrifft aber nicht die Technik, sondern diese Angebote. Wo die Grenze verläuft, erklärt die Seite [Ist IPTV legal in Deutschland?](@ist-iptv-legal)

## Häufige Fragen

### Ist IPTV dasselbe wie Streaming?

IPTV ist eine Form von Streaming. Der Begriff betont, dass ein laufendes Fernsehprogramm übertragen wird und nicht ein Film auf Abruf.

### Kann ich IPTV ohne Smart-TV nutzen?

Ja. Ein Stick mit HDMI-Anschluss macht aus fast jedem Flachbildfernseher ein geeignetes Gerät. Auf Laptop und Handy genügt der Browser oder eine App.

### Welcher Anbieter ist für den Anfang geeignet?

Zum Ausprobieren reicht ein kostenloses Konto. Danach hilft der [Vergleich der Anbieter](@iptv-anbieter-vergleich) bei der Auswahl.
