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

## Durch Werte gehen: for … in

`for` geht eine Reihe von Werten der Reihe nach durch. Die Laufvariable bekommt in jedem Durchlauf den nächsten Wert.

```lune
let fruits = ["Apple", "Banana", "Cherry"]

for fruit in fruits
  print fruit
end
```

Ausgabe:

```text
Apple
Banana
Cherry
```

`for` funktioniert mit:

| Werte | Die Laufvariable bekommt … |
| --- | --- |
| Liste | jedes Element |
| Text | jedes Zeichen |
| Datensatz | jeden Schlüssel |
| Bereich | jede Zahl des Bereichs |

```lune
for letter in "Moon"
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

Nach dem Kopf der Schleife darfst du optional `do` schreiben. Die Dokumentation verwendet es dort nicht.

Ist die Liste oder der Text leer, wird der Inhalt der Schleife nicht ausgeführt. Die Laufvariable gibt es nur innerhalb der Schleife.

Eine Liste wird anhand einer Kopie vom Beginn der Schleife durchlaufen. Wenn du die Liste während der Schleife änderst, ändert das nicht, welche Elemente durchlaufen werden.

## Zählen mit einem Bereich

Ein Bereich `start..ende` enthält alle ganzen Zahlen von `start` bis `ende`, einschließlich beider Grenzen.

```lune
for count in 1..5
  print count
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

Start und Ende werden einmal berechnet, bevor die Schleife beginnt. Beide müssen ganze Zahlen sein und dürfen auch negativ sein.

```lune
for number_value in -2..1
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

Ist der Start größer als das Ende, zählt die Schleife rückwärts:

```lune
for countdown in 5..1
  print countdown
end

for countdown in 1..-2
  print countdown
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

Mit `by` gibst du an, wie weit die Schleife bei jedem Durchlauf weiterzählt:

```lune
for even_number in 0..10 by 2
  print even_number
end

for countdown in 10..0 by -3
  print countdown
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
- Das Ende gehört nur dazu, wenn die Schleife genau dort landet. Bei `for even_number in 0..5 by 2` sind die Werte 0, 2 und 4.
- Zeigt die Schrittweite vom Ende weg, zum Beispiel `for count in 1..10 by -1`, läuft die Schleife kein einziges Mal.

In einer `for`-Schleife wird ein Bereich Zahl für Zahl durchlaufen, ohne die ganze Liste zu erzeugen. Deshalb sind auch sehr große Bereiche möglich.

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

Nach der Bedingung steht `do`. Lune prüft die Bedingung vor jedem Durchlauf. Ist sie schon am Anfang `false`, wird der Inhalt gar nicht ausgeführt. Die Bedingung muss `true` oder `false` sein.

Eine `while`-Schleife braucht normalerweise eine Änderung, damit sie irgendwann aufhört. Mit `-=` geht das kurz:

```lune
let count = 3
while count > 0 do
  print count
  count -= 1
end
```

Ausgabe:

```text
3
2
1
```

Wenn eine Schleife nie endet, stoppt Lune das Programm automatisch. Siehe [Aktuelle Grenzen](../grenzen.md).

## In größeren Schritten zählen

```lune
let step_value = 0
while step_value <= 10 do
  print step_value
  step_value += 5
end
```

Ausgabe:

```text
0
5
10
```

Mit `by` geht das auch mit `for`: `for step_value in 0..10 by 5`.

## Schleifen ineinander

```lune
for row in 1..2
  for column in 1..3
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
for count in 1..10
  if count == 4 then
    stop
  end
  print count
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
for count in 1..6
  if count % 2 == 0 then
    skip
  end
  print count
end
```

Ausgabe:

```text
1
3
5
```

`stop` und `skip` funktionieren in jeder Schleife: `repeat`, `for` und `while`.

```lune
let fruits = ["Apple", "Pear", "Banana", "Kiwi"]

for fruit in fruits
  if fruit == "Pear" then
    skip
  end
  if fruit == "Banana" then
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
for row in 1..2
  for column in 1..3
    if column == 2 then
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
