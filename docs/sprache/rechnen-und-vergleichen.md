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
5. `<`, `<=`, `>`, `>=`
6. `==`, `!=`
7. `not`
8. `and`
9. `or`

Wenn du unsicher bist, setze Klammern.

[Zurück zur Übersicht](../README.md)
