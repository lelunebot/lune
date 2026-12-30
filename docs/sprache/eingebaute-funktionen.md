# Eingebaute Funktionen

Lune bringt fertige Funktionen mit. Du kannst sie direkt verwenden. Seit Version 0.3 sind es 24.

| Funktion | Was sie tut |
| --- | --- |
| `length(wert)` | Gibt die Anzahl der Elemente einer Liste, der Zeichen eines Textes oder der Felder eines Datensatzes zurück |
| `push(liste, wert)` | Hängt einen Wert an eine Liste an |
| `pop(liste)` | Entfernt das letzte Element einer Liste und gibt es zurück |
| `random(min, max)` | Gibt eine zufällige ganze Zahl zwischen `min` und `max` zurück |
| `round(zahl)` oder `round(zahl, stellen)` | Rundet eine Zahl |
| `text(wert)` | Wandelt einen Wert in Text um |
| `number(wert)` | Wandelt Text in eine Zahl um |
| `ask(frage)` oder `ask()` | Fragt die Person, die das Programm benutzt, nach einer Eingabe |
| `uppercase(text)` | Wandelt alle Buchstaben in Großbuchstaben um |
| `lowercase(text)` | Wandelt alle Buchstaben in Kleinbuchstaben um |
| `trim(text)` | Entfernt Leerzeichen am Anfang und am Ende |
| `split(text)` oder `split(text, trenner)` | Zerlegt einen Text in eine Liste von Teilen |
| `join(liste)` oder `join(liste, trenner)` | Verbindet die Elemente einer Liste zu einem Text |
| `replace(text, alt, neu)` | Ersetzt alle Vorkommen eines Teiltextes |
| `reverse(liste)` oder `reverse(text)` | Gibt eine umgedrehte Kopie zurück |
| `sort(liste)` | Gibt eine sortierte Kopie einer Liste zurück |
| `range(start, ende)` | Erstellt die Liste der ganzen Zahlen von `start` bis `ende` (empfohlen ist `start..ende`) |
| `keys(datensatz)` | Gibt die Schlüssel eines Datensatzes als Liste zurück |
| `values(datensatz)` | Gibt die Werte eines Datensatzes als Liste zurück |
| `remove(datensatz, schlüssel)` | Entfernt ein Feld aus einem Datensatz |
| `sum(liste)` | Addiert alle Zahlen einer Liste |
| `min(liste)` | Gibt die kleinste Zahl einer Liste zurück |
| `max(liste)` | Gibt die größte Zahl einer Liste zurück |
| `slice(liste, start, ende)` oder `slice(text, start, ende)` | Gibt einen Ausschnitt als neue Liste bzw. neuen Text zurück |

Die Funktionen für Text sind ausführlich unter [Text bearbeiten](text.md) beschrieben, die für Listen unter [Listen](listen.md).

## length

```lune
print length("Hello")
print length("")
print length([10, 20, 30])
print length("🌙")
```

Ausgabe:

```text
5
0
3
1
```

`length` funktioniert mit Text, Listen und [Datensätzen](records.md).

## push und pop

```lune
let items = ["A", "B"]
push(items, "C")
print items

let last = pop(items)
print last
print items
```

Ausgabe:

```text
["A", "B", "C"]
C
["A", "B"]
```

Beide Funktionen ändern die übergebene Liste. `push` gibt `nothing` zurück. `pop` erzeugt bei einer leeren Liste einen Fehler.

## random

```lune
let dice = random(1, 6)
print dice >= 1 and dice <= 6
print random(4, 4)
```

Ausgabe:

```text
true
4
```

Beide Grenzen sind ganze Zahlen und können selbst als Ergebnis vorkommen. Die erste Zahl darf nicht größer als die zweite sein. Bei jedem Aufruf kann ein anderes Ergebnis entstehen.

## round

```lune
print round(3.7)
print round(3.1415, 2)
print round(2.5)
print round(-2.5)
print round(8, 2)
```

Ausgabe:

```text
4
3.14
3
-3
8
```

Ohne zweiten Wert rundet `round` auf eine ganze Zahl. Mit dem zweiten Wert bestimmst du die Anzahl der Nachkommastellen: eine ganze Zahl von 0 bis 10. Genau halbe Werte werden von null weg gerundet, zum Beispiel `2.5` zu `3` und `-2.5` zu `-3`. Die Ausgabe zeigt keine überflüssigen Nullen am Ende.

## text

```lune
let amount = 42
print text(amount)
print length(text(amount))
print "List: " + text([1, 2])
print text(true), text(nothing)
```

Ausgabe:

```text
42
2
List: [1, 2]
true nothing
```

`text` wandelt einen beliebigen Wert in den Text um, den `print` für diesen Wert anzeigen würde.

## number

```lune
print number("42") + 1
print number(" -3.5 ")
print number(7)
```

