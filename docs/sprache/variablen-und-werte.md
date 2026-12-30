# Variablen und Werte

## Eine Variable erstellen mit let

Eine Variable ist wie eine beschriftete Box, in der du etwas speicherst.

```lune
let score = 10
print score
score = score + 1
print score
```

Ausgabe:

```text
10
11
```

- Mit `let` erstellst du eine neue Variable. Du musst ihr dabei einen Wert geben.
- Ohne `let` änderst du eine Variable, die es schon gibt.
- `score = score + 1` bedeutet: Nimm den bisherigen Wert, rechne 1 dazu und speichere das Ergebnis wieder in `score`. Kürzer geht das mit `score += 1`. Genauso gibt es `-=`, `*=` und `/=`. Siehe [Rechnen und Vergleichen](rechnen-und-vergleichen.md#werte-direkt-verändern).

Eine Variable muss erstellt sein, bevor du sie verwendest. Im selben Bereich kannst du denselben Namen nicht noch einmal mit `let` erstellen.

Du kannst einer bestehenden Variable auch einen Wert einer anderen Art zuweisen:

```lune
let value = 5
value = "Five"
print value
```

Ausgabe:

```text
Five
```

## Regeln für Namen

- Ein Name beginnt mit einem Buchstaben oder einem Unterstrich `_`. Danach sind auch Ziffern erlaubt, zum Beispiel `score1` oder `favorite_food`.
- Namen enthalten keine Leerzeichen.
- Groß- und Kleinschreibung sind verschieden: `score` und `Score` sind zwei verschiedene Namen.
- Namen der eingebauten Funktionen wie `length` oder `random` kannst du nicht für eigene Variablen oder Funktionen verwenden.

Diese Wörter haben eine feste Bedeutung und sind ebenfalls nicht als Namen erlaubt:

`print`, `let`, `if`, `then`, `else`, `end`, `while`, `do`, `repeat`, `times`, `for`, `in`, `by`, `function`, `return`, `true`, `false`, `nothing`, `and`, `or`, `not`, `stop`, `skip`

## Arten von Werten

```lune
let age = 20
let price = 2.5
let temperature = -3
let name = "Sam"
let city = 'Berlin'
let happy = true
let finished = false
let answer = nothing

print age, price, temperature
print name, city
print happy, finished
print answer
```

Ausgabe:

```text
20 2.5 -3
Sam Berlin
true false
nothing
```

| Art | Bedeutung | Beispiele |
| --- | --- | --- |
| Zahl | Ganze Zahl oder Dezimalzahl | `20`, `2.5`, `-3`, `.5` |
| Text | Buchstaben, Wörter oder andere Zeichen | `"Sam"`, `'Berlin'`, `""` |
| Wahrheitswert | `true` bedeutet wahr, `false` bedeutet falsch | `true`, `false` |
| Nichts | Es ist kein Wert vorhanden | `nothing` |
| [Liste](listen.md) | Mehrere Werte in einer festen Reihenfolge | `[1, 2, 3]` |
| [Datensatz](records.md) | Werte unter eigenen Schlüsseln | `{ name: "Sam" }` |
| Bereich | Ganze Zahlen von einem Start bis zu einem Ende | `1..10` |
| [Funktion](funktionen.md) | Wiederverwendbare Anweisungen | `function greet()` |

Dezimalzahlen schreibst du mit einem **Punkt**: `2.5`, nicht `2,5`. `""` und `''` sind leere Texte.

Text kannst du mit doppelten `"..."` oder einfachen `'...'` Anführungszeichen schreiben. Lune versteht außerdem typografische Anführungszeichen wie `“...”` und `„...“`, die Handy-Tastaturen manchmal einfügen.

## Text verbinden

Mit `+` kannst du Texte verbinden. Das fügt kein Leerzeichen ein.

```lune
let name = "Sam"
let age = 20
print "Hello " + name
print "Age: " + age
print 3 + " cats"
print "Happy: " + true
```

Ausgabe:

```text
Hello Sam
Age: 20
3 cats
Happy: true
```

So kannst du Text mit weiterem Text, Zahlen, Wahrheitswerten oder `nothing` verbinden. Für eine Liste wandle sie zuerst mit `text(...)` um. Achtung: Zwei Texte mit Ziffern werden nur aneinandergehängt:

```lune
print "2" + "3"
print 2 + 3
```

Ausgabe:

```text
23
5
```

Wie du Werte zwischen Text und Zahlen umwandelst, steht unter [Eingebaute Funktionen](eingebaute-funktionen.md).

## Einzelne Zeichen eines Textes

Die Position steht in eckigen Klammern. Das erste Zeichen hat die Position **0**.

```lune
let word = "Moon"
print word[0]
print word[length(word) - 1]
print word[-1]
print length(word)
```

Ausgabe:

```text
M
n
n
4
```

Seit Version 0.3 zählen negative Positionen vom Ende: `-1` ist das letzte Zeichen, `-2` das vorletzte. Das gilt auch für [Listen](listen.md).

Einzelne Zeichen eines bestehenden Textes kannst du nicht ändern. Erstelle stattdessen einen neuen Text.

## Wo gibt es eine Variable?

Eine Variable, die du mit `let` innerhalb eines Blocks erstellst, gibt es nur bis zum `end` dieses Blocks. Ein Block ist zum Beispiel ein `if`, eine Schleife oder eine Funktion.

```lune
let total = 0
repeat 3 times
  let points = 2
  total = total + points
end
print total
```

Ausgabe:

```text
6
```

`points` gibt es nach dem `end` nicht mehr. `total` wurde vorher erstellt und kann deshalb verändert und danach verwendet werden. Jeder Durchlauf einer Schleife beginnt mit neuen eigenen Blockvariablen. Die Laufvariable eines `for` gibt es ebenfalls nur innerhalb dieser Schleife.

Wenn du in einem inneren Block mit `let` denselben Namen wie außen verwendest, entsteht eine neue Variable, die die äußere nur innerhalb dieses Blocks verdeckt:

```lune
let color = "Blue"
if true then
  let color = "Red"
  print color
end
print color
```

Ausgabe:

```text
Red
Blue
```

[Zurück zur Übersicht](../README.md)
