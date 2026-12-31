# {{NAME}}: Dein erster Programmier-Guide

{{NAME}} ist deine eigene kleine Programmiersprache. Hier lernst du Schritt für Schritt, wie sie funktioniert. Du musst vorher nichts über Programmieren wissen.

## Los geht's

Öffne **playground.html** in einem Browser. Diese eine Datei funktioniert auch ohne Internet, auf dem Handy und am Computer. Für **index.html** müssen zusätzlich die anderen Dateien im selben Ordner liegen.

Wähle ein Beispiel aus und tippe auf **Starten**. Der Computer liest dein Programm normalerweise von oben nach unten, Zeile für Zeile.

Ändere ruhig etwas und starte es erneut. So lernst du am schnellsten. Dein aktueller Code wird automatisch im Browser gespeichert. Mit **Speichern** kannst du ihn als Datei mit der Endung **{{EXT}}** herunterladen.

## 1. Etwas ausgeben: print

~~~
print "Hello, world!"
print 5
print "I am", 20, "years old"
~~~

Ausgabe:

~~~
Hello, world!
5
I am 20 years old
~~~

Text steht immer in Anführungszeichen. Zahlen brauchen keine. Wenn du mehrere Werte mit Kommas trennst, setzt **print** Leerzeichen dazwischen. Ein **print** allein erzeugt eine leere Zeile.

## 2. Kommentare: #

~~~
# Diesen Satz ignoriert der Computer.
print "Hello"   # Auch das hinten ist ein Kommentar.
~~~

Alles nach **#** bis zum Ende der Zeile ist eine Notiz für dich. Steht das **#** innerhalb von Anführungszeichen, gehört es zum Text.

## 3. Variablen: let

Eine Variable ist wie eine beschriftete Box, in der du etwas speicherst.

~~~
let score = 10
print score
score = score + 1
print score
~~~

Ausgabe:

~~~
10
11
~~~

Mit **let** erstellst du eine neue Variable. Ohne **let** änderst du eine Variable, die es schon gibt. **score = score + 1** bedeutet: Nimm den bisherigen Wert, rechne 1 dazu und speichere das Ergebnis wieder in **score**.

Groß- und Kleinschreibung sind verschieden: **score** und **Score** sind zwei verschiedene Namen. Namen dürfen nicht mit einer Zahl beginnen und keine Leerzeichen enthalten. Wörter wie **print**, **let** oder **if** sind Befehle und können nicht als Variablennamen verwendet werden.

## 4. Zahlen, Text, wahr/falsch und nichts

~~~
let age = 20
let price = 2.5
let name = "Sam"
let happy = true
let finished = false
let answer = nothing
~~~

- Dezimalzahlen schreibst du mit einem **Punkt**: **2.5**, nicht 2,5.
- Text kannst du mit doppelten **"..."** oder einfachen **'...'** Anführungszeichen schreiben.
- **true** bedeutet wahr, **false** bedeutet falsch.
- **nothing** bedeutet, dass kein Wert vorhanden ist.

Mit **+** kannst du Text und Zahlen verbinden:

~~~
let name = "Sam"
let age = 20
print "Hello " + name
print "Age: " + age
~~~

Ausgabe:

~~~
Hello Sam
Age: 20
~~~

Innerhalb eines Textes beginnt **\n** eine neue Zeile: **print "Hello\nWorld"**.

## 5. Rechnen

~~~
print 8 + 2     # 10
print 8 - 2     # 6
print 8 * 2     # 16
print 8 / 2     # 4
print 8 % 3     # 2, der Rest beim Teilen
print 2 + 3 * 4 # 14
print (2 + 3) * 4 # 20
print 2 ^ 10    # 1024, die Potenz
~~~

Punktrechnung kommt vor Strichrechnung. Mit Klammern bestimmst du selbst, was zuerst gerechnet wird. Durch 0 kannst du nicht teilen. Mit **^** rechnest du Potenzen: `2 ^ 10` ist 2 hoch 10.

## 6. Vergleichen und kombinieren

| Schreibweise | Bedeutung |
| --- | --- |
| 5 == 5 | gleich |
| 5 != 3 | ungleich |
| 5 < 3 | kleiner |
| 5 <= 5 | kleiner oder gleich |
| 5 > 3 | größer |
| 5 >= 5 | größer oder gleich |

