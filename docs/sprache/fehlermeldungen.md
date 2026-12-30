# Fehlermeldungen

Fehler sind beim Programmieren völlig normal. Lune zeigt dir die Zeile, erklärt auf Englisch, was nicht passt, und schlägt bei Tippfehlern oft eine Korrektur vor. Die Spielwiese markiert außerdem die betreffende Zeile.

```lune-error
let score = 10
print scor
```

Fehlermeldung:

```text
Line 2: I don't know the variable 'scor'. Did you mean 'score'?
```

Das bedeutet: In Zeile 2 kennt der Computer die Variable `scor` nicht und vermutet, dass du `score` meintest.

Beim Lesen eines unbekannten Namens schlägt Lune zuerst eine ähnliche eigene Variable oder Funktion vor. Nur wenn keine davon passt, schlägt Lune eine ähnliche eingebaute Funktion vor. Wenn du einem unbekannten Namen einen Wert zuweist, schlägt Lune keine eingebauten Funktionen vor.

## Zwei Arten von Fehlern

**Fehler in der Schreibweise:** Lune liest zuerst das ganze Programm. Findet es dabei einen Fehler, wird gar nichts ausgeführt.

```lune-error
print "Start"
if true then
  print "Hello"
```

Fehlermeldung:

```text
Line 2: This 'if' block is missing its closing 'end'.
```

Hier fehlt das `end`. Lune nennt die Zeile, in der der Block beginnt.

**Fehler beim Ausführen:** Das Programm ist richtig geschrieben, aber ein Schritt funktioniert nicht. Lune stoppt an dieser Stelle. Ausgaben, die vorher entstanden sind, bleiben sichtbar.

```lune-error
print "Before"
print 10 / 0
print "After"
```

Ausgabe:

```text
Before
Line 2: I can't divide by zero.
```

## Häufige Fehler

### Eine Variable gibt es noch nicht

```lune-error
score = 5
```

Fehlermeldung:

```text
Line 1: I don't know the variable 'score'. Create it first with 'let'.
```

Erstelle die Variable zuerst mit `let score = 5`.

### Eine Variable wird doppelt erstellt

```lune-error
let score = 5
let score = 6
```

Fehlermeldung:

```text
Line 2: 'score' already exists. To change it, write score = ... without 'let'.
```

Ändere eine bestehende Variable ohne `let`: `score = 6`.

### Anführungszeichen fehlen

```lune-error
print "Hello
```

Fehlermeldung:

```text
Line 1: This text is missing its closing quote. Text must start and end on the same line.
```

### Beim Vergleich fehlt ein Gleichheitszeichen

```lune-error
let age = 20
if age = 20 then
  print "Twenty"
end
```

Fehlermeldung:

```text
Line 2: I expected 'then' but found '='. Write a decision like this: if score > 10 then
```

Vergleiche schreibst du mit `==`.

### Eine Position gibt es nicht

```lune-error
let colors = ["Red", "Green"]
print colors[2]
```

Fehlermeldung:

```text
Line 2: There is no position 2 in this list. The first position is 0 and the last is 1 (or -1, counting from the end).
```

### Eine Funktion bekommt die falsche Anzahl an Werten

```lune-error
function add(first, second)
  return first + second
end

print add(1)
```

Fehlermeldung:

```text
Line 5: 'add' needs 2 values, but got 1.
```

### Eine Bedingung ist kein Wahrheitswert

```lune-error
while 1 do
  print "Hello"
end
```

Fehlermeldung:

```text
Line 1: A condition must be true or false, but got a number. Try a comparison like score > 0.
```

### Eine Schreibweise aus Version 0.2

Version 0.3 hat einige Schreibweisen ersetzt. Lune erkennt die alte Schreibweise und nennt die neue. Welche das sind, steht unter [Umstieg von 0.2](../migration-0.3.md).

## Schreibweisen aus anderen Sprachen

Lune weist bei einigen Schreibweisen auf die passende Alternative hin:

| Nicht in Lune | Stattdessen in Lune |
| --- | --- |
| `&&`, `||` | `and`, `or` |
| `!` zum Umkehren | `not` |
| `score++` | `score += 1` |
| `**` | Mehrfach mit `*` multiplizieren oder eine Schleife verwenden |
| `{` und `}` für Blöcke | Blöcke mit `end` abschließen. `{ }` wird für [Datensätze](records.md) und für Einsetzungen im Text verwendet |
| `×`, `÷` | `*`, `/` |

Schreibe Befehle immer klein, zum Beispiel `print` und nicht `Print`.

## Wenn Lune das Programm anhält

Bei zu vielen Schritten, zu langer Laufzeit oder zu viel Ausgabe hält Lune das Programm an. Die Grenze und mögliche Lösungen stehen unter [Aktuelle Grenzen](../grenzen.md).

[Zurück zur Übersicht](../README.md)
