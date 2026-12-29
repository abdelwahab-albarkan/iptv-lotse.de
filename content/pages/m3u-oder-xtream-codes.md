---
desc: M3U oder Xtream Codes? Unterschiede bei Zugang, Programmführer und Tempo und warum der zweite Weg oft auf unlizenzierte Anbieter hinweist.
lead: M3U ist eine Liste mit Adressen, Xtream Codes eine Anmeldung mit Server, Benutzername und Passwort. Für legale freie Streams brauchen Sie nur M3U. Lizenzierte TV-Dienste in Deutschland nutzen keines von beiden, sondern eigene Apps.
---
## Der Unterschied in der Praxis

| | M3U | Xtream Codes |
|---|---|---|
| Eingabe | Datei oder eine Adresse | Server, Benutzername, Passwort |
| Senderliste | wird komplett geladen | wird nach Bedarf abgefragt |
| Programmführer | eigene Adresse nötig | kommt meist vom selben Server |
| Filme und Serien | als lange Liste | nach Kategorien sortiert |
| Selbst erstellbar | ja, mit einem Texteditor | nein, dafür ist ein Server nötig |
| Typischer Einsatz | freie Streams, Heimnetz | Zugänge von IPTV-Verkäufern |

Beides ist Technik zur Übergabe von Zugangsdaten. Das Bild wird dadurch weder schärfer noch stabiler.

## Woher der Name Xtream Codes kommt

Xtream Codes hieß eine Verwaltungssoftware, mit der Betreiber Kunden und Sender organisierten. Gegen das ursprüngliche Unternehmen ging 2019 die italienische Finanzpolizei mit Durchsuchungen in mehreren Ländern vor, das System wurde beschlagnahmt[[torrentfreak-xtream]]. Die Schnittstelle lebt in anderen Programmen weiter, und viele Player haben sie eingebaut, zum Beispiel IPTVnator[[iptvnator]] und TiviMate[[tivimate-play]].

Die Schnittstelle selbst ist nicht verboten. Auffällig ist nur, wer sie nutzt.

## Was Sie daraus ablesen können

Fragen Sie sich beim nächsten Angebot: Warum bekomme ich Serveradresse und Passwort für eine fremde App statt einer eigenen App des Anbieters?

- Zattoo, waipu.tv, MagentaTV, Joyn, RTL+, o2 TV: eigene App, Anmeldung mit E-Mail.
- Verkäufer mit „10.000 Sendern“: Zugangsdaten für einen beliebigen Player, Bestellung per Messenger.

Ein Xtream-Zugang ist damit kein Beweis, aber ein deutlicher Hinweis. Wie Sie ein Angebot vollständig prüfen, steht unter [Seriöse IPTV-Anbieter erkennen](@serioese-iptv-anbieter-erkennen).

## Welche Eingabe wähle ich im Player?

**Freie Streams oder Heimnetz:** immer M3U. Für die freien deutschen Programme gibt es [fertige Playlists](@m3u-playlist-legal).

**Eigener Medienserver:** Je nach Software M3U oder eine eigene App. Kodi lässt sich zusätzlich direkt mit Servern wie Tvheadend verbinden[[kodi-wiki]].

**Eine Adresse, die `get.php?username=` enthält:** Das ist ein Xtream-Zugang im Gewand einer M3U-Liste. Die Zugangsdaten stehen im Klartext darin. Wer die Adresse sieht, kann den Zugang nutzen.

## Stalker, MAC-Adresse und Portal

Manche Player bieten einen dritten Weg an: ein „Portal“, das sich an der Kennung Ihres Geräts orientiert. Er stammt aus der Welt der Set-Top-Boxen und begegnet Privatnutzern heute fast nur bei zweifelhaften Angeboten. Für legale freie Streams ist er bedeutungslos.

## Häufige Fragen

### Kann ich Xtream-Daten in eine M3U umwandeln?

Technisch erzeugen viele Server beides. Nötig ist das nur, wenn ein Player eine der beiden Eingaben nicht kennt.

### Welcher Player unterstützt beides?

Mehrere, eine Tabelle steht im Vergleich der [IPTV-Player](@iptv-player). Auch [IPTV Smarters Pro](@iptv-smarters-pro) arbeitet damit, ist aber aus anderen Gründen nicht zu empfehlen.
