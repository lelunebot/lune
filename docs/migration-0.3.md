# Umstieg von Lune 0.2 auf 0.3

**Stand: Lune v0.3.0**

Version 0.3 führt das [Lune-Sprachsystem](sprachsystem.md) ein: Zeichen zum Rechnen, Vergleichen und für Daten, Wörter für den Ablauf und für Blöcke. Einige Schreibweisen aus Version 0.2 wurden dafür entfernt. Diese Seite zeigt nur für den Umstieg, wie alte Schreibweisen ersetzt werden. Auf allen anderen Seiten steht ausschließlich die neue Schreibweise.

Wenn ein Programm aus Version 0.2 eine entfernte Schreibweise verwendet, meldet Lune einen Fehler mit Zeilennummer und nennt die neue Schreibweise.

## Übersicht

| Version 0.2 | Version 0.3 |
| --- | --- |
| `score is 10` | `score == 10` |
| `score is not 10` | `score != 10` |
| `score is greater than 10` | `score > 10` |
| `score is less than 10` | `score < 10` |
| `score is at least 10` | `score >= 10` |
| `score is at most 10` | `score <= 10` |
| `fruits contains "Apple"` | `"Apple" in fruits` |
| `for each fruit in fruits` | `for fruit in fruits` |
| `for count from 1 to 10` | `for count in 1..10` |
| `for count from 10 to 1` | `for count in 10..1` |
| `for count from 0 to 10 by 2` | `for count in 0..10 by 2` |
| `range(1, 10)` | `1..10` |
| `score = score + 1` | `score += 1` (die lange Form funktioniert weiterhin) |
| `"Hi " + name + "!"` | `"Hi {name}!"` (die lange Form funktioniert weiterhin) |

`then` nach `if` und `else if` sowie `do` nach `while` bleiben wie in Version 0.2.

## Vergleiche

```lune
let age = 20
print age >= 18
print age == 20
print age != 21
print age > 10
print age < 30
print age <= 20
```

Ausgabe:

```text
true
true
true
true
true
true
```

## Enthalten

Der Wert, nach dem du suchst, steht jetzt **vor** `in`, die Liste oder der Text dahinter:

```lune
let fruits = ["Apple", "Banana"]
print "Banana" in fruits
print "an" in "Banana"
```

Ausgabe:

```text
true
true
```

## Schleifen

```lune
let fruits = ["Apple", "Banana"]
for fruit in fruits
  print fruit
end

for count in 1..3
  print count
end

for countdown in 3..1
  print countdown
end

for even_number in 0..6 by 2
  print even_number
end
```

Ausgabe:

```text
Apple
Banana
1
2
3
3
2
1
0
2
4
6
```

## Namen, die wieder frei sind

`each`, `from`, `to`, `is`, `greater`, `less`, `than`, `least`, `most` und `contains` sind keine reservierten Wörter mehr und können wieder als Namen verwendet werden.

## Was gleich bleibt

- `then` und `do`
- `stop` und `skip`
- `repeat`, `while`, `if`, `else if`, `else` und `end`
- Listen, alle bisherigen eingebauten Funktionen und `print` mit Kommas
- `range(start, finish)` funktioniert weiterhin; empfohlen ist `start..finish`

[Zurück zur Übersicht](README.md)
