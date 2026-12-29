---
desc: Freie Livestreams mit VLC am PC aufnehmen: Anleitung, Zeitsteuerung, Speicherbedarf und die Grenzen bei geschützten TV-Apps.
lead: Mit VLC schneiden Sie einen frei zugänglichen Livestream per Klick auf eine Aufnahmetaste mit. Bei Zattoo, Joyn oder Netflix funktioniert das nicht, und den Kopierschutz dieser Dienste dürfen Sie auch nicht umgehen.
---
## Was erlaubt ist

Eine Kopie für den privaten Gebrauch ist zulässig, solange die Quelle nicht offensichtlich rechtswidrig ist[[urhg53]]. Livestreams, die ein Sender selbst frei anbietet, erfüllen das. Ist ein Stream technisch geschützt, endet die Erlaubnis: Schutzmaßnahmen dürfen nicht umgangen werden[[urhg95a]]. Weitergeben oder hochladen dürfen Sie Ihre Aufnahme nicht.

## Aufnahme mit VLC

1. VLC öffnen und „Medien“, „Netzwerkstream öffnen“ wählen.
2. Adresse des Streams einfügen und auf „Wiedergabe“ klicken. Zulässige Adressen stehen in [Listen mit frei angebotenen Sendern](@m3u-playlist-legal).
3. Unter „Ansicht“ die „Erweiterte Steuerung“ einschalten. Über der Zeitleiste erscheint ein roter Aufnahmeknopf.
4. Knopf drücken, um zu beginnen, und erneut drücken, um zu beenden. VLC beschreibt diese Funktion als einen von mehreren Wegen, einen Stream zu speichern[[vlc-wiki]].
5. Die Datei liegt unter Windows im Ordner „Videos“, falls Sie nichts anderes eingestellt haben.

**Testen Sie zuerst eine Minute.** Bei manchen Streams entsteht eine Datei ohne Ton oder mit falscher Länge. Dann hilft der zweite Weg.

### Aufnahme über „Konvertieren“

Wählen Sie im Fenster „Netzwerkstream öffnen“ über den Pfeil neben „Wiedergabe“ den Punkt „Konvertieren“. Setzen Sie den Haken bei „Rohdaten der Eingabe ausgeben“, geben Sie einen Dateinamen mit der Endung `.ts` an und starten Sie. Das Bild wird unverändert gespeichert, es gibt keinen Qualitätsverlust und kaum Rechenlast.

## Speicherbedarf

| Stream | Pro Stunde | Zwei-Stunden-Film |
|---|---|---|
| Mittel, 2,2 Mbit/s | 1,0 GB | 2,0 GB |
| HD, 5 Mbit/s | 2,3 GB | 4,5 GB |
| Full HD, 8 Mbit/s | 3,6 GB | 7,2 GB |

Prüfen Sie den freien Platz vor langen Aufnahmen. Der Computer darf während der Aufnahme nicht in den Energiesparmodus wechseln.

## Aufnahmen planen

VLC hat keine bequeme Zeitsteuerung. Nehmen Sie regelmäßig auf, sind Medienserver die bessere Wahl:

- **Jellyfin** verbindet M3U-Listen mit Programmdaten und zeichnet nach Programmführer auf[[jellyfin]]. Es läuft auf Windows, Linux und vielen NAS-Geräten.
- **Tvheadend** richtet sich an Fortgeschrittene mit TV-Karte oder Netzwerktuner und hat einen ausgefeilten digitalen Videorekorder[[tvheadend]].

Beide brauchen einen Rechner, der zur Sendezeit eingeschaltet ist.

## Bildschirmaufnahme als Ausweg?

Programme, die den Bildschirm abfilmen, zeigen bei geschützten Diensten ein schwarzes Bild. Das ist gewollt. Anleitungen, die dafür Schutzfunktionen im Browser abschalten, bewegen sich außerhalb dessen, was § 95a UrhG erlaubt. Nutzen Sie stattdessen die Aufnahmefunktion der Dienste, siehe [IPTV aufnehmen](@iptv-aufnehmen).

## Die einfachere Alternative

Fragen Sie sich, ob die Aufnahme nötig ist. Viele Sendungen stehen am selben Abend in der Mediathek und lassen sich dort in der App herunterladen. Für die Tagesschau oder einen Tatort ist das der schnellere Weg.

## Häufige Fragen

### Welches Programm nimmt am PC am einfachsten auf?

Für gelegentliche Mitschnitte VLC. Welche Player es sonst für Windows gibt, vergleicht [IPTV-Player für Windows](@iptv-player-windows).

### Warum bricht die Aufnahme ab?

Meist war die Verbindung kurz weg. VLC setzt die Aufnahme danach nicht fort. Verbinden Sie den Computer per Kabel und öffnen Sie die Aufnahme erst nach dem Ende.
