---
desc: IGMP-Snooping einfach erklärt: Wann Multicast bei IPTV zum Problem wird, welche Einstellung am Switch hilft und wen das Thema nicht betrifft.
lead: IGMP-Snooping sorgt dafür, dass ein Switch einen Fernsehsender nur an die Geräte schickt, die ihn sehen möchten. Wichtig ist das bei Multicast. Apps wie Zattoo, waipu.tv oder Joyn nutzen gewöhnliche Internetverbindungen und sind davon nicht betroffen.
---
## Betrifft Sie das überhaupt?

| Situation | Multicast im Spiel? |
|---|---|
| Zattoo, waipu.tv, Joyn, RTL+, Mediatheken | nein |
| MagentaTV über App oder Stick an fremdem Anschluss | nein |
| Klassische Telekom-Receiver am Telekom-Anschluss | möglich, je nach Gerät und Tarif |
| SAT>IP im Heimnetz | möglich, je nach Server |
| IPTV-Verteilung in Hotels oder Firmen | häufig |

Trifft keine der unteren Zeilen zu, suchen Sie die Ursache woanders, am besten mit der [Diagnose bei ruckelndem Bild](@iptv-ruckelt).

## Was passiert ohne Snooping?

:::grafik multicast | Oben öffnet jedes Gerät eine eigene Verbindung. Unten fließt ein gemeinsamer Strom bis zum Switch, der ihn mit IGMP-Snooping nur an interessierte Geräte weitergibt.

Bei Multicast schickt die Quelle einen Datenstrom, den mehrere Empfänger gemeinsam nutzen. Ein einfacher Switch weiß nicht, wer ihn braucht, und verteilt ihn an alle Anschlüsse. Die technische Beschreibung RFC 4541 nennt das Fluten und weist darauf hin, dass dabei erhebliche Bandbreite verloren gehen kann[[rfc4541]].

Zu spüren ist das vor allem im WLAN: Hängt der Zugangspunkt an einem gefluteten Anschluss, muss er Daten senden, die niemand abruft. Dann stockt das Netz für alle, sobald jemand fernsieht.

Mit IGMP-Snooping liest der Switch die An- und Abmeldungen der Geräte mit und leitet gezielt weiter.

## Einrichten

1. **Switch prüfen.** Steht im Datenblatt „unmanaged“, gibt es meist keine Einstellungen. Manche dieser Geräte leiten Multicast sauber weiter, andere nicht.
2. **Snooping einschalten.** In der Oberfläche unter „Multicast“, „IGMP“ oder „Layer 2“. Wählen Sie die Version, die Router oder Server verwendet, häufig IGMPv3.
3. **Einen Querier sicherstellen.** Ein Gerät im Netz muss regelmäßig nachfragen, wer noch zuschaut. Meist übernimmt das der Router. Fehlt es, bricht das Bild nach wenigen Minuten ab.
4. **„Fast Leave“ nur mit einem Gerät je Anschluss** aktivieren. Sonst verliert der zweite Fernseher am selben Port das Bild, wenn der erste umschaltet.
5. **Testen.** Einen Sender mindestens zehn Minuten laufen lassen und dabei an einem anderen Gerät surfen.

## Typische Symptome und ihre Deutung

**Bild friert nach zwei bis fünf Minuten ein, Umschalten hilft kurz:** Das spricht für einen fehlenden Querier.

**Ganzes WLAN wird langsam, sobald der Fernseher läuft:** Multicast wird geflutet. Snooping am Switch einschalten oder den Zugangspunkt an einen anderen Anschluss hängen.

**Kein Bild am zweiten Fernseher:** Prüfen Sie „Fast Leave“ und die IGMP-Version.

**Alles funktioniert direkt am Router, nicht aber hinter dem Switch:** Der Switch ist die Ursache. Ein Austausch kostet weniger Zeit als eine lange Fehlersuche.

## Der schnelle Gegentest

Schließen Sie das Fernsehgerät mit einem langen Kabel direkt an den Router an. Läuft es dort stundenlang ohne Störung, wissen Sie, dass das Problem im Netz dazwischen liegt. Bei Powerline-Adaptern gilt dasselbe: Nicht jedes Modell kommt mit Multicast zurecht, siehe [LAN, WLAN oder Powerline](@powerline-lan-wlan).

## Häufige Fragen

### Muss ich an der FRITZ!Box etwas einstellen?

Für Internet-TV per App nicht. Welche Einstellungen dort sinnvoll sind, steht unter [FRITZ!Box für IPTV einstellen](@iptv-fritzbox-einstellungen).

### Brauche ich für SAT>IP einen besonderen Switch?

Nicht zwingend. Viele Clients rufen Sender einzeln ab, dann genügt ein einfaches Gerät. Der Aufbau ist unter [SAT>IP](@sat-ip-server) beschrieben.
