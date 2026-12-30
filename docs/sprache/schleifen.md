# Schleifen

Mit einer Schleife wiederholst du Code. Jede Schleife endet mit `end`.

## Eine feste Anzahl: repeat

```lune
repeat 3 times
  print "Hello"
end
```

Ausgabe:

```text
Hello
Hello
Hello
```

Die Anzahl muss eine ganze Zahl sein, die 0 oder größer ist. Bei `0` wird der Inhalt nicht ausgeführt. Du kannst auch eine Variable oder eine Rechnung verwenden.

## Zählen mit for

```lune
for i from 1 to 5
  print i
end
```

Ausgabe:

```text
1
2
3
4
5
```

`for` zählt in Schritten von 1. Start und Ende gehören mit dazu. Beide müssen ganze Zahlen sein und dürfen auch negativ sein.

Start und Ende werden einmal berechnet, bevor die Schleife beginnt. Die Zählvariable, hier `i`, gibt es nur innerhalb der Schleife.

```lune
for number_value from -2 to 1
  print number_value, "->", number_value * 2
end
```

Ausgabe:

```text
-2 -> -4
-1 -> -2
0 -> 0
1 -> 2
```

### Rückwärts zählen

Ist der Start größer als das Ende, zählt `for` seit Version 0.2 rückwärts, also in Schritten von -1:

```lune
for i from 5 to 1
  print i
end

for i from 1 to -2
  print i
end
```

Ausgabe:

```text
5
4
3
2
1
1
0
-1
-2
```

### Andere Schrittweite: by

Mit `by` gibst du an, wie weit `for` bei jedem Durchlauf weiterzählt:

```lune
for i from 0 to 10 by 2
  print i
end

for i from 10 to 0 by -3
  print i
end
```

Ausgabe:

```text
0
2
4
6
8
10
10
7
4
1
```

- Ein positives `by` zählt aufwärts, ein negatives `by` zählt abwärts.
- Die Schrittweite muss eine ganze Zahl sein. `by 0` ist ein Fehler, weil die Schleife sonst nie weiterkäme.
- Das Ende gehört nur dazu, wenn die Schleife genau dort landet. Bei `for i from 0 to 5 by 2` sind die Werte 0, 2 und 4.
- Zeigt die Schrittweite vom Ende weg, zum Beispiel `for i from 1 to 10 by -1`, läuft die Schleife kein einziges Mal.

`by` ist ein reserviertes Wort und kann nicht als Variablenname verwendet werden.

## Wiederholen, solange etwas zutrifft: while

```lune
let count = 3
while count > 0 do
  print count
  count = count - 1
end
print "Go!"
```

Ausgabe:

```text
3
2
1
Go!
```

Lune prüft die Bedingung vor jedem Durchlauf. Ist sie schon am Anfang `false`, wird der Inhalt gar nicht ausgeführt. Die Bedingung muss `true` oder `false` sein.

Eine `while`-Schleife braucht normalerweise eine Änderung, damit sie irgendwann aufhört. Wenn eine Schleife nie endet, stoppt Lune das Programm automatisch. Siehe [Aktuelle Grenzen](../grenzen.md).

## Jedes Element durchgehen: for each

Mit `for each` gehst du alle Elemente einer Liste der Reihe nach durch, ohne über Positionen zu zählen:

```lune
let fruits = ["Apple", "Banana", "Cherry"]

for each fruit in fruits
  print fruit
end
```

Ausgabe:

```text
Apple
Banana
Cherry
```

`fruit` ist die Laufvariable. Sie bekommt in jedem Durchlauf das nächste Element. Nach dem Kopf der Schleife darfst du optional `do` schreiben, genau wie bei `while`:

```lune
for each fruit in ["Apple", "Banana"] do
  print fruit
end
```

`for each` funktioniert auch mit Text. Dann bekommt die Laufvariable nacheinander jedes Zeichen:

```lune
for each letter in "Moon"
  print letter
end
```

Ausgabe:

```text
M
o
o
n
```

Ist die Liste oder der Text leer, wird der Inhalt der Schleife nicht ausgeführt. Die Laufvariable gibt es nur innerhalb der Schleife.

`for each` merkt sich zu Beginn eine Kopie der Liste. Wenn du die Liste während der Schleife änderst, ändert das nichts daran, welche Elemente die Schleife durchläuft:

```lune
let numbers = [1, 2]
for each value in numbers
  push(numbers, 3)
  print value
end
print numbers
```

Ausgabe:

```text
1
2
[1, 2, 3, 3]
```

## In größeren Schritten zählen

Mit `by` geht das direkt mit `for` (siehe oben). Mit `while` sieht es so aus:

```lune
let n = 0
while n <= 10 do
  print n
  n = n + 5
end
```

Ausgabe:

```text
0
5
10
```
## Schleifen ineinander

```lune
for row from 1 to 2
  for column from 1 to 3
    print "Row", row, "Column", column
  end
end
```

Ausgabe:

```text
Row 1 Column 1
Row 1 Column 2
Row 1 Column 3
Row 2 Column 1
Row 2 Column 2
Row 2 Column 3
```

## Eine Schleife vorzeitig beenden: stop

`stop` beendet die Schleife sofort. Das Programm macht danach hinter dem `end` der Schleife weiter:

```lune
for i from 1 to 10
  if i is 4 then
    stop
  end
  print i
end
print "Done"
```

Ausgabe:

```text
1
2
3
Done
```

## Einen Durchlauf überspringen: skip

`skip` überspringt den Rest des aktuellen Durchlaufs und macht mit dem nächsten Durchlauf weiter:

```lune
for i from 1 to 6
  if i % 2 is 0 then
    skip
  end
  print i
end
```

Ausgabe:

```text
1
3
5
```

`stop` und `skip` funktionieren in jeder Schleife: `repeat`, `for`, `for each` und `while`.

```lune
let fruits = ["Apple", "Pear", "Banana", "Kiwi"]

for each fruit in fruits
  if fruit is "Pear" then
    skip
  end
  if fruit is "Banana" then
    stop
  end
  print fruit
end
```

Ausgabe:

```text
Apple
```

Liegen Schleifen ineinander, wirken `stop` und `skip` nur auf die **innerste** Schleife, in der sie stehen:

```lune
for row from 1 to 2
  for column from 1 to 3
    if column is 2 then
      stop
    end
    print row, column
  end
end
```

Ausgabe:

```text
1 1
2 1
```

Außerhalb einer Schleife sind `stop` und `skip` ein Fehler:

```lune-error
print "Hello"
stop
```

Fehlermeldung:

```text
Line 2: 'stop' can only be used inside a loop.
```

Innerhalb einer [Funktion](funktionen.md) beendet `return` nicht nur die Schleife, sondern die ganze Funktion.

Eine Funktion kann mit `stop` oder `skip` nicht die Schleife verlassen, in der die Funktion geschrieben wurde oder aufgerufen wird. Das Folgende ist deshalb ein Fehler:

```lune-error
repeat 2 times
  function leave()
    stop
  end
end
```

Fehlermeldung:

```text
Line 3: 'stop' can only be used inside a loop.
```

Innerhalb einer Funktion darfst du `stop` und `skip` nur in Schleifen verwenden, die selbst in dieser Funktion stehen.

[Zurück zur Übersicht](../README.md)
