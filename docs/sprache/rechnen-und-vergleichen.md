# Rechnen und Vergleichen

## Rechnen

| Zeichen | Bedeutung |
| --- | --- |
| `+` | Addieren (oder [Text](variablen-und-werte.md) bzw. [Listen](listen.md) verbinden) |
| `-` | Subtrahieren oder eine negative Zahl schreiben |
| `*` | Multiplizieren |
| `/` | Teilen |
| `%` | Rest beim Teilen |
| `^` | Potenz: `2 ^ 3` ist 8 |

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

`-`, `*`, `/` und `%` funktionieren nur mit Zahlen. Durch 0 kannst du nicht teilen, auch nicht mit `%`. Potenzen rechnest du mit `^`, siehe unten.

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

## Potenzen

`^` rechnet eine Potenz: `2 ^ 10` ist 2 hoch 10, also 1024.

```lune
print 2 ^ 10
print 3 ^ 2 ^ 2
print -2 ^ 2
print 2 ^ -1
```

Ausgabe:

```text
1024
81
-4
0.5
```

- `^` bindet stärker als ein Minuszeichen davor. `-2 ^ 2` ist daher `-(2 ^ 2)`, also `-4`. Mit Klammern `(-2) ^ 2` erhältst du 4.
- Mehrere `^` werden von rechts nach links gerechnet: `3 ^ 2 ^ 2` ist `3 ^ 4`, also 81.
- `^` funktioniert nur mit Zahlen. `0 ^ -1` ist ein Fehler, weil das durch 0 teilen würde.

## Werte direkt verändern

Mit `+=`, `-=`, `*=` und `/=` veränderst du eine Variable, ausgehend von ihrem bisherigen Wert:

```lune
let score = 10
score += 5
print score
score -= 3
print score
score *= 2
print score
score /= 4
print score
```

Ausgabe:

```text
15
12
24
6
```

`score += 5` bedeutet dasselbe wie `score = score + 5`. Das funktioniert auch für Listenelemente wie `items[0] += 1` und für Felder eines Datensatzes wie `person.score += 1`. Bei Text hängt `+=` weiteren Text an.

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

Mit `==` und `!=` kannst du beliebige Werte vergleichen. Zwei Listen oder zwei [Datensätze](records.md) sind gleich, wenn sie denselben Inhalt haben. Werte unterschiedlicher Art sind nicht gleich. Die Zeichen `<`, `<=`, `>` und `>=` vergleichen nur zwei Zahlen oder zwei Texte.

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

### Enthalten: in und not in

Mit `in` prüfst du, ob ein Wert in einer Liste vorkommt, ob ein Text einen Teiltext enthält oder ob ein [Datensatz](records.md) einen Schlüssel hat. `not in` ist die Umkehrung. Das Ergebnis ist `true` oder `false`.

```lune
let fruits = ["Apple", "Banana"]
print "Banana" in fruits
print "Pear" in fruits
print "Pear" not in fruits

print "light" in "Moonlight"
print "sun" in "Moonlight"

let person = { name: "Sam" }
print "name" in person
print "age" in person
```

Ausgabe:

```text
true
false
true
true
false
true
false
```

Der gesuchte Wert steht **vor** `in`. Bei Listen vergleicht Lune die Werte so wie mit `==`. Bei Text achtet `in` auf Groß- und Kleinschreibung.

Schreibe Vergleiche nicht als Kette wie `1 < value < 5`, sondern verbinde zwei einzelne Vergleiche mit `and`.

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

## Bereiche

Mit `..` erstellst du einen Bereich ganzer Zahlen. Beide Grenzen gehören dazu:

```lune
print 1..5
print 5..1
```

Ausgabe:

```text
[1, 2, 3, 4, 5]
[5, 4, 3, 2, 1]
```

Bereiche werden vor allem in [Schleifen](schleifen.md) verwendet.

## Reihenfolge

Von zuerst bis zuletzt berechnet Lune:

1. Werte in Klammern, Funktionsaufrufe, Zugriffe mit `[ ]` und Felder mit `.`
2. `^` (Potenz)
3. Vorzeichen `-` und `+` vor einem einzelnen Wert
4. `*`, `/`, `%`
5. `+`, `-`
6. `..`
7. `<`, `<=`, `>`, `>=`, `in`, `not in`
8. `==`, `!=`
9. `not`
9. `and`
10. `or`

Die vollständige Tabelle mit Assoziativität steht in der [Referenz](../referenz.md#6-operatoren-rangfolge-und-assoziativität). Wenn du unsicher bist, setze Klammern.

[Zurück zur Übersicht](../README.md)
