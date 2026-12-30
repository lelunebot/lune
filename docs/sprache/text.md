# Text bearbeiten

Text steht in Lune in Anführungszeichen. Wie du Text speicherst, verbindest und einzelne Zeichen liest, steht unter [Variablen und Werte](variablen-und-werte.md). Diese Seite zeigt die Werkzeuge, mit denen du Text umwandeln, zerlegen und durchsuchen kannst.

Die meisten dieser Funktionen geben einen **neuen** Text zurück. Der ursprüngliche Text bleibt unverändert.

## Werte in Text einsetzen

In einem Text kannst du einen Wert in geschweifte Klammern schreiben. Lune setzt dort den Wert ein:

```lune
let name = "Sam"
let score = 4
print "Hi {name}, you have {score} points"
print "Next year you are {score + 1}"
```

Ausgabe:

```text
Hi Sam, you have 4 points
Next year you are 5
```

Innerhalb von `{ }` darf jeder Ausdruck stehen, zum Beispiel eine Rechnung oder ein Funktionsaufruf. Wenn du eine geschweifte Klammer selbst ausgeben möchtest, schreibe sie doppelt: `{{` oder `}}`. Das funktioniert mit doppelten und einfachen Anführungszeichen.

```lune
print "Braces look like {{ this }}"
```

Ausgabe:

```text
Braces look like { this }
```

## Groß- und Kleinschreibung: uppercase und lowercase

```lune
let name = "Lune"
print uppercase(name)
print lowercase(name)
print name
```

Ausgabe:

```text
LUNE
lune
Lune
```

Das ist praktisch, um Eingaben zu vergleichen, ohne auf Groß- und Kleinschreibung zu achten:

```lune
let answer = "YES"
if lowercase(answer) == "yes" then
  print "Great!"
end
```

Ausgabe:

```text
Great!
```

## Leerzeichen am Rand entfernen: trim

```lune
let typed = "  Sam  "
print "[" + typed + "]"
print "[" + trim(typed) + "]"
```

Ausgabe:

```text
[  Sam  ]
[Sam]
```

`trim` entfernt Leerzeichen am Anfang und am Ende, aber nicht innerhalb des Textes.

## Text zerlegen: split

`split` zerlegt einen Text in eine Liste von Teilen.

```lune
print split("red green blue")
print split("apple,banana,cherry", ",")
print split("one::two", "::")
```

Ausgabe:

```text
["red", "green", "blue"]
["apple", "banana", "cherry"]
["one", "two"]
```

Ohne zweites Argument trennt `split` an Leerzeichen. Mit dem zweiten Argument gibst du das Trennzeichen selbst an. Dabei zählen auch Tabulatoren und Zeilenumbrüche als Trennung. Mehrere davon hintereinander, am Anfang oder am Ende werden ignoriert. Mit einem leeren Trennzeichen `""` wird der Text in einzelne Zeichen zerlegt:

```lune
print split("Moon", "")
```

Ausgabe:

```text
["M", "o", "o", "n"]
```

Danach kannst du die Teile wie jede andere [Liste](listen.md) verwenden:

```lune
let words = split("I like the moon")
print length(words)
for word in words
  print uppercase(word)
end
```

Ausgabe:

```text
4
I
LIKE
THE
MOON
```

## Teile verbinden: join

`join` ist das Gegenstück zu `split`: Es verbindet die Elemente einer Liste zu einem Text.

```lune
let words = ["I", "like", "the", "moon"]
print join(words, " ")
print join(words)
print join([1, 2, 3], " + ")
```

Ausgabe:

```text
I like the moon
Ilikethemoon
1 + 2 + 3
```

Ohne zweites Argument werden die Elemente direkt aneinandergehängt.

## Teiltext ersetzen: replace

```lune
print replace("banana", "a", "o")
print replace("good morning", "morning", "evening")
print replace("a b c", " ", "")
```

Ausgabe:

```text
bonono
good evening
abc
```

`replace(text, alt, neu)` ersetzt **alle** Vorkommen von `alt` durch `neu`. Mit einem leeren Text `""` als Ersatz entfernst du den Teiltext. Der gesuchte Text `alt` darf dagegen nicht leer sein, sonst meldet Lune einen Fehler.

## Text umdrehen: reverse

```lune
print reverse("Moon")
print reverse("Lagerregal")
```

Ausgabe:

```text
nooM
lagerregaL
```

`reverse` funktioniert auch mit [Listen](listen.md).

## Einen Ausschnitt nehmen: slice

```lune
let word = "Moonlight"
print slice(word, 0, 4)
print slice(word, 4, 9)
print slice(word, 4, length(word))
```

Ausgabe:

```text
Moon
light
light
```

`slice(text, start, ende)` gibt die Zeichen ab Position `start` bis **vor** Position `ende` zurück. Die erste Position ist 0, genau wie bei einzelnen Zeichen. Das Zeichen an Position `ende` gehört nicht mehr dazu.

Start und Ende müssen ganze Zahlen sein. Negative Positionen zählen wie bei Indexen vom Ende: `-1` ist die Position des letzten Elements bzw. Zeichens, `-2` die des vorletzten. Das Ende selbst gehört weiterhin nicht zum Ausschnitt. Liegt eine Position hinter dem Ende, wird das Ende verwendet. Liegt eine negative Position vor dem Anfang, wird der Anfang verwendet. Ist der Start gleich dem Ende oder liegt er dahinter, ist das Ergebnis leer.

## Teiltext suchen: in

Mit `in` prüfst du, ob ein Text einen anderen Text enthält. Der gesuchte Teil steht vor `in`:

```lune
print "light" in "Moonlight"
print "Light" in "Moonlight"
print "" in "Moonlight"
```

Ausgabe:

```text
true
false
true
```

`in` achtet auf Groß- und Kleinschreibung. Wenn das keine Rolle spielen soll, wandle beide Seiten vorher mit `lowercase` um. Das Ergebnis ist `true` oder `false` und kann deshalb in `if` oder `while` stehen.

## Text Zeichen für Zeichen durchgehen

```lune
let count = 0
for letter in "banana"
  if letter == "a" then
    count = count + 1
  end
end
print count
```

Ausgabe:

```text
3
```

Mehr zu `for` … `in` steht unter [Schleifen](schleifen.md#durch-werte-gehen-for--in).

## Übersicht

| Funktion | Ergebnis |
| --- | --- |
| `uppercase(text)` | Text in Großbuchstaben |
| `lowercase(text)` | Text in Kleinbuchstaben |
| `trim(text)` | Text ohne Leerzeichen am Anfang und Ende |
| `split(text)` / `split(text, trenner)` | Liste der Teile |
| `join(liste)` / `join(liste, trenner)` | Ein verbundener Text |
| `replace(text, alt, neu)` | Text mit allen Ersetzungen |
| `reverse(text)` | Umgedrehter Text |
| `slice(text, start, ende)` | Ausschnitt von `start` bis vor `ende` |
| `length(text)` | Anzahl der Zeichen |
| `teil in text` | `true` oder `false` |

[Zurück zur Übersicht](../README.md)
