# Eingebaute Funktionen

Lune bringt acht fertige Funktionen mit. Du kannst sie direkt verwenden.

| Funktion | Was sie tut |
| --- | --- |
| `length(wert)` | Gibt die Anzahl der Elemente einer Liste oder der Zeichen eines Textes zurück |
| `push(liste, wert)` | Hängt einen Wert an eine Liste an |
| `pop(liste)` | Entfernt das letzte Element einer Liste und gibt es zurück |
| `random(min, max)` | Gibt eine zufällige ganze Zahl zwischen `min` und `max` zurück |
| `round(zahl)` oder `round(zahl, stellen)` | Rundet eine Zahl |
| `text(wert)` | Wandelt einen Wert in Text um |
| `number(wert)` | Wandelt Text in eine Zahl um |
| `ask(frage)` oder `ask()` | Fragt die Person, die das Programm benutzt, nach einer Eingabe |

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

`length` funktioniert nur mit Text und Listen.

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

[Zurück zur Übersicht](../README.md)
