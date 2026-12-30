# Stil-Guide

**Stand: Lune v0.6.0**

Dieser Stil-Guide beschreibt, wie Lune-Code einheitlich geschrieben wird. Die Grundregeln der Sprache stehen im [Sprachsystem](sprachsystem.md), alle Einzelheiten in der [Referenz](referenz.md).

In den Beispielen steht ✓ vor der empfohlenen Schreibweise und ✗ vor der Schreibweise, die du vermeiden solltest.

## Einrückung

Rücke den Inhalt eines Blocks mit **2 Leerzeichen** ein. Die Einrückung ist nicht vorgeschrieben, macht den Code aber leichter lesbar. Jeder Block endet mit `end`.

```lune
for level in 1..3
  if level == 2 then
    print "Middle"
  end
end
```

`then` nach `if`, `else if` und `when` und `do` nach `while` gehören dazu:

✓
```lune
let score = 12
if score > 10 then
  print "You won!"
end
```

## Namen

- Verwende **snake_case**: Kleinbuchstaben, Wörter mit Unterstrich getrennt, zum Beispiel `player_name` oder `total_points`.
- Ein Name soll sagen, **was er enthält** oder was er zählt.
- Verwende **keine einzelnen Buchstaben** wie `i`, `x` oder `n`.
- Verwende keine Namen eingebauter Funktionen wie `number`, `text`, `round`, `length` oder `sum` für eigene Variablen. Lune erlaubt das ohnehin nicht, und es wäre verwirrend.
- Funktionsnamen beschreiben, was die Funktion tut, zum Beispiel `greet` oder `calculate_total`.

✓
```lune
for count in 1..10
  print count
end

for level in 1..5
  print "Level", level
end

let fruits = ["Apple", "Banana"]
for fruit in fruits
  print fruit
end
```

✗ Einzelne Buchstaben sagen nicht, was sie zählen:

```text
for i in 1..10
  print i
end
```

✗ Ein Name einer eingebauten Funktion:

```text
let text = "Hello"
```

✓
```lune
let message = "Hello"
print message
```

## Ein Weg pro Konzept

### Vergleiche

✓
```lune
let age = 20
print age >= 18
print age == 20
print age != 5
```

### Enthalten

✓
```lune
let fruits = ["Apple", "Banana"]
print "Banana" in fruits
print "Pear" not in fruits
```

### Schleifen

✓
```lune
for count in 1..5
  print count
end

for fruit in ["Apple", "Banana"]
  print fruit
end
```

### Werte verändern

✓
```lune
let score = 0
score += 1
score *= 2
print score
```

Ausgabe:

```text
2
```

### Text mit Werten

✓
```lune
let name = "Sam"
let score = 4
print "Hi {name}, you have {score} points"
```

Ausgabe:

```text
Hi Sam, you have 4 points
```

Die Einsetzung mit `{ }` ist gut lesbar, wenn mehrere Werte in einem Text stehen. Ein einzelnes `+` ist ebenfalls erlaubt.

### Entscheidungen und Auswahl

Verwende `if`, wenn du Bedingungen prüfst, zum Beispiel `score >= 10`. Verwende `match`, wenn du denselben Wert mit mehreren möglichen Werten vergleichst.

✓
```lune
let color = "red"

match color
  when "red" then
    print "Stop"
  when "green", "blue" then
    print "Go"
  else
    print "Unknown color"
end
```

- Schreibe `match`, jedes `when`, `else` und `end` in eine eigene Zeile.
- Rücke die `when`-Zeilen und `else` um 2 Leerzeichen gegenüber `match` ein, den Inhalt jedes Zweigs um weitere 2 Leerzeichen.
- Fasse Werte mit demselben Ablauf in einem `when` zusammen, getrennt durch Komma und Leerzeichen.
- Verwende `match` und `when` in neuem Code nicht als eigene Namen, damit der Code leicht zu lesen bleibt.

## Weitere Empfehlungen

- Schreibe normalerweise eine Anweisung pro Zeile.
- Setze Leerzeichen um Operatoren: `score + 1`, nicht `score+1`.
- Verwende Kommentare mit `#`, um zu erklären, **warum** etwas geschieht.
- Schreibe alle Befehle klein.

[Zurück zur Übersicht](README.md)
