# Entscheidungen

## Wenn etwas zutrifft: if

Mit `if` führst du Code nur aus, wenn eine Bedingung `true` ist. Nach der Bedingung steht `then`, am Ende steht `end`.

```lune
let points = 12

if points >= 10 then
  print "You won!"
end

print "Game over"
```

Ausgabe:

```text
You won!
Game over
```

## Sonst etwas anderes: else

```lune
let raining = false

if raining then
  print "Take an umbrella"
else
  print "Take sunglasses"
end
```

Ausgabe:

```text
Take sunglasses
```

## Mehrere Möglichkeiten: else if

```lune
let temperature = 18

if temperature > 25 then
  print "Hot"
else if temperature > 15 then
  print "Nice"
else
  print "Cold"
end
```

Ausgabe:

```text
Nice
```

Lune prüft die Bedingungen von oben nach unten und führt nur den ersten passenden Teil aus. `else if` und `else` sind optional. Du kannst mehrere `else if` verwenden. Schreibe `else if` jeweils in dieselbe Zeile. Ein einzelnes `else` steht am Schluss. Die ganze Kette bekommt am Ende **ein einziges `end`**.

Wenn keine Bedingung zutrifft und es kein `else` gibt, passiert in diesem Block nichts.

## Bedingungen müssen wahr oder falsch sein

Eine Bedingung muss `true` oder `false` ergeben. Eine Zahl oder ein Text allein reicht nicht.

```lune-error
let count = 3
if count then
  print "There are items"
end
```

Fehlermeldung:

```text
Line 2: A condition must be true or false, but got a number. Try a comparison like score > 0.
```

So ist es richtig:

```lune
let count = 3
if count > 0 then
  print "There are items"
end
```

Ausgabe:

```text
There are items
```

Bedingungen vergleichen Werte mit den Zeichen `==`, `!=`, `<`, `>`, `<=` und `>=`. Mit `in` prüfst du, ob etwas in einer Liste oder einem Text vorkommt:

```lune
let fruits = ["Apple", "Banana"]

if "Banana" in fruits then
  print "We have bananas"
end

if "sun" in "Moonlight" then
  print "Sunny"
else
  print "Not sunny"
end
```

Ausgabe:

```text
We have bananas
Not sunny
```

Alle Vergleiche stehen unter [Rechnen und Vergleichen](rechnen-und-vergleichen.md).

Mit `and`, `or` und `not` kombinierst du mehrere Bedingungen. Siehe [Rechnen und Vergleichen](rechnen-und-vergleichen.md).

## Entscheidungen ineinander

```lune
let has_ticket = true
let age = 15

if has_ticket then
  if age >= 18 then
    print "Welcome"
  else
    print "Welcome, young visitor"
  end
else
  print "You need a ticket"
end
```

Ausgabe:

```text
Welcome, young visitor
```

Jede innere Entscheidung braucht ihr eigenes `end`. Variablen, die du mit `let` in einem Zweig erstellst, gibt es nur in diesem Zweig. Wenn du einen Wert danach brauchst, erstelle die Variable vor dem `if`:

```lune
let message = "Try again"
let score = 80

if score >= 50 then
  message = "Passed"
end

print message
```

Ausgabe:

```text
Passed
```

## Einen Wert mit mehreren Möglichkeiten vergleichen

Wenn du denselben Wert mit mehreren Möglichkeiten vergleichst, verwende [Auswählen mit match](match.md).

[Zurück zur Übersicht](../README.md)
