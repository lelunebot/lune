# Eingebaute Funktionen

Lune bringt fertige Funktionen mit. Du kannst sie direkt verwenden. Seit Version 0.7 sind es 43.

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
| `sqrt(wert)` | Gibt die Quadratwurzel einer Zahl zurück |
| `abs(wert)` | Gibt eine Zahl ohne negatives Vorzeichen zurück |
| `floor(wert)` | Rundet eine Zahl ab |
| `ceil(wert)` | Rundet eine Zahl auf |
| `index_of(liste_oder_text, wert)` | Gibt die erste Position eines Wertes zurück oder -1 |
| `insert(liste, position, wert)` | Fügt einen Wert an einer Position in eine Liste ein |
| `shuffle(liste)` | Gibt eine zufällig gemischte Kopie einer Liste zurück |
| `pick(liste)` | Gibt ein zufälliges Element einer Liste zurück |
| `type(wert)` | Gibt die Art eines Wertes zurück |
| `heading(inhalt)` | Fügt der Seite eine Überschrift hinzu |
| `paragraph(inhalt)` | Fügt der Seite einen Absatz hinzu |
| `button(beschriftung, aktion)` | Fügt einen Knopf hinzu, der beim Klicken die Funktion `aktion` aufruft |
| `input(beschriftung)` | Fügt ein Textfeld hinzu und gibt es zurück |
| `value_of(feld)` | Gibt den Text zurück, der gerade im Textfeld steht |
| `clear_page()` | Entfernt alles von der Seite |
| `checkbox(beschriftung)` | Fügt ein Kontrollkästchen hinzu und gibt es zurück |
| `remember(name, wert)` | Speichert einen Wert unter einem Namen, damit er auch beim nächsten Start noch da ist. Siehe [Werte merken](merken.md) |
| `recall(name)` | Gibt den gespeicherten Wert zurück, oder `nothing`, wenn nichts gespeichert ist |
| `forget(name)` | Löscht den gespeicherten Wert unter dem Namen |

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

Start und Ende müssen ganze Zahlen sein. Negative Positionen zählen wie bei Indexen vom Ende: `-1` ist die Position des letzten Elements bzw. Zeichens, `-2` die des vorletzten. Das Ende selbst gehört weiterhin nicht zum Ausschnitt. Liegt eine Position hinter dem Ende, wird das Ende verwendet. Liegt eine negative Position vor dem Anfang, wird der Anfang verwendet. Ist der Start gleich dem Ende oder liegt er dahinter, ist das Ergebnis leer.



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

## sqrt, abs, floor und ceil

```lune
print sqrt(16)
print abs(-5)
print floor(3.7), floor(-3.2)
print ceil(3.2), ceil(-3.7)
```

Ausgabe:

```text
4
5
3 -4
4 -3
```

Alle vier Funktionen brauchen eine Zahl. Bei einem anderen Wert gibt es einen Fehler. Die Quadratwurzel einer negativen Zahl ist ebenfalls ein Fehler:

```lune-error
print sqrt(-4)
```

Fehlermeldung:

```text
Line 1: 'sqrt' can't calculate the square root of a negative number like -4. Use 0 or a positive number.
```

## index_of

```lune
let fruits = ["Apple", "Banana", "Apple"]
print index_of(fruits, "Apple")
print index_of(fruits, "Pear")
print index_of("Moonlight", "light")
```

Ausgabe:

```text
0
-1
4
```

`index_of` gibt die erste Position zurück, beginnend bei 0. Wird nichts gefunden, ist das Ergebnis -1. Listen und Datensätze werden dabei nach ihrem Inhalt verglichen. In einem Text musst du nach Text suchen.

## insert

```lune
let fruits = ["Apple", "Cherry"]
insert(fruits, 1, "Banana")
insert(fruits, -1, "Plum")
print fruits
```

Ausgabe:

```text
["Apple", "Banana", "Plum", "Cherry"]
```

`insert` verändert die Liste selbst und gibt `nothing` zurück. Der neue Wert steht vor dem bisherigen Element an dieser Position, bei -1 also vor dem letzten Element. Die Position muss eine ganze Zahl sein. Ist sie kleiner oder größer als die erlaubten Positionen, gibt es einen Fehler. Um etwas an das Ende anzuhängen, verwende `push`.

## shuffle und pick

```lune
let cards = ["Red", "Green", "Blue"]
let mixed = shuffle(cards)
print cards
print mixed
print pick(cards)
```

Ausgabe:

```text
["Red", "Green", "Blue"]
["Red", "Blue", "Green"]
Green
```

`shuffle` gibt eine zufällig gemischte Kopie zurück. Die ursprüngliche Liste bleibt unverändert. `pick` wählt ein zufälliges Element aus. Beide funktionieren nur mit Listen. `pick` gibt bei einer leeren Liste einen Fehler aus.

## type

```lune
print type(5)
print type("Hello")
print type(true)
print type(nothing)
print type([1, 2])
print type({ name: "Sam" })
print type(length)
```

Ausgabe:

```text
number
text
boolean
nothing
list
record
function
```

`type` gibt die Art eines Wertes als Text zurück: `"number"`, `"text"`, `"boolean"`, `"nothing"`, `"list"`, `"record"`, `"function"`, `"input"` für ein Textfeld oder `"checkbox"` für ein Kontrollkästchen.

## Webseiten

Die Funktionen `heading`, `paragraph`, `button`, `input`, `checkbox`, `value_of` und `clear_page` bauen eine einfache Seite. Sie sind unter [Webseiten](webseiten.md) ausführlich beschrieben.

[Zurück zur Übersicht](../README.md)
