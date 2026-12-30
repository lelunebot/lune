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

Diese Schleife passt nur für Listen, die nicht leer sind. Prüfe vorher mit `if`, ob etwas darin steht, oder verwende `while`:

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
