---
desc: SAT>IP erklärt: Satellitenfernsehen per Netzwerk auf Fernseher, Tablet und PC verteilen. Aufbau, Geräte, Netzwerk und die Rolle der FRITZ!Box.
lead: Ein SAT>IP-Server wandelt das Signal der Schüssel in Netzwerkdaten um. So schauen Sie Satellitenfernsehen in Räumen ohne Antennenkabel. Eine FRITZ!Box kann das Signal transportieren, aber nicht selbst vom Satelliten empfangen.
---
:::grafik satip | Der Server sitzt zwischen Schüssel und Router. Endgeräte rufen den Sender über das Heimnetz ab.

## Was dahintersteckt

SAT>IP ist als europäische Norm EN 50585 beschrieben. Clients fordern einen Sender über das Protokoll RTSP an, der Server schickt das Programm über RTP ins Netz[[satip-spec]]. Es entsteht kein Internetverkehr: Alles bleibt in Ihrem Haus, und bei einem Internetausfall läuft das Fernsehen weiter.

Der Unterschied zu Zattoo oder waipu.tv: Sie empfangen dieselben Sender wie über die Schüssel, ohne Abo und ohne Rückstand durch große Puffer.

## Was Sie brauchen

- **Schüssel mit LNB,** die bereits funktioniert
- **SAT>IP-Server:** ein eigenes Gerät im Netzwerk, ein LNB mit eingebautem Server oder ein Receiver mit dieser Funktion
- **Router oder Switch** mit freien Anschlüssen
- **Client:** App, Fernseher mit SAT>IP oder ein Programm wie VLC

Achten Sie beim Server auf die Zahl der Tuner. Jeder gleichzeitig gesehene Sender belegt in der Regel einen. Für eine Familie sind vier sinnvoll.

## Und die FRITZ!Box?

Viele suchen nach „SAT IP Server FRITZ!Box“, weil einige Kabelmodelle Fernsehen im Heimnetz verteilen. Diese Funktion gilt aber nur für **Kabelfernsehen**: Die eingebauten Tuner empfangen DVB-C[[fritz-satip]]. Ein Satellitenkabel lässt sich an keine FRITZ!Box anschließen.

| Sie haben | Lösung |
|---|---|
| Kabelfernsehen und FRITZ!Box Cable | [eingebaute Streamingfunktion nutzen](@fritzbox-cable-tv-streaming) |
| Satellit und beliebige FRITZ!Box | SAT>IP-Server kaufen und an die FRITZ!Box anschließen |
| weder noch | TV-App über das Internet |

## Einrichten

1. Server in der Nähe der Schüssel oder des Verteilers montieren und die Antennenkabel anschließen.
2. Server per Netzwerkkabel mit dem Router verbinden. Von WLAN zwischen Server und Router raten wir ab.
3. Weboberfläche des Servers öffnen. Die Adresse sehen Sie in der Geräteliste des Routers.
4. Senderliste laden oder Suchlauf starten.
5. Am Fernseher oder in der App nach SAT>IP-Servern suchen lassen.

## Wie viel Netzwerk ist nötig?

Satellitensender werden unverändert weitergereicht. Rechnen Sie mit mehr Daten als bei einer Streaming-App, weil nichts zusätzlich verkleinert wird. Ein normales Netzwerkkabel mit 1 Gbit/s ist damit nicht annähernd ausgelastet. Über WLAN kann es eng werden: Anders als Streaming-Apps schaltet SAT>IP bei schlechtem Empfang nicht auf eine kleinere Qualität herunter, das Bild zerfällt dann in Klötzchen.

Nutzt der Server Multicast, verteilt er einen Sender an mehrere Geräte zugleich. Ein älterer Switch kann davon überfordert sein. Was dagegen hilft, steht unter [IGMP-Snooping](@igmp-snooping-switch).

## Verschlüsselte Sender

HD+ und Sky funktionieren nicht ohne Weiteres, da Karte und Modul in einem dafür zugelassenen Gerät stecken müssen. Planen Sie SAT>IP für die freien Sender ein, also für ARD, ZDF und die Dritten in HD und die Privaten in einfacher Auflösung.

## Software statt Gerät

Tvheadend macht aus einem Linux-Rechner mit TV-Karte einen vollwertigen TV-Server mit Aufnahme und Programmführer[[tvheadend]]. Das ist mächtig, aber ein Bastelprojekt. Ob sich der Aufwand lohnt, klärt die Seite zum [IPTV-Receiver](@iptv-receiver).

## Häufige Fragen

### Lohnt sich SAT>IP gegenüber einem Abo?

Wenn die Schüssel schon hängt und Sie zwei oder mehr Räume versorgen, meistens ja, denn laufende Kosten entfallen. In Häusern mit mehreren Eigentümern entscheidet die Gemeinschaft, siehe [Kabelfernsehen in der WEG](@nebenkostenprivileg-eigentuemer). Den grundsätzlichen Vergleich finden Sie unter [IPTV oder Satellit](@iptv-oder-satellit).

### Kann ich unterwegs auf den Server zugreifen?

Technisch ginge das über eine VPN-Verbindung in Ihr Heimnetz. Der Upload Ihres Anschlusses ist dafür oft zu langsam.