**Ein** Gleichheitszeichen **=** speichert einen Wert. **Zwei** Gleichheitszeichen **==** vergleichen zwei Werte.

Mit **in** prüfst du, ob ein Wert in einer Liste vorkommt oder ein Text einen Teiltext enthält. **not in** ist die Umkehrung:

~~~
print "Banana" in ["Apple", "Banana"]   # true
print "light" in "Moonlight"            # true
print "Pear" not in ["Apple"]           # true
~~~

Mit **+=**, **-=**, ***=** und **/=** veränderst du eine Variable direkt: **score += 1** ist dasselbe wie **score = score + 1**.

~~~
let age = 20
print age >= 18 and age < 30   # true: beides muss stimmen
print age < 10 or age > 18     # true: mindestens eins muss stimmen
print not (age == 20)          # false: dreht wahr und falsch um
~~~

## 7. Entscheidungen: if und else

~~~
let temperature = 18

if temperature > 25 then
  print "Hot"
else if temperature > 15 then
  print "Nice"
else
  print "Cold"
end
~~~

Ausgabe: **Nice**

Der Computer prüft die Bedingungen von oben nach unten und führt nur den ersten passenden Teil aus. **else if** und **else** sind optional. Du kannst mehrere **else if** verwenden. Die ganze Kette bekommt am Ende **ein einziges end**.

Die Einrückung mit zwei Leerzeichen macht den Code leichter lesbar, ist aber nicht vorgeschrieben.

### Auswählen mit match

Wenn du immer denselben Wert vergleichst, ist **match** übersichtlich. Mehrere Werte mit demselben Ablauf trennst du durch Kommas.

~~~
let color = "blue"

match color
  when "red" then
    print "Stop"
  when "green", "blue" then
    print "Go"
  else
    print "Unknown color"
end
~~~

Ausgabe: **Go**

Nach den Werten von **when** steht immer **then**. Es läuft nur der erste passende Fall. **else** ist optional und steht am Ende. Ohne passenden Fall und ohne **else** passiert nichts.

## 8. Schleifen: etwas wiederholen

Eine feste Anzahl:

~~~
repeat 3 times
  print "Hello"
end
~~~

Mit einem Bereich:

~~~
for count in 1..5
  print count
end
~~~

Das gibt 1, 2, 3, 4 und 5 aus. Die letzte Zahl gehört mit dazu.

Ist der Start größer als das Ende, zählt **for** rückwärts. Mit **by** bestimmst du die Schrittweite:

~~~
for countdown in 5..1
  print countdown
end

for even_number in 0..10 by 2
  print even_number
end
~~~

Die erste Schleife gibt 5, 4, 3, 2, 1 aus, die zweite 0, 2, 4, 6, 8, 10.

Jedes Element einer Liste oder jedes Zeichen eines Textes durchgehen:

~~~
let fruits = ["Apple", "Banana", "Cherry"]
for fruit in fruits
  print fruit
end
~~~

**stop** beendet eine Schleife sofort, **skip** überspringt den Rest des aktuellen Durchlaufs:

~~~
for count in 1..10
  if count == 3 then
    skip
  end
  if count == 6 then
    stop
  end
  print count
end
~~~

Ausgabe: 1, 2, 4 und 5. **stop** und **skip** funktionieren nur innerhalb einer Schleife.

Wiederholen, solange eine Bedingung stimmt:

~~~
let count = 3
while count > 0 do
  print count
  count = count - 1
end
print "Go!"
~~~

Eine **while**-Schleife braucht eine Änderung, damit sie irgendwann aufhört. Wenn eine Schleife nie endet, stoppt der Playground das Programm automatisch.

## 9. Eigene Funktionen

Mit einer Funktion gibst du mehreren Befehlen einen Namen und kannst sie mehrfach verwenden.

~~~
function greet(name)
  return "Hello, " + name
end

print greet("Sam")
print greet("Alex")
~~~

Ausgabe:

~~~
Hello, Sam
Hello, Alex
~~~

**name** ist ein Platzhalter für den Wert, den du der Funktion gibst. **return** gibt ein Ergebnis zurück und beendet die Funktion. Eine Funktion ohne **return** gibt **nothing** zurück.

Schreibe eine Funktion am besten auf, bevor du sie aufrufst. Wenn eine Funktion keinen Wert braucht, schreibe trotzdem die Klammern: **function hello()** und **hello()**.