Ausgabe:

```text
43
-3.5
7
```

`number` erkennt Ziffern mit optionalem Vorzeichen und Dezimalpunkt. Leerzeichen am Anfang und Ende werden ignoriert. Eine Zahl gibt die Funktion unverändert zurück. Lässt sich der Text nicht umwandeln, entsteht ein Fehler:

```lune-error
print number("hello")
```

Fehlermeldung:

```text
Line 1: I can't turn "hello" into a number. Use digits and a decimal point, like "3.5".
```

## ask

In der Spielwiese öffnet `ask` ein Eingabefenster des Browsers.

```lune
let name = ask("What is your name?")
print "Hello,", name
```

`ask` liefert immer **Text**. Willst du mit der Antwort rechnen, wandle sie mit `number(...)` um. Wenn die Person die Eingabe abbricht, ist das Ergebnis `nothing`. Mit `ask()` ohne Angabe erscheint ein Eingabefenster ohne Fragetext.

```lune
let answer = ask("How old are you?")
if answer == nothing then
  print "Cancelled"
else
  print "Next year:", number(answer) + 1
end
```

Die Zeit, die du zum Eintippen einer Antwort brauchst, zählt nicht zum Zeitlimit des Programms.

Wenn du Lune direkt mit Node.js verwendest, musst du selbst eine Eingabefunktion übergeben. Siehe die [Startseite](../../README.md#development).

## uppercase und lowercase

```lune
print uppercase("Hello")
print lowercase("Hello")
```

Ausgabe:

```text
HELLO
hello
```

## trim

```lune
print "[" + trim("  Moon  ") + "]"
```

Ausgabe:

```text
[Moon]
```

## split und join

```lune
print split("red green blue")
print split("a,b,c", ",")
print join(["a", "b", "c"], "-")
print join(["a", "b", "c"])
```

Ausgabe:

```text
["red", "green", "blue"]
["a", "b", "c"]
a-b-c
abc
```

Ohne Trennzeichen trennt `split` an Leerzeichen, Tabulatoren und Zeilenumbrüchen. `split(text, "")` zerlegt den Text in einzelne Zeichen. `join` verbindet ohne angegebenes Trennzeichen die Elemente direkt miteinander.

## replace

```lune
print replace("banana", "a", "o")
```

Ausgabe:

```text
bonono
```

`replace` ersetzt **alle** Vorkommen. Der gesuchte Text darf nicht leer sein, sonst meldet Lune einen Fehler.

## reverse

```lune
print reverse("Moon")
print reverse([1, 2, 3])
```

Ausgabe:

```text
nooM
[3, 2, 1]
```

`reverse` gibt eine neue Liste bzw. einen neuen Text zurück. Das Original bleibt unverändert.

## sort

```lune
print sort([3, 1, 2])
print sort(["pear", "apple", "fig"])
```

Ausgabe:

```text
[1, 2, 3]
["apple", "fig", "pear"]
```

Zahlen werden der Größe nach sortiert, Text alphabetisch. `sort` gibt eine neue Liste zurück. Eine Liste, die Zahlen und Text mischt, führt zu einem Fehler.

## range

```lune
print range(1, 5)
print range(3, 1)
```

Ausgabe:

```text
[1, 2, 3, 4, 5]
[3, 2, 1]
```

Start und Ende gehören dazu. Ist der Start größer als das Ende, zählt die Liste rückwärts. Empfohlen ist die Schreibweise `start..ende`, zum Beispiel `1..5`. Siehe [Listen](listen.md#eine-liste-mit-zahlen-erstellen-bereiche).

## sum, min und max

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

Diese Funktionen brauchen eine Liste mit Zahlen. Bei einer leeren Liste ergibt `sum([])` den Wert 0. `min([])` und `max([])` führen zu einem Fehler, weil es ohne Elemente keinen kleinsten oder größten Wert gibt.

## slice

```lune
print slice([10, 20, 30, 40], 1, 3)
print slice("Moonlight", 0, 4)
```

Ausgabe:

```text
[20, 30]
Moon
```

Die Position `start` gehört dazu, die Position `ende` nicht. Gezählt wird ab 0.

Start und Ende müssen ganze Zahlen ab 0 sein. Negative Positionen führen zu einem Fehler. Liegt eine Position hinter dem Ende des Textes oder der Liste, wird stattdessen das Ende verwendet. Ist der Start größer als das Ende, ist das Ergebnis leer.



## keys, values und remove

```lune
let person = { name: "Sam", score: 7 }
print keys(person)
print values(person)
remove(person, "score")
print person
```

Ausgabe:

```text
["name", "score"]
["Sam", 7]
{ name: "Sam" }
```

Mehr dazu steht unter [Datensätze](records.md).

[Zurück zur Übersicht](../README.md)
