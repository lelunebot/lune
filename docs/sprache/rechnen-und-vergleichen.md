# Rechnen und Vergleichen

## Rechnen

| Zeichen | Bedeutung |
| --- | --- |
| `+` | Addieren (oder [Text](variablen-und-werte.md) bzw. [Listen](listen.md) verbinden) |
| `-` | Subtrahieren oder eine negative Zahl schreiben |
| `*` | Multiplizieren |
| `/` | Teilen |
| `%` | Rest beim Teilen |

```lune
print 8 + 2
print 8 - 2
print 8 * 2
print 7 / 2
print 8 % 3
print 2 + 3 * 4
print (2 + 3) * 4
print -7 % 3
```

Ausgabe:

```text
10
6
16
3.5
2
14
20
-1
```

Punktrechnung kommt vor Strichrechnung. Mit Klammern bestimmst du selbst, was zuerst gerechnet wird.

`-`, `*`, `/` und `%` funktionieren nur mit Zahlen. Durch 0 kannst du nicht teilen, auch nicht mit `%`. Einen eigenen Operator für Potenzen gibt es nicht; mehrfache Multiplikation geht mit `*` oder einer [Schleife](schleifen.md).

Einige Dezimalzahlen werden intern nicht ganz exakt gespeichert. Das ist in vielen Programmiersprachen so. Mit `round` kannst du das Ergebnis runden:

```lune
print 0.1 + 0.2
print round(0.1 + 0.2, 2)
```

Ausgabe:

```text
0.30000000000000004
0.3
```

## Vergleichen

Ein Vergleich ergibt immer `true` oder `false`.

```lune
print 5 == 5
print 5 != 3
print 5 < 3
print 5 <= 5
print 5 > 3
print 5 >= 5
```

Ausgabe:

```text
true
true
false
true
true
true
```

| Schreibweise | Bedeutung |
| --- | --- |
| `==` | gleich |
| `!=` | ungleich |
| `<` | kleiner |
| `<=` | kleiner oder gleich |
| `>` | größer |
| `>=` | größer oder gleich |

**Ein** Gleichheitszeichen `=` speichert einen Wert. **Zwei** Gleichheitszeichen `==` vergleichen zwei Werte.

Mit `==` und `!=` kannst du beliebige Werte vergleichen. Zwei Listen sind gleich, wenn sie dieselben Werte in derselben Reihenfolge enthalten. Werte unterschiedlicher Art sind nicht gleich. Die Zeichen `<`, `<=`, `>` und `>=` vergleichen nur zwei Zahlen oder zwei Texte.

```lune
print "Sam" == "Sam"
print "Sam" == "sam"
print 5 == "5"
print [1, 2] == [1, 2]
print "apple" < "banana"
```

Ausgabe:

```text
true
false
false
true
true
```

### Vergleiche mit Wörtern

Seit Version 0.2 kannst du Vergleiche auch mit englischen Wörtern schreiben. Das ist besonders praktisch auf dem Handy, wo die Zeichen `<`, `>` und `=` schwerer zu finden sind.

| Mit Wörtern | Mit Zeichen | Bedeutung |
| --- | --- | --- |
| `a is b` | `a == b` | gleich |
| `a is not b` | `a != b` | ungleich |
| `a is less than b` | `a < b` | kleiner |
| `a is at most b` | `a <= b` | kleiner oder gleich |
| `a is greater than b` | `a > b` | größer |
| `a is at least b` | `a >= b` | größer oder gleich |

```lune
print 5 is 5
print 5 is not 3
print 5 is less than 3
print 5 is at most 5
print 5 is greater than 3
print 5 is at least 5
```

Ausgabe:

```text
true
true
false
true
true
true
```

Beide Schreibweisen bedeuten genau dasselbe und folgen denselben Regeln. Du kannst sie überall verwenden, wo ein Vergleich erlaubt ist, zum Beispiel in `if`, `while` oder zusammen mit `and`, `or` und `not`:

```lune
let age = 20

if age is at least 18 then
  print "Adult"
end

let count = 3
while count is greater than 0 do
  print count
  count = count - 1
end

print age is at least 18 and age is less than 30
```

Ausgabe:

```text
Adult
3
2
1
true
```

Die Wörter `is`, `greater`, `less`, `than`, `least` und `most` sind seit Version 0.2 reserviert und können nicht als Variablennamen verwendet werden.

### Enthalten: contains

Mit `contains` prüfst du, ob eine Liste einen Wert oder ein Text einen Teiltext enthält. Das Ergebnis ist `true` oder `false`.

```lune
let fruits = ["Apple", "Banana"]
print fruits contains "Banana"
print fruits contains "Pear"

print "Moonlight" contains "light"
print "Moonlight" contains "sun"
```

Ausgabe:

```text
true
false
true
false
```

Bei Listen vergleicht Lune die Werte so wie mit `==`. Bei Text achtet `contains` auf Groß- und Kleinschreibung. Mehr dazu steht unter [Listen](listen.md) und [Text bearbeiten](text.md).

Schreibe Vergleiche nicht als Kette wie `1 < x < 5`, sondern verbinde zwei einzelne Vergleiche mit `and`.

## Bedingungen kombinieren

- `and`: wahr, wenn **beide** Seiten wahr sind.
- `or`: wahr, wenn **mindestens eine** Seite wahr ist.
- `not`: dreht wahr und falsch um.

```lune
let age = 20
print age >= 18 and age < 30
print age < 10 or age > 18
print not (age == 20)
```

Ausgabe:

```text
true
true
false
```

Diese Operatoren brauchen echte Wahrheitswerte. `1 and true` ist deshalb ein Fehler.

Lune prüft die rechte Seite nicht mehr, wenn das Ergebnis schon feststeht: Bei `and` geschieht das, wenn links `false` steht, bei `or`, wenn links `true` steht.

```lune
let items = []
print length(items) > 0 and items[0] == "Apple"
```

Ausgabe:

```text
false
```

## Reihenfolge

Von zuerst bis zuletzt berechnet Lune:

1. Werte in Klammern, Funktionsaufrufe und Zugriffe mit `[ ]`
2. Vorzeichen `-` und `+` vor einem einzelnen Wert
3. `*`, `/`, `%`
4. `+`, `-`
5. `<`, `<=`, `>`, `>=` und die Wortvergleiche wie `is greater than` sowie `contains`
6. `==`, `!=` und die Wortvergleiche `is` und `is not`
7. `not`
8. `and`
9. `or`

Wenn du unsicher bist, setze Klammern.

[Zurück zur Übersicht](../README.md)