Ein Parameter kann einen Standardwert haben. Er gilt, wenn du beim Aufruf keinen Wert angibst:

~~~
function greet(name = "friend")
  print "Hello,", name
end

greet()        # Hello, friend
greet("Sam")   # Hello, Sam
~~~

Eine Funktion darf sich auch selbst aufrufen. Das nennt man **Rekursion**:

~~~
function countdown(start)
  if start == 0 then
    print "Go!"
    return
  end
  print start
  countdown(start - 1)
end

countdown(3)
~~~

Wichtig ist, dass die Funktion irgendwann aufhört, sich selbst aufzurufen.

## Wo gibt es eine Variable?

Eine Variable, die du mit **let** innerhalb eines Blocks erstellst, gibt es nur bis zum **end** dieses Blocks. Ein Block ist zum Beispiel ein **if**, ein **match**, eine Schleife oder eine Funktion.

~~~
let total = 0
repeat 3 times
  let points = 2
  total = total + points
end
print total   # 6
~~~

**points** gibt es nach dem **end** nicht mehr. **total** wurde vorher erstellt und kann deshalb verändert und danach verwendet werden. Die Zählvariable eines **for**, zum Beispiel **i**, gibt es ebenfalls nur innerhalb dieser Schleife.

## 10. Listen

Eine Liste speichert mehrere Werte in einer bestimmten Reihenfolge.

~~~
let fruits = ["Apple", "Banana", "Cherry"]
print fruits[0]
print fruits[1]

fruits[1] = "Pear"
push(fruits, "Mango")
print fruits
print length(fruits)
~~~

Ausgabe:

~~~
Apple
Banana
["Apple", "Pear", "Cherry", "Mango"]
4
~~~

**Achtung:** Das erste Element hat die Position **0**, nicht 1. Bei Text funktioniert das genauso: **"Hello"[0]** ist **H**.

Mit einer Schleife gehst du durch alle Elemente:

~~~
let numbers = [4, 8, 15]
for value in numbers
  print value
end
~~~

Diese Schleife funktioniert auch bei einer leeren Liste. Mit **numbers[-1]** liest du das letzte Element.

Weitere fertige Funktionen für Listen:

~~~
print sort([3, 1, 2])        # [1, 2, 3]
print reverse([1, 2, 3])     # [3, 2, 1]
print sum([4, 8, 15])        # 27
print min([4, 8, 15])        # 4
print max([4, 8, 15])        # 15
print 1..5                   # [1, 2, 3, 4, 5]
print slice([10, 20, 30], 0, 2) # [10, 20]
~~~

**sort** und **reverse** geben eine neue Liste zurück und verändern das Original nicht. Ausführliche Regeln zu allen fertigen Funktionen stehen unter [eingebaute Funktionen](docs/sprache/eingebaute-funktionen.md).

Zwei Listen kannst du mit **+** zu einer neuen Liste verbinden: **[1, 2] + [3]**.

Wenn du **let other = fruits** schreibst, zeigen beide Namen auf **dieselbe** Liste. Eine Änderung über einen Namen ist dann auch beim anderen sichtbar.

## 11. Fertige Funktionen

~~~
print length("Hello")       # 5
print random(1, 6)          # zufällige ganze Zahl von 1 bis 6
print round(3.7)            # 4
print round(3.1415, 2)      # 3.14
print text(42)              # macht aus 42 den Text "42"
print number("42") + 1      # 43
~~~

**push(liste, wert)** hängt einen Wert an eine Liste an.
**pop(liste)** entfernt das letzte Element und gibt es zurück:

~~~
let items = ["A", "B"]
let last = pop(items)
print last    # B
print items   # ["A"]
~~~

Mit **ask** stellst du eine Frage:

~~~
let name = ask("What is your name?")
print "Hello, " + name

let answer = ask("How old are you?")
if answer != nothing then
  print "Next year:", number(answer) + 1
end
~~~

**ask** liefert immer **Text**. Willst du mit der Antwort rechnen, wandle sie mit **number(...)** um. Wenn du die Eingabe abbrichst, ist das Ergebnis **nothing**.

Für Text gibt es weitere fertige Funktionen:

