---
desc: IPTV FRITZ!Box Einstellungen: Live-TV im WLAN optimieren, Fernseher priorisieren, 5 GHz nutzen und Fehler vermeiden. Mit Menüwegen und Grenzen.
lead: Für Internet-TV per App müssen Sie an der FRITZ!Box nichts freigeben. Zwei Einstellungen können trotzdem helfen: die Optimierung für Live-TV im WLAN und die Priorisierung des Fernsehers, wenn andere die Leitung auslasten.
---
## Was Sie nicht brauchen

Portfreigaben, eine feste IP-Adresse oder besondere IPTV-Profile sind bei Zattoo, waipu.tv, MagentaTV per App oder Joyn unnötig. Anleitungen, die dafür Ports öffnen lassen, machen Ihr Netz unsicherer und das Bild nicht besser.

## 1. Live-TV im WLAN optimieren

1. `fritz.box` im Browser öffnen und anmelden.
2. „WLAN“, „Funkkanal“ wählen.
3. „Funkkanal-Einstellungen anpassen“ aktivieren und „Weitere Einstellungen“ öffnen.
4. „WLAN-Übertragung für Live-TV optimieren“ einschalten und übernehmen[[o2-wlan]].

Sehen Sie den Punkt nicht, stellen Sie unten im Menü von der Standard- auf die erweiterte Ansicht um. Bezeichnungen wechseln mit der Version von FRITZ!OS. Danach verbinden sich alle Geräte neu.

## 2. Fernseher priorisieren

Diese Regel hilft, wenn das Bild bricht, sobald jemand große Dateien überträgt.

1. „Internet“, „Filter“, Registerkarte „Priorisierung“ öffnen.
2. Bei „Echtzeitanwendungen“ auf „Neue Regel“ klicken.
3. Den Fernseher oder Stick auswählen und „Alle Netzwerkanwendungen“ einstellen[[fritz-prio]].

:::achtung Grenzen der Priorisierung
FRITZ! beschreibt, dass die Regeln vor allem auf ausgehende Daten wirken und nur für IPv4 gelten[[fritz-prio]]. Fernsehen besteht aber überwiegend aus eingehenden Daten. Gegen eine Datensicherung in die Cloud hilft die Regel gut, gegen einen großen Spiele-Download nur begrenzt.
:::

Im Gastnetz und wenn die FRITZ!Box nur als Repeater oder hinter einem anderen Router arbeitet, steht die Funktion nicht zur Verfügung.

## 3. Verbindung zum Fernseher prüfen

Unter „Heimnetz“, „Mesh“ zeigt die FRITZ!Box eine Karte aller Geräte. Fahren Sie mit der Maus auf die Linie zum Fernseher. Sie sehen Funkband und aktuelles Tempo. Steht dort 2,4 GHz, obwohl der Fernseher 5 GHz beherrscht, hilft ein eigener Name für das 5-GHz-Netz.

Am besten ist ein Netzwerkkabel. Auch o2 rät bei Live-TV dazu[[o2-wlan]]. Alternativen vergleicht [LAN, WLAN oder Powerline](@powerline-lan-wlan).

## 4. FRITZ!OS aktualisieren

„System“, „Update“ öffnen und nach einer neuen Version suchen. Aktualisieren Sie auch Repeater der gleichen Marke. Bei Geräten vom Internetanbieter kommt das Update oft automatisch und etwas später.

## Welche Einstellung bei welchem Problem?

| Problem | Einstellung |
|---|---|
| Bild stockt nur im WLAN | Live-TV optimieren, 5 GHz, Repeater |
| Bild stockt bei Uploads | Priorisierung |
| Fernsehen endet täglich zur gleichen Zeit | Kindersicherung unter „Internet“, „Filter“ |
| Handy findet den Fernseher nicht | Gastnetz vermeiden, beide Geräte ins gleiche Netz |
| Bild stockt überall, auch am Kabel | keine, Ursache liegt [woanders](@iptv-ruckelt) |

## FRITZ!Box als Fernsehquelle

Die Modelle für Kabelanschlüsse können selbst Fernsehen ins Heimnetz streamen. Das ist ein anderes Thema mit eigener Anleitung: [Kabelfernsehen mit der FRITZ!Box streamen](@fritzbox-cable-tv-streaming).

## Häufige Fragen

### Muss ich IGMP oder Multicast einstellen?

Für TV-Apps nicht. Bei Problemen mit einem Switch im klassischen IPTV-Betrieb hilft die Seite zu [IGMP-Snooping](@igmp-snooping-switch).

### Bringt ein anderer DNS-Server etwas?

Gegen Ruckeln nicht. Er beschleunigt höchstens das Öffnen von Seiten um Bruchteile einer Sekunde. Wofür DNS und MAC-Adressen bei Smart-TV-Apps wichtig sind, erklärt die Seite [DNS und MAC-Adresse beim Streaming](@iptv-dns-mac).
