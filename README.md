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

## Lizenz

Inhalte: CC BY-NC-SA 4.0 · Schriften Andika und Fredoka: SIL Open Font License.

## Lernwörter der Woche

Auf der Startseite unter „Lernwörter der Woche“ trägt man die Wörter ein (eins pro Zeile, Nomen mit Begleiter, Silben mit Bindestrich: `die Mi-nu-te`). Daraus entstehen automatisch Übungen: richtig geschrieben?, ABC und Länge ordnen, Wortart, Begleiter, Silben. Die Liste bleibt nur auf dem jeweiligen Tablet gespeichert.
