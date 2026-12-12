# LuSchu Übungsecke

Kostenlose Übungsseite für die KoGa: Kinder wiederholen Themen aus Hausaufgaben, Proben und Unterricht. Erzieher drucken dieselben Aufgaben als A4-Blatt.

## Online stellen (GitHub Pages)

1. Auf GitHub ein neues öffentliches Repository **`luschu`** anlegen (Konto `ma-r-o-schu`).
2. Alle Dateien aus diesem Ordner hochladen (Add file → Upload files), Ordnerstruktur beibehalten.
3. Settings → Pages → Branch `main`, Ordner `/ (root)` → Save.
4. Nach etwa einer Minute ist die Seite unter `https://ma-r-o-schu.github.io/luschu/` erreichbar.

Anderer Repository-Name? Dann ändert sich die Adresse. QR-Code und Adresse in `einrichtung.html` müssen dann neu erzeugt werden.

## Vor dem Livegang

- `impressum.html`: Daten des Impressum-Service eintragen (gelb markierte Stellen).
- `datenschutz.html`: Entwurf prüfen und gelbe Hinweise entfernen.
- Statistik: Auf goatcounter.com ein kostenloses Konto mit dem Code `luschu` anlegen. In `index.html` oben `goatcounter: "luschu"` eintragen. Ohne Eintrag wird nichts gezählt.

## Neues Thema ergänzen

1. Datei `themen/<id>.json` anlegen (Vorlage: eine vorhandene Datei kopieren).
2. Dateinamen in `themen/index.json` eintragen.
3. Hochladen. Ausblenden ohne Löschen: `"sichtbar": false`.

Wichtig: Nur selbst geschriebene Aufgaben verwenden, keine Sätze, Bilder oder Scans aus Schulbüchern.

### Felder eines Themas

| Feld | Bedeutung |
| --- | --- |
| `id` | Eindeutiger Kurzname, z. B. `k2-einmaleins` |
| `klasse` | `"v"` (Vorschule), `"1"` … `"4"` |
| `fach` | `deutsch`, `mathe` oder `hsu` |
| `passtZu` | Kurzer Hinweis, zu welcher Hausaufgabe oder Probe das Thema passt |
| `video.youtubeId` | ID des Erklärvideos (Teil nach `v=` in der YouTube-Adresse), leer = kein Video |
| `merksatz`, `beispiele` | Erklären-Tab |
| `erzieherHinweis` | Ziel und häufige Fehler, erscheint auch auf der Lösungsseite |
| `bereiche.ueben / vertiefen / anwenden` | Aufgabenlisten (Runde = 8 zufällige Aufgaben) |

### Aufgabentypen

| `typ` | Pflichtfelder | Beispiel |
| --- | --- | --- |
| `auswahl` | `frage`, `optionen`, `loesung` (optional `satz`, `markiert`) | Wortart bestimmen |
| `luecke` | `text` mit `___`, `optionen`, `loesung` | Mehrzahl einsetzen |
| `ordnen` | `teile` in richtiger Reihenfolge | Satz bauen |
| `fehler_finden` | `text`, `fehlerwort`, `richtig` | Großschreibung |
| `zuordnen` | `paare` | Einzahl – Mehrzahl |
| `zahl` | `frage` (mit `?` an der gesuchten Stelle), `loesung` (Zahl), optional `text` | 5 · ? = 40 |

Jede Aufgabe kann `tipp` (allgemein) und `tipps` (je falscher Antwort) haben. Der passende Tipp erscheint sofort nach einem Fehler, und die Aufgabe kommt am Rundenende noch einmal.

## Neue Probe ergänzen

Eine Probe ist ein eigenes Paket unter `proben/` und erscheint unter „Probe üben“ (Startseite), in der passenden Klasse und im Eltern-Bereich.