~~~
print uppercase("Hello")        # HELLO
print lowercase("Hello")        # hello
print trim("  Moon  ")          # Moon
print split("red green blue")   # ["red", "green", "blue"]
print split("a,b", ",")         # ["a", "b"]
print join(["a", "b"], "-")     # a-b
print replace("banana", "a", "o") # bonono
print reverse("Moon")           # nooM
print slice("Moonlight", 0, 4)  # Moon
~~~

**replace** ersetzt alle Vorkommen.

Weitere fertige Funktionen aus Version 0.4:

~~~
print sqrt(16), abs(-3)       # 4 3
print floor(2.7), ceil(2.1)   # 2 3

let cards = ["Red", "Green"]
insert(cards, 1, "Blue")      # ["Red", "Blue", "Green"]
print index_of(cards, "Blue") # 1
print shuffle(cards)          # neue, zufällig gemischte Liste
print pick(cards)             # eine zufällige Karte
print type(cards)             # list
~~~

Alle fertigen Funktionen findest du in der [Dokumentation](docs/sprache/eingebaute-funktionen.md).

## Webseiten

Seit Version 0.6 kannst du mit Lune eine einfache Seite bauen. Sie erscheint in der Spielwiese im Bereich **Seite**.

~~~lune
heading("Counter")
paragraph("Click the button!")

let count = 0

function add_one()
  count += 1
  paragraph("You clicked {count} times.")
end

button("Add one", add_one)
~~~

**heading** fügt eine Überschrift hinzu, **paragraph** einen Absatz. **button** fügt einen Knopf hinzu. Dahinter steht der Name einer Funktion **ohne Klammern**. Diese Funktion läuft, wenn du auf den Knopf tippst.

Mit **input** fügst du ein Textfeld hinzu. Speichere es in einer Variablen und lies mit **value_of**, was eingetippt wurde:

~~~lune
let name_field = input("Your name")

function greet()
  paragraph("Hello, {value_of(name_field)}!")
end

button("Greet", greet)
~~~

Mit **checkbox** fügst du ein Kontrollkästchen hinzu. **value_of** gibt dann **true** oder **false** zurück:

~~~lune
let news = checkbox("Send me news")

function show_choice()
  if value_of(news) then
    print "Great, we will send you news."
  else
    print "No news for you."
  end
end

button("Show my choice", show_choice)
~~~

**clear_page()** entfernt alles von der Seite. Mehr dazu steht unter [Webseiten](docs/sprache/webseiten.md).

Mit **remember** speicherst du einen Wert, mit **recall** holst du ihn beim nächsten Start wieder. Mehr dazu steht unter [Werte merken](docs/sprache/merken.md).

## Datensätze

Ein Datensatz speichert Werte unter eigenen Namen:

~~~
let person = { name: "Sam", score: 0 }
person.score += 1
person.age = 12
print person.name
print person
print keys(person)
~~~

Ausgabe:

~~~
Sam
{ name: "Sam", score: 1, age: 12 }
["name", "score", "age"]
~~~

## Werte in Text einsetzen

~~~
let name = "Sam"
let score = 4
print "Hi {name}, you have {score} points"
~~~

Ausgabe:

~~~
Hi Sam, you have 4 points
~~~

## 12. Wenn etwas nicht funktioniert

Fehler sind beim Programmieren völlig normal. {{NAME}} zeigt dir die Zeile und erklärt auf Englisch, was nicht passt.

~~~
let score = 10
print scor
~~~

Fehlermeldung:

~~~
Line 2: I don't know the variable 'scor'. Did you mean 'score'?
~~~

Das bedeutet: In Zeile 2 kennt der Computer die Variable **scor** nicht und vermutet, dass du **score** meintest.

Häufige Ursachen:

- Ein **end** fehlt.
- Anführungszeichen oder Klammern sind nicht geschlossen.
- Du hast zum Vergleichen **=** statt **==** geschrieben.
- Ein Name ist anders geschrieben oder fehlt ein **let**.

Schreibbefehle immer klein, zum Beispiel **print** und nicht **Print**.

## Kleine Übungen

1. Ändere das erste Beispiel so, dass es deinen Namen ausgibt.
2. Gib mit einer Schleife alle Zahlen von 1 bis 10 aus und dazu jeweils das Doppelte.
3. Schreibe eine Funktion **add(a, b)**, die zwei Zahlen addiert.
4. Erstelle eine Liste mit deinen Lieblingsessen und gib alle aus.
5. Spiele das Beispiel „Zahlen raten“ und gib dir danach mehr Versuche.
