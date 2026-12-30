# Listen

Eine Liste speichert mehrere Werte in einer bestimmten Reihenfolge. Die Werte stehen in eckigen Klammern und werden durch Kommas getrennt.

## Eine Liste erstellen und lesen

```lune
let fruits = ["Apple", "Banana", "Cherry"]
print fruits[0]
print fruits[1]
print fruits
print length(fruits)
```

Ausgabe:

```text
Apple
Banana
["Apple", "Banana", "Cherry"]
3
```

**Achtung:** Das erste Element hat die Position **0**, nicht 1. Bei drei Elementen ist die letzte Position 2. Allgemein ist die letzte Position `length(liste) - 1`.

Die Position muss eine vorhandene ganze Zahl sein. Negative Positionen und Positionen hinter dem Ende führen zu einem Fehler.

Eine Liste kann leer sein oder verschiedene Arten von Werten enthalten. Nach dem letzten Element ist ein Komma erlaubt.

```lune
let empty = []
let mixed = [1, "Two", true, nothing,]
print empty
print length(empty)
print mixed
```

Ausgabe:

```text
[]
0
[1, "Two", true, nothing]
```

## Elemente ändern, hinzufügen und entfernen

```lune
let fruits = ["Apple", "Banana", "Cherry"]

fruits[1] = "Pear"
push(fruits, "Mango")
print fruits

let removed = pop(fruits)
print removed
print fruits
```

Ausgabe:

```text
["Apple", "Pear", "Cherry", "Mango"]
Mango
["Apple", "Pear", "Cherry"]
```

- Mit `fruits[1] = ...` ersetzt du ein vorhandenes Element.
- `push(liste, wert)` hängt einen Wert ans Ende an und gibt selbst `nothing` zurück.
- `pop(liste)` entfernt das letzte Element und gibt es zurück. Bei einer leeren Liste ist das ein Fehler.

## Alle Elemente durchgehen

```lune
let numbers = [4, 8, 15]
let total = 0

for i from 0 to length(numbers) - 1
  print numbers[i]
  total = total + numbers[i]
end

print "Total:", total
```

Ausgabe:

```text
4
8
15
Total: 27
```

Einfacher geht es seit Version 0.2 mit `for each`. Diese Schleife funktioniert auch bei einer leeren Liste:

```lune
let numbers = [4, 8, 15]
let total = 0

for each value in numbers
  total = total + value
end

print "Total:", total
```

Ausgabe:

```text
Total: 27
```

Mehr dazu steht unter [Schleifen](schleifen.md#jedes-element-durchgehen-for-each).

Die Schleife mit Positionen passt nur für Listen, die nicht leer sind. Prüfe vorher mit `if`, ob etwas darin steht, oder verwende `while`:

```lune
let numbers = []
let i = 0

while i < length(numbers) do
  print numbers[i]
  i = i + 1
end

print "Done"
```

Ausgabe:

```text
Done
```

## Prüfen, ob ein Wert enthalten ist: contains

```lune
let fruits = ["Apple", "Banana", "Cherry"]
print fruits contains "Banana"
print fruits contains "Pear"

if fruits contains "Apple" then
  print "Found an apple"
end
```

Ausgabe:

```text
true
false
Found an apple
```

`contains` vergleicht die Werte so wie `==`.

## Listen umdrehen und sortieren

`reverse` und `sort` geben eine **neue** Liste zurück. Die ursprüngliche Liste bleibt unverändert.

```lune
let numbers = [3, 1, 2]
print reverse(numbers)
print sort(numbers)
print numbers

print sort(["pear", "apple", "fig"])
print reverse(["a", "b", "c"])
```

Ausgabe:

```text
[2, 1, 3]
[1, 2, 3]
[3, 1, 2]
["apple", "fig", "pear"]
["c", "b", "a"]
```

`sort` sortiert Zahlen der Größe nach und Text alphabetisch. Eine Liste, die Zahlen und Text mischt, führt zu einem Fehler.

## Summe, kleinster und größter Wert

```lune
let points = [4, 8, 15]
print sum(points)
print min(points)
print max(points)
```

Ausgabe:

```text
27
4
15
```

Bei einer leeren Liste ergibt `sum([])` den Wert 0. `min([])` und `max([])` führen zu einem Fehler, weil es ohne Elemente keinen kleinsten oder größten Wert gibt.

## Eine Liste mit Zahlen erstellen: range

```lune
print range(1, 5)
print range(0, 10)
```

Ausgabe:

```text
[1, 2, 3, 4, 5]
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

`range(a, b)` enthält alle ganzen Zahlen von `a` bis `b`, einschließlich beider Grenzen. Ist `a` größer als `b`, zählt die Liste rückwärts: `range(3, 1)` ergibt `[3, 2, 1]`.

## Einen Ausschnitt nehmen: slice

```lune
let numbers = [10, 20, 30, 40, 50]
print slice(numbers, 1, 4)
print slice(numbers, 0, 2)
print slice(numbers, 3, 5)
print numbers
```

Ausgabe:

```text
[20, 30, 40]
[10, 20]
[40, 50]
[10, 20, 30, 40, 50]
```

`slice(liste, start, ende)` gibt die Elemente ab Position `start` bis **vor** Position `ende` als neue Liste zurück. Die Positionen beginnen wie immer bei 0.

Start und Ende müssen ganze Zahlen ab 0 sein. Negative Positionen führen zu einem Fehler. Liegt eine Position hinter dem Ende des Textes oder der Liste, wird stattdessen das Ende verwendet. Ist der Start größer als das Ende, ist das Ergebnis leer.

```lune
print slice([10, 20, 30], 1, 99)
```

Ausgabe:

```text
[20, 30]
```

## Teile zu Text verbinden: join

```lune
print join(["red", "green", "blue"], ", ")
print join([1, 2, 3], "-")
```

Ausgabe:

```text
red, green, blue
1-2-3
```

## Listen verbinden und vergleichen

Zwei Listen kannst du mit `+` zu einer neuen Liste verbinden:

```lune
let first = [1, 2]
let second = [3, 4]
let combined = first + second

print combined
print combined == [1, 2, 3, 4]
print first
```

Ausgabe:

```text
[1, 2, 3, 4]
true
[1, 2]
```

## Zwei Namen für dieselbe Liste

Wenn du `let other = fruits` schreibst, zeigen beide Namen auf **dieselbe** Liste. Eine Änderung über einen Namen ist dann auch beim anderen sichtbar. Dasselbe gilt, wenn du eine Liste an eine Funktion übergibst.

```lune
let fruits = ["Apple"]
let other = fruits
push(other, "Banana")

print fruits
print other

let copy = fruits + []
push(copy, "Cherry")
print fruits
print copy
```

Ausgabe:

```text
["Apple", "Banana"]
["Apple", "Banana"]
["Apple", "Banana"]
["Apple", "Banana", "Cherry"]
```

Mit `fruits + []` erstellst du eine einfache Kopie. Enthält die Liste weitere Listen, werden diese inneren Listen weiterhin gemeinsam verwendet.

## Listen in Listen

```lune
let board = [
  ["A", "B"],
  ["C", "D"]
]

print board[0][1]
print board[1][0]
board[1][1] = "Z"
print board
```

Ausgabe:

```text
B
C
[["A", "B"], ["C", "Z"]]
```

[Zurück zur Übersicht](../README.md)
