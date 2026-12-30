# Das Lune-Sprachsystem

**Stand: Lune v0.6.0**

Lune folgt seit Version 0.3 einem festen System. Es besteht aus einer Regel und einem Prinzip:

> **Zeichen zum Rechnen, Vergleichen und für Daten. Wörter für den Ablauf und für Blöcke.**

> **Für jedes Konzept gibt es genau eine empfohlene Schreibweise.**

Diese Seite erklärt die Regel, das Prinzip und die Gründe dafür. Wie die Sprache im Einzelnen funktioniert, steht in der [Referenz](referenz.md). Wie du Code einheitlich schreibst, steht im [Stil-Guide](stil.md).

## Die Regel: Zeichen oder Wort?

| Konzept | Schreibweise | Art | Beispiel |
| --- | --- | --- | --- |
| Rechnen | `+`, `-`, `*`, `/`, `%` | Zeichen | `price * count` |
| Wert speichern | `=` | Zeichen | `score = 10` |
| Wert verändern | `+=`, `-=`, `*=`, `/=` | Zeichen | `score += 1` |
| Vergleichen | `==`, `!=`, `<`, `>`, `<=`, `>=` | Zeichen | `age >= 18` |
| Enthalten sein | `in`, `not in` | Wort (Vergleich) | `"Banana" in fruits` |
| Logik | `and`, `or`, `not` | Wort | `age >= 18 and has_ticket` |
| Liste | `[ ]` | Zeichen | `["Apple", "Banana"]` |
| Datensatz | `{ }` | Zeichen | `{ name: "Sam" }` |
| Feld eines Datensatzes | `.` oder `[ ]` | Zeichen | `person.name`, `person["full name"]` |
| Element einer Liste | `[ ]` | Zeichen | `fruits[0]`, `fruits[-1]` |
| Zahlenbereich | `..` | Zeichen | `1..10` |
| Text | `" "` oder `' '` | Zeichen | `"Hello"` |
| Wert in Text einsetzen | `{ }` im Text | Zeichen | `"Hi {name}"` |
| Aufruf und Gruppierung | `( )` | Zeichen | `greet("Sam")`, `(2 + 3) * 4` |
| Kommentar | `#` | Zeichen | `# Notiz` |
| Variable erstellen | `let` | Wort | `let score = 0` |
| Ausgabe | `print` | Wort | `print score` |
| Entscheidung | `if`, `then`, `else if`, `else`, `end` | Wort | `if score > 10 then` |
| Auswahl nach einem Wert | `match`, `when`, `then`, `else`, `end` | Wort | `match color` … `when "red" then` … `end` |
| Schleifen | `while` … `do`, `repeat` … `times`, `for` … `in` … `by`, `end` | Wort | `for count in 1..10` |
| Schleife steuern | `stop`, `skip` | Wort | `stop` |
| Blockende | `end` | Wort | `end` |
| Funktionen | `function`, `return`, `end` | Wort | `function greet(name)` |
| Standardwert eines Parameters | `=` | Zeichen | `function greet(name = "friend")` |
| Seite aufbauen | eingebaute Funktionen | Wort (Aufruf) | `heading("Hello")`, `button("Start", start_game)` |
| Werte | `true`, `false`, `nothing` | Wort | `true` |

Kurz gesagt:

- **Zeichen** beschreiben, was mit Werten **gemacht** wird: rechnen, vergleichen, speichern, Daten aufbauen und lesen.
- **Wörter** beschreiben, **wie das Programm abläuft**: Entscheidungen, Wiederholungen, Funktionen und Blöcke.
- `in` und `not in` sind die Ausnahme: Sie sind Wörter, gehören aber zu den Vergleichen. Sie lesen sich wie ein Satz (`"Banana" in fruits`) und haben dieselbe Rangstufe wie die anderen Vergleiche.

## Ein Weg pro Konzept

Für jedes Konzept gibt es genau eine empfohlene Schreibweise. So musst du beim Lesen nicht zwischen mehreren Formen übersetzen, und Beispiele sehen überall gleich aus.

