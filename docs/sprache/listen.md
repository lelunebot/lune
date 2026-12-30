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

Die Position muss eine ganze Zahl sein. Negative Positionen zählen seit Version 0.3 vom Ende: `-1` ist das letzte Element, `-2` das vorletzte. Positionen hinter dem Ende oder vor dem Anfang führen zu einem Fehler.

```lune
let fruits = ["Apple", "Banana", "Cherry"]
print fruits[-1]
print fruits[-2]
fruits[-1] = "Cherry pie"
print fruits
```

Ausgabe:

```text
Cherry
Banana
["Apple", "Banana", "Cherry pie"]
```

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

## Ein Element an einer Position einfügen: insert

`insert` fügt einen Wert **vor** der angegebenen Position ein. Die Liste selbst wird verändert.

```lune
let fruits = ["Apple", "Cherry"]
insert(fruits, 1, "Banana")
insert(fruits, -1, "Plum")
print fruits
```

Ausgabe:

```text
["Apple", "Banana", "Plum", "Cherry"]
```

-1 bedeutet: vor dem letzten Element. Die Position muss eine ganze Zahl sein. Mit `length(liste)` kannst du auch am Ende einfügen; dafür ist `push` aber der übliche Weg. Alle anderen Positionen außerhalb der Liste sind ein Fehler.

## Alle Elemente durchgehen

Mit `for` … `in` gehst du alle Elemente einer Liste der Reihe nach durch. Diese Schleife funktioniert auch bei einer leeren Liste:

```lune
let numbers = [4, 8, 15]
let total = 0

for value in numbers
  total = total + value
end

print "Total:", total
```

Ausgabe:

```text
Total: 27
```

Mehr dazu steht unter [Schleifen](schleifen.md#durch-werte-gehen-for--in).

Wenn du die Position brauchst, kannst du über die Positionen zählen:

```lune
let numbers = [4, 8, 15]
let total = 0

for position in 0..length(numbers) - 1
  print position, numbers[position]
  total = total + numbers[position]
end

print "Total:", total
```

Ausgabe:

```text
0 4
1 8
2 15
Total: 27
```

Bei einer leeren Liste ist das Ende `length(numbers) - 1` gleich `-1`. Der Start `0` ist dann größer als das Ende, deshalb zählt die Schleife rückwärts und gibt unerwartete Werte aus. Verwende für Listen, die leer sein können, deshalb `for value in numbers`.

## Prüfen, ob ein Wert enthalten ist: in

```lune
let fruits = ["Apple", "Banana", "Cherry"]
print "Banana" in fruits
print "Pear" in fruits
print "Pear" not in fruits

if "Apple" in fruits then
  print "Found an apple"
end
```

Ausgabe:

```text
true
false
true
Found an apple
```

Der gesuchte Wert steht vor `in`. `in` vergleicht die Werte so wie `==`.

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

## Suchen, mischen und zufällig auswählen

`index_of` gibt die erste Position eines Wertes zurück. Ist der Wert nicht in der Liste, bekommst du -1. `shuffle` gibt eine zufällig gemischte Kopie zurück, und `pick` wählt ein zufälliges Element. Bei einer leeren Liste ist `pick` ein Fehler.

```lune
let colors = ["red", "green", "blue"]
print index_of(colors, "green")
print index_of(colors, "yellow")

let mixed = shuffle(colors)
print colors
print mixed
print pick(colors)
```

Ausgabe:

```text
1
-1
["red", "green", "blue"]
["red", "blue", "green"]
green
```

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

## Eine Liste mit Zahlen erstellen: Bereiche

```lune
print 1..5
print 0..10
print 3..1
```

Ausgabe:

```text
[1, 2, 3, 4, 5]
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
[3, 2, 1]
```

`start..ende` enthält alle ganzen Zahlen von `start` bis `ende`, einschließlich beider Grenzen. Ist der Start größer als das Ende, zählt die Liste rückwärts.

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

Start und Ende müssen ganze Zahlen sein. Negative Positionen zählen wie bei Indexen vom Ende: `-1` ist die Position des letzten Elements bzw. Zeichens, `-2` die des vorletzten. Das Ende selbst gehört weiterhin nicht zum Ausschnitt. Liegt eine Position hinter dem Ende, wird das Ende verwendet. Liegt eine negative Position vor dem Anfang, wird der Anfang verwendet. Ist der Start gleich dem Ende oder liegt er dahinter, ist das Ergebnis leer.

```lune
print slice([10, 20, 30], 1, 99)
```

Ausgabe:

```text
[20, 30]
```

```lune
let numbers = [10, 20, 30, 40]
print slice(numbers, -3, -1)
print slice(numbers, -2, length(numbers))
```

Ausgabe:

```text
[20, 30]
[30, 40]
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
