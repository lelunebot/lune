# Erste Schritte

Ein Programm ist eine Liste von Anweisungen für den Computer. Lune arbeitet diese Anweisungen normalerweise von oben nach unten ab, sofern keine Entscheidung, Schleife oder Funktion den Ablauf ändert.

## Die Spielwiese öffnen

Lade das Projekt von GitHub herunter (grüner Knopf **Code**, dann **Download ZIP**) und entpacke es.

- **`playground.html`** ist eine einzige Datei mit allem, was du brauchst. Öffne sie in einem Browser. Sie funktioniert auch ohne Internet, auf dem Handy und am Computer.
- **`index.html`** zeigt dieselbe Oberfläche. Dafür müssen `interpreter.js`, `examples.js` und `lessons.js` im selben Ordner liegen.

## Dein erstes Programm

Klicke auf **Neu**, schreibe diesen Code in das Feld **Dein Code** und klicke auf **Starten**:

```lune
print "Hello, world!"
```

Ausgabe:

```text
Hello, world!
```

Ändere den Text und starte das Programm erneut. Ausprobieren ist der beste Weg zum Lernen. Du kannst auch unter **Beispiel öffnen** eines der acht fertigen Beispiele auswählen.

## Der Lernkurs

Klicke auf **🎓 Lernen**. Du löst 14 kleine Aufgaben, vom ersten `print` bis zum eigenen Quiz. Schreibe deinen Code in das Feld **Dein Code** und klicke auf **✓ Prüfen**. Mit **Kurs verlassen** kommst du zu deinem eigenen Programm zurück.

## Die Bedienelemente

| Element | Funktion |
| --- | --- |
| **Beispiel öffnen** | Lädt ein fertiges Beispiel oder mit **Eigenes Programm** ein leeres Programm |
| **Neu** | Beginnt ein leeres Programm |
| **Zurücksetzen** | Stellt das ausgewählte Beispiel wieder her; bei einem eigenen Programm wird das Feld geleert |
| **Datei öffnen** | Öffnet eine gespeicherte Programmdatei (höchstens 1 MB) |
| **Speichern** | Lädt dein Programm als Datei `program.lune` herunter |
| **▶ Starten** | Führt das Programm aus. Am Computer geht das auch mit Strg + Eingabe oder Cmd + Eingabe |
| **Leeren** | Löscht die angezeigte Ausgabe |
| **Kurzübersicht der Befehle** | Zeigt eine kurze Übersicht der wichtigsten Befehle |

Unter dem Code findest du Schaltflächen, die häufig gebrauchte Zeichen einfügen. Das hilft besonders auf dem Handy.

Dein aktueller Code wird automatisch im Browser gespeichert. Das funktioniert nicht, wenn der Browser das Speichern blockiert. Lade wichtige Programme deshalb zusätzlich mit **Speichern** herunter.

Wenn du ein Beispiel lädst, ein neues Programm beginnst oder den Code zurücksetzt, kannst du mit **Rückgängig** den vorherigen Code zurückholen, solange du den neuen Code noch nicht bearbeitet hast.

## Grundregeln der Schreibweise

- Schreibe jeden Lune-Befehl klein, zum Beispiel `print` und nicht `Print`.
- Schreibe normalerweise einen Befehl pro Zeile. Lune braucht keine Semikolons. Mit `;` kannst du aber mehrere Befehle in eine Zeile schreiben.
- Entscheidungen, Schleifen und Funktionen bilden einen **Block**. Jeder Block endet mit `end`.
- Rücke den Code innerhalb eines Blocks mit zwei Leerzeichen ein. So lässt er sich leichter lesen. Vorgeschrieben ist die Einrückung nicht.
- Innerhalb von runden `( )` und eckigen `[ ]` Klammern darfst du umbrechen. Eine Rechnung darf außerdem nach einem Rechenzeichen in der nächsten Zeile weitergehen.

```lune
print "One"; print "Two"

let colors = [
  "Red",
  "Green",
  "Blue",
]
let total = 10 +
  20
print colors
print total
```

Ausgabe:

```text
One
Two
["Red", "Green", "Blue"]
30
```

Weiter geht es mit [Ausgabe und Kommentare](sprache/ausgabe-und-kommentare.md).

[Zurück zur Übersicht](README.md)