| Konzept | Empfohlener Weg | Nicht verwenden |
| --- | --- | --- |
| Gleichheit | `score == 10` | Wortvergleiche aus Version 0.2 |
| Mindestens | `age >= 18` | Wortvergleiche aus Version 0.2 |
| Enthalten | `"Banana" in fruits` | der frühere Operator `contains` |
| Alle Elemente durchgehen | `for fruit in fruits` | `for each` aus Version 0.2 |
| Zählen | `for count in 1..10` | `for count from 1 to 10` aus Version 0.2 |
| Zahlenbereich als Liste | `1..10` | – |
| Wert um 1 erhöhen | `score += 1` | – |
| Text mit Werten | `"Hi {name}"` | – |
| Entscheidung | `if score > 10 then` … `end` | – |
| Einen Wert mit mehreren Möglichkeiten vergleichen | `match color` … `when "red", "blue" then` … `end` | – |
| Schleife mit Bedingung | `while count > 0 do` … `end` | – |

Für Webseiten gibt es seit Version 0.6 eingebaute Funktionen: `heading`, `paragraph`, `button`, `input`, `value_of` und `clear_page`. Sie brauchen keine neue Schreibweise, weil ein Aufruf mit `( )` schon zu den Daten gehört. Siehe [Webseiten](sprache/webseiten.md).

`then` nach `if`, `else if` und `when` sowie `do` nach `while` gehören fest zur Schreibweise. Nach einem `for`-Kopf ist `do` nicht nötig.

Welche Schreibweisen aus Version 0.2 entfernt wurden und wie du sie ersetzt, steht unter [Umstieg von 0.2](migration-0.3.md).

## Warum dieses System?

- **Kürzer und klarer:** `age >= 18` ist kürzer als eine Folge von vier Wörtern und auf einen Blick zu erkennen.
- **Vertraut:** Rechenzeichen und Vergleichszeichen kennst du aus der Mathematik und aus vielen anderen Programmiersprachen.
- **Klare Rollen:** Wenn du ein Wort siehst, geht es um den Ablauf. Wenn du ein Zeichen siehst, geht es um Werte.
- **Weniger reservierte Wörter:** Wörter wie `is`, `each` oder `from` sind wieder als Namen frei.
- **Einheitliche Beispiele:** Mit einem Weg pro Konzept sehen Dokumentation, Beispiele und eigene Programme gleich aus.

## Namen sollen sagen, was sie enthalten

Namen von Variablen, Parametern und Funktionen beschreiben ihren Inhalt: `score`, `player_name`, `fruits`. Einzelne Buchstaben wie `i`, `x` oder `n` sagen nichts darüber aus, was gespeichert ist. Verwende auch keine Namen eingebauter Funktionen wie `number` oder `text` für eigene Variablen. Mehr dazu steht im [Stil-Guide](stil.md#namen).

## Checkliste für neue Funktionen

Jede neue Funktion von Lune muss zu diesem System passen:

1. **Art bestimmen:** Geht es um Werte (rechnen, vergleichen, Daten)? Dann Zeichen. Geht es um den Ablauf oder einen Block? Dann ein Wort.
2. **Einen Weg festlegen:** Gibt es das Konzept schon? Dann keine zweite Schreibweise einführen. Ist es neu? Dann genau eine empfohlene Schreibweise festlegen.
3. **Wörter statt Abkürzungen nur für den Ablauf:** Neue Ablauf-Wörter sind englische Kleinbuchstaben, zum Beispiel `while`.
4. **Blöcke mit `end`:** Neue Blockformen enden mit `end`. `then` und `do` bleiben wie bisher.
5. **Keine neuen reservierten Wörter ohne Not:** Wenn ein Wort nur in einem bestimmten Zusammenhang eine Bedeutung hat, wird es dort erkannt und bleibt sonst als Name frei.
6. **Alte Schreibweisen:** Wird eine Schreibweise entfernt, bekommt sie eine freundliche Fehlermeldung mit Zeilennummer, die die neue Schreibweise nennt.
7. **Anfänger im Blick:** Die Schreibweise soll kurz, gut lesbar und auf dem Handy leicht einzugeben sein.
8. **Dokumentation aktualisieren:** [Referenz](referenz.md) (einschließlich Grammatik und Rangfolge), [Stil-Guide](stil.md), die passende Seite unter `sprache/`, [Änderungen](changelog.md) und `spec-tests.js`.
9. **Namen in Beispielen:** Beispiele verwenden beschreibende Namen, keine einzelnen Buchstaben.

## Farben

Das offizielle Farbdesign von Lune und das Code-Farbschema „Lune Mono“ sind unter [Farben und Code-Design](design/farben.md) beschrieben.

[Zurück zur Übersicht](README.md)
