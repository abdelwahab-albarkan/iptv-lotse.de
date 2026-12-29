---
desc: Warum Internetfernsehen 5 bis 30 Sekunden hinterherhinkt, wo die Zeit verloren geht und was beim Fußball gegen den Rückstand hilft.
lead: Internetfernsehen kommt später an, weil das Bild in kurze Stücke zerlegt und auf Vorrat geladen wird. Je nach Dienst sind das einige Sekunden bis etwa eine halbe Minute. Ganz vermeiden lässt es sich nicht, verkürzen schon.
---
:::grafik verzoegerung | Jede Station kostet Zeit. Den größten Anteil hat meist der Vorrat im Player.

## Wo die Sekunden bleiben

**1. Verpacken.** Der Sender rechnet das Bild in mehrere Qualitätsstufen um und schneidet es in Stücke, sogenannte Segmente. Ein Segment kann erst abgerufen werden, wenn es fertig ist.

**2. Verteilen.** Server geben die Stücke weiter. In unserer Messung lag das neueste verfügbare Stück von tagesschau24 rund 2,6 Sekunden, das von ARD-alpha 4,6 bis 5,9 Sekunden hinter der Uhrzeit, die der Sender mitschickt[[eigene-messung]].

**3. Vorrat im Gerät.** Der technische Standard HLS empfiehlt Playern, bei Livestreams mit mindestens drei Segmentlängen Abstand zum Ende einzusteigen[[rfc8216]]. Bei Stücken von vier Sekunden sind das zwölf Sekunden, bei sechs Sekunden schon 18.

Zusammengerechnet kommen Sie mit kurzen Segmenten auf etwa 15 Sekunden, mit langen auf 25 und mehr. Für den HD+ IP TV-Stick nennt Netzwelt rund 30 Sekunden[[netzwelt-streaming]].

:::hinweis Was unsere Messung nicht zeigt
Wir haben nur den Abstand auf dem Server bestimmt. Nicht enthalten sind die Verarbeitung im Studio davor und der Vorrat im Player danach. Der gesamte Rückstand ist also größer als die genannten Werte.
:::

## Selbst messen

1. Suchen Sie einen Sender, den Sie auf zwei Wegen empfangen, etwa über Antenne und in der App.
2. Warten Sie auf einen klaren Schnitt, zum Beispiel den Beginn der Tagesschau.
3. Starten Sie die Stoppuhr beim früheren Bild und stoppen Sie beim späteren.
4. Wiederholen Sie das dreimal und nach einem Neustart der App. Die Werte schwanken.

## Rückstand verkürzen

- **Auf „Live“ springen.** Nach einer Pause oder einem Aussetzer hängen Apps oft zusätzlich zurück. Sender kurz wechseln oder „Live“ antippen.
- **App des Senders statt Sammel-App.** Sie hat manchmal eine kürzere Kette. Vergleichen lohnt sich.
- **Netzwerkkabel nutzen.** Stabile Verbindungen verhindern, dass sich nach Aussetzern weitere Sekunden ansammeln.
- **Bei eigenen Playern den Puffer verkleinern,** solange das Bild stabil bleibt.
- **Für Fußball einen Rundfunkweg nehmen.** Antenne, Kabel und Satellit sind früher dran. Eine Zimmerantenne für ARD und ZDF kostet rund 20 Euro.

## Wenn die Nachbarn früher jubeln

Technisch bleibt immer ein Rest. Praktisch hilft: Benachrichtigungen von Sport-Apps abschalten, Gruppenchats stummstellen und Fenster schließen. Bei Turnieren im Free-TV ist die Antenne die beste Lösung. Welche Spiele wo laufen, steht unter [Bundesliga streamen](@bundesliga-streamen).

## Wird das besser?

Es gibt Varianten von HLS und DASH mit kürzeren Teilstücken, die den Abstand auf wenige Sekunden senken können. Ob und wann deutsche TV-Dienste sie flächendeckend einsetzen, ist uns nicht bekannt. Aussagen zu einzelnen Apps können sich mit jedem Update ändern.

## Häufige Fragen

### Hat eine schnellere Leitung weniger Verzögerung?

Kaum. Der Rückstand entsteht durch Verpacken und Vorrat, nicht durch Bandbreite. Eine stabile Leitung verhindert nur, dass er wächst. Wie viel Tempo nötig ist, steht unter [Bandbreite für IPTV](@iptv-bandbreite).

### Ist Satellit immer schneller?

Gegenüber Streaming in aller Regel ja. Weitere Unterschiede vergleicht [IPTV oder Satellit](@iptv-oder-satellit).

### Wird der Rückstand größer, wenn ich pausiere?

Ja, um die Dauer der Pause. Siehe [Pausieren und zurückspulen](@iptv-zurueckspulen).