1. `proben/probe-k3-wald.json` kopieren und umbenennen (z. B. `proben/probe-k3-wasser.json`).
2. Felder: `id` (z. B. `probe-k3-wasser`), `titel`, `klasse`, `fach`, `icon`, `stand`, `quelle`, `merksatz`, `erzieherHinweis`, `themen` (passende Themen-IDs), `kapitel` und `woerter`.
3. Jedes Kapitel hat `id`, `titel`, `icon`, `merke` (Checkliste „Das musst du können“), `aufgaben` (dieselben Aufgabentypen wie bei Themen) und optional `schreib` (Erklär-Fragen mit `frage`, `muster`, `afb`). Jede Aufgabe trägt `afb`: 1 = Grundwissen, 2 = Zusammenhänge, 3 = Transfer. Pro Kapitel mindestens zwei Transferaufgaben. `bonus: true` markiert ein Zusatzkapitel, das nicht in Check, Plan und Simulation zählt. `freiStandard: false` (auf Probe-Ebene) lässt alle Kapitel zunächst gesperrt, bis „Hatten wir schon“ gesetzt ist.
4. `woerter` sind die Probewörter. Falsche Schreibweisen erzeugt die App automatisch.
5. Den Dateinamen in `proben/index.json` eintragen.
6. In `sw.js` die Cache-Version hochzählen.

Inhalte aus Arbeitsblättern immer in eigenen Worten neu formulieren, keine Bilder oder Texte aus Verlagsmaterial übernehmen. Datum und „Das kann ich“ speichert die App nur auf dem Gerät.

## Lizenz

Inhalte: CC BY-NC-SA 4.0 · Schriften Andika und Fredoka: SIL Open Font License.

## Lernwörter der Woche

Auf der Startseite unter „Lernwörter der Woche“ trägt man die Wörter ein (eins pro Zeile, Nomen mit Begleiter, Silben mit Bindestrich: `die Mi-nu-te`). Daraus entstehen automatisch Übungen: richtig geschrieben?, ABC und Länge ordnen, Wortart, Begleiter, Silben. Die Liste bleibt nur auf dem jeweiligen Tablet gespeichert.

## Lernwörter-Listen ergänzen

Fertige Listen stehen in `lernwoerter.json` unter `listen`:

```json
{ "id": "k2-kw51", "titel": "Lernwörter Klasse 2", "klasse": "2", "woche": "2026-W51",
  "woerter": ["die Mi-nu-te", "der Ap-fel", "sin-gen", "schnell"] }
```

- `woche` (ISO-Kalenderwoche) ist optional. Mit Woche erscheint die Liste in dieser Woche oben als „Diese Woche“ und bleibt drei Wochen sichtbar; ohne Woche ist sie eine feste Liste.
- Nomen mit Begleiter, Silben mit Bindestrich – dann gibt es Begleiter- und Silben-Übungen.
- Probewörter aus `proben/*.json` erscheinen automatisch als fertige Liste.
- `stufe` ("1/2" oder "3/4") ordnet eine Liste einer Klassenstufe zu; im Regal kann man nach Klasse 1 und 2, Klasse 3 und 4 oder Alle filtern. Der bayerische Grundwortschatz (ISB, LehrplanPLUS) ist nach Übungsschwerpunkten als 20 Listen enthalten.
- Teilen ohne Server: In der App „Teilen (QR-Code)“ – die Wörter stecken im Link (`#lernwoerter?l=…`). QR-Code: `qrcode.js` (Kazuhiko Arase, MIT-Lizenz).

### Wörter-Schatzkiste (Aufbau)

- **Wer übt?** Tier-Profile pro Tablet (keine Namen). Liste, Fehlerwörter, Diktat-Verlauf und Lernkartei werden je Tier gespeichert (`…@<tier>` in localStorage). Nach 20 Minuten ohne Nutzung fragt die App wieder.
- **Heute üben:** großer Knopf „Diktat starten“ (`#diktat?los=aktuell`, letzte Einstellung), Fehlerwörter (`#diktat?los=fehler`), Üben am Tablet, Lernkartei (`#kartei`, 3 Fächer).
- **Regal:** gescannte Listen (Titel „Gruppe · Name“ werden gruppiert), Wochenlisten aus `lernwoerter.json`, Probewörter.
- **Für Erwachsene:** QR-Anleitung, eigene Liste anlegen und als QR teilen, Listen und Tiere verwalten.
