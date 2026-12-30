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

`for` zählt in Schritten von 1 aufwärts. Start und Ende gehören mit dazu. Beide müssen ganze Zahlen sein und dürfen auch negativ sein.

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

Ist der Start größer als das Ende, meldet Lune einen Fehler. Rückwärts zählen kannst du mit `while`.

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

## In größeren Schritten zählen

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

## Eine Schleife vorzeitig beenden

Die Befehle `break` und `continue` gibt es noch nicht. Verwende bei `while` eine zusätzliche Variable, die festlegt, ob die Schleife weiterläuft:

```lune
let i = 0
let running = true

while running and i < 10 do
  i = i + 1
  if i == 3 then
    running = false
  else
    print i
  end
end
```

Ausgabe:

```text
1
2
```

Innerhalb einer [Funktion](funktionen.md) beendet `return` nicht nur die Schleife, sondern die ganze Funktion.

[Zurück zur Übersicht](../README.md)
