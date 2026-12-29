---
desc: IPTV läuft per Kabel, aber nicht im WLAN? So prüfen Sie Funkband, Abstand, Gastnetz, VPN und Router und stellen die Verbindung wieder her.
lead: Läuft der Stream per Kabel oder über mobile Daten, im WLAN aber nicht, ist die Funkstrecke oder eine Einstellung im Router schuld. Prüfen Sie zuerst den Empfang, das Funkband und ob der Fernseher im Gastnetz hängt.
---
## Erst eingrenzen, dann umbauen

**Test A:** Stellen Sie ein Handy direkt neben den Fernseher und öffnen Sie dort denselben Dienst im WLAN.

- Es läuft: Das Netz ist in Ordnung, der Fehler steckt im Fernseher.
- Es läuft nicht: Weiter mit Test B.

**Test B:** Gehen Sie mit dem Handy zum Router und wiederholen Sie den Versuch.

- Es läuft jetzt: Der Empfang am Fernseher ist zu schwach.
- Es läuft nicht: Router-Einstellung oder Internetanschluss prüfen.

## Empfang am Fernseher zu schwach

1. **Stick aus dem Funkschatten holen.** Ein HDMI-Verlängerungskabel von 20 Zentimetern reicht oft.
2. **Funkband wechseln.** 5 GHz für kurze Wege, 2,4 GHz durch mehrere Wände.
3. **Router freistellen.** Metall, Aquarium und Heizkörper schlucken Funk.
4. **Repeater auf halber Strecke** ergänzen.
5. **Kabel legen,** wenn alles nichts hilft. Die Möglichkeiten vergleicht [LAN, WLAN oder Powerline](@powerline-lan-wlan).

Für einen HD-Sender genügen 5 Mbit/s[[zattoo-ultimate]]. Zeigt der Speedtest am Fernseher 50 und das Bild bricht trotzdem ab, sind kurze Aussetzer der Grund, nicht das Tempo.

## Der Fernseher verbindet sich gar nicht

- **Passwort neu eingeben.** Nach einem Routerwechsel ist das alte gespeichert. Netzwerk „vergessen“ und neu verbinden.
- **Verschlüsselung:** Ältere Fernseher verstehen kein reines WPA3. Stellen Sie im Router WPA2 und WPA3 gemischt ein.
- **Kanal 12 oder 13:** Manche importierten Geräte sehen diese Kanäle nicht. Wählen Sie im 2,4-GHz-Band Kanal 1, 6 oder 11.
- **Datum und Uhrzeit:** Stimmen sie nicht, scheitern gesicherte Verbindungen, obwohl WLAN angezeigt wird.

## Einstellungen im Router

**Gastnetz:** Dort sind oft nur Surfen und E-Mail erlaubt, und Geräte sehen einander nicht. Übertragen vom Handy auf den Fernseher klappt dann nicht. Hängen Sie den Fernseher ins normale Netz.

**Kindersicherung und Filter:** Zeitkontingente gelten auch für Fernseher. Endet das Bild jeden Abend zur selben Uhrzeit, ist das die Erklärung.

**VPN oder Werbeblocker im Netz:** Mehrere TV-Dienste blockieren VPN-Verbindungen, den Grund erklärt die Seite über [VPN beim Streaming](@iptv-vpn). Filter wie Pi-hole können Adressen sperren, die eine App zum Start braucht. Schalten Sie sie testweise ab.

**Live-TV-Option:** FRITZ!Box-Router haben eine Funktion, die die Übertragung von Live-TV im WLAN optimiert[[o2-wlan]]. Wo sie steckt, zeigt [FRITZ!Box für IPTV einstellen](@iptv-fritzbox-einstellungen).

## Sonderfall Multicast

Nur bei klassischen IPTV-Anschlüssen und manchen SAT>IP-Servern: Hier wird ein Sender an viele Geräte zugleich geschickt. Im Funknetz kann das alles verlangsamen, weil die Daten auch dorthin gehen, wo niemand zuschaut[[rfc4541]]. Abhilfe schafft [IGMP-Snooping](@igmp-snooping-switch). Bei Apps wie Zattoo oder waipu.tv spielt das keine Rolle.

## Router neu gestartet, und es ging wieder?

Dann war vermutlich ein überfüllter Kanal oder ein hängender Prozess der Grund. Kommt das öfter als einmal im Monat vor, suchen Sie nach einem Update für den Router und stellen Sie die Kanalwahl auf automatisch.

## Häufige Fragen

### Warum funktioniert Netflix, aber Live-TV nicht?

Netflix lädt einen großen Vorrat und überbrückt damit kurze Aussetzer. Bei Live-TV ist der Vorrat klein, jede Lücke wird sichtbar. Mehr dazu steht auf der Seite über [stockende Livestreams](@iptv-ruckelt).

### Kann ich den Fernseher auch über das Handy verbinden?

Ja, als Hotspot. Für einen Test ist das ideal, auf Dauer zählt das [Datenvolumen](@iptv-datenverbrauch).
