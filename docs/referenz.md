# Lune-Referenz

**Stand: Lune v0.6.0**

Diese Referenz beschreibt genau, wie Lune funktioniert. Eine Einführung Schritt für Schritt findest du unter [Erste Schritte](erste-schritte.md), die Grundidee unter [Sprachsystem](sprachsystem.md).

## 1. Quelltext und Zeilen

- Ein Lune-Programm ist Text in Unicode. Es wird normalerweise von oben nach unten ausgeführt.
- Eine Anweisung steht normalerweise in einer eigenen Zeile. Das Zeilenende beendet die Anweisung.
- Mit einem Semikolon `;` können mehrere Anweisungen in einer Zeile stehen. Innerhalb von Klammern ist `;` nicht erlaubt.
- Innerhalb von runden `( )`, eckigen `[ ]` und geschweiften `{ }` Klammern darf ein Zeilenumbruch stehen.
- Eine Rechnung darf nach einem Operator in der nächsten Zeile weitergehen.
- Leerzeichen, Tabulatoren und Wagenrückläufe trennen Teile des Programms und haben sonst keine Bedeutung. Die Einrückung ist nicht vorgeschrieben.
- Groß- und Kleinschreibung werden unterschieden.

## 2. Kommentare

Ein Kommentar beginnt mit `#` und reicht bis zum Ende der Zeile. Lune ignoriert ihn. Steht `#` innerhalb eines Textes, gehört es zum Text. Mehrzeilige Kommentare gibt es nicht.

## 3. Namen

- Ein Name beginnt mit einem Buchstaben (auch Umlauten und anderen Unicode-Buchstaben) oder einem Unterstrich `_`.
- Danach dürfen weitere Buchstaben, Ziffern und Unterstriche folgen.
- Ein Name darf nicht mit einer Ziffer beginnen.
- Reservierte Wörter und Namen eingebauter Funktionen können nicht als Namen eigener Variablen oder Funktionen verwendet werden.
- Empfehlung: beschreibende Namen in `snake_case`, keine einzelnen Buchstaben. Siehe [Stil-Guide](stil.md#namen).

## 4. Reservierte Wörter

| Wort | Bedeutung |
| --- | --- |
| `print` | Gibt Werte aus |
| `let` | Erstellt eine neue Variable |
| `if` | Beginnt eine Entscheidung |
| `then` | Steht nach der Bedingung von `if` und `else if` sowie nach den Werten von `when` (erforderlich) |
| `else` | Anderer Zweig einer Entscheidung oder Auswahl; `else if` für eine weitere Bedingung bei `if` |
| `end` | Beendet einen Block |
| `while` | Schleife mit Bedingung |
| `do` | Steht nach der Bedingung von `while` (erforderlich); nach einem `for`-Kopf optional |
| `repeat` | Schleife mit fester Anzahl |
| `times` | Steht nach der Anzahl von `repeat` |
| `for` | Schleife über eine Liste, einen Text, einen Datensatz oder einen Bereich |
| `in` | In `for name in werte`; außerdem Vergleichsoperator „enthalten in“ |
| `by` | Schrittweite einer `for`-Schleife über einen Bereich |
| `function` | Erstellt eine Funktion |
| `return` | Gibt einen Wert aus einer Funktion zurück |
| `true` | Wahrheitswert wahr |
| `false` | Wahrheitswert falsch |
| `nothing` | Kein Wert |
| `and` | Logisches Und |
| `or` | Logisches Oder |
| `not` | Logische Umkehrung; zusammen mit `in` als `not in` |
| `stop` | Beendet die innerste Schleife |
| `skip` | Springt zum nächsten Durchlauf der innersten Schleife |

### Kontextwörter

Kontextwörter haben nur an bestimmten Stellen eine besondere Bedeutung. Sonst dürfen sie als Namen verwendet werden.

| Wort | Bedeutung |
| --- | --- |
| `match` | Beginnt am Anfang einer Anweisung eine Auswahl nach einem Wert |
| `when` | Beginnt direkt innerhalb von `match` einen Fall |

Folgt auf `match` oder `when` eine Zuweisung, ein Feldzugriff oder ein eigenständiger Funktionsaufruf, wird das Wort wie bisher als Name gelesen. Als Ausdruck, zum Beispiel nach `print`, ist es immer ein Name.

Nicht mehr reserviert sind `each`, `from`, `to`, `is`, `greater`, `less`, `than`, `least`, `most` und `contains`. Stehen `is` oder `contains` an der Stelle eines Operators, meldet Lune, dass die Schreibweise entfernt wurde.

## 5. Literale

### Zahlen

- Ganze Zahlen wie `42`, Dezimalzahlen mit Punkt wie `3.14` oder `.5`.
- Ein Komma als Dezimaltrennzeichen ist nicht erlaubt.
- Direkt nach einer Zahl darf kein Name beginnen.
- Zahlen sind Gleitkommazahlen. Zu große Zahlenliterale sind ein Fehler.
- Negative Zahlen entstehen durch das Vorzeichen `-`, zum Beispiel `-3`.

### Text

- Text steht in doppelten `"..."` oder einfachen `'...'` Anführungszeichen. Typografische Anführungszeichen `“...”` und `„...“` werden ebenfalls erkannt.
- Ein Text muss in derselben Zeile beginnen und enden.

Escape-Sequenzen:

| Schreibweise | Bedeutung |
| --- | --- |
| `\n` | Neue Zeile |
| `\t` | Tabulator |
| `\\` | Ein Backslash |
| `\"` | Doppeltes Anführungszeichen |
| `\'` | Einfaches Anführungszeichen |

Jede andere Escape-Sequenz ist ein Fehler.

### Einsetzung im Text

In einem Text steht ein Ausdruck in geschweiften Klammern. Er wird berechnet und in Text umgewandelt, genau wie bei `print`.

```lune
let name = "Sam"
let score = 4
print "Hi {name}, you have {score + 1} points"
print 'Hi {name}'
print "Braces: {{ and }}"
```

Ausgabe:

```text
Hi Sam, you have 5 points
Hi Sam
Braces: { and }
```

- Innerhalb von `{ }` darf jeder Ausdruck stehen.
- `{{` ergibt eine öffnende geschweifte Klammer, `}}` eine schließende.
- Die Einsetzung funktioniert in `"..."` und in `'...'`.
- Ein Fehler im eingesetzten Ausdruck nennt die Zeile, in der der Text steht.

### Wahrheitswerte und nothing

`true`, `false` und `nothing`.

### Listen

`[wert, wert]`. Eine Liste darf leer sein: `[]`. Nach dem letzten Element ist ein Komma erlaubt. Eine Liste kann Werte verschiedener Arten enthalten, auch weitere Listen und Datensätze.

### Datensätze

`{ schlüssel: wert, schlüssel: wert }`. Ein Schlüssel ist ein Name oder ein Text. Mehrere Zeilen und ein Komma nach dem letzten Eintrag sind erlaubt. Siehe [Datensätze](sprache/records.md).

Die Schlüssel eines Datensatzes behalten die Reihenfolge, in der sie hinzugefügt wurden. Das gilt für die Ausgabe mit `print`, für `keys()`, `values()` und `for ... in`, auch bei Schlüsseln, die wie Zahlen aussehen. Ein neues Feld wird hinten angehängt. Wird ein vorhandenes Feld geändert, bleibt es an seiner Stelle. Wird ein Feld mit `remove` entfernt und später erneut angelegt, steht es hinten.

Derselbe Schlüssel darf in einem Datensatz-Literal nur einmal stehen. `name` und `"name"` sind derselbe Schlüssel. Ein doppelter Schlüssel ist ein Fehler, den Lune findet, bevor das Programm startet: `Line N: the record has the key 'name' twice.` Dabei ist `N` die Zeile, in der der Schlüssel zum zweiten Mal steht. Danach darf ein vorhandenes Feld durch eine Zuweisung wie `person.name = "Alex"` geändert werden.

### Bereiche

`start..ende` ergibt die Liste der ganzen Zahlen von `start` bis `ende`, einschließlich beider Grenzen. Ist `start` größer als `ende`, zählt der Bereich rückwärts.

```lune
print 1..5
print 5..1
```

Ausgabe:

```text
[1, 2, 3, 4, 5]
[5, 4, 3, 2, 1]
```

Beide Grenzen müssen ganze Zahlen sein. In einer `for`-Schleife wird ein Bereich nicht als ganze Liste erzeugt, sondern Zahl für Zahl durchlaufen. Deshalb sind auch sehr große Bereiche möglich.

## 6. Operatoren, Rangfolge und Assoziativität

Stufe 1 bindet am stärksten. Operatoren derselben Stufe werden in der angegebenen Richtung ausgewertet.

| Stufe | Operatoren | Bedeutung | Assoziativität |
| --- | --- | --- | --- |
| 1 | `( )`, `[ ]`, `.` | Aufruf, Index oder Feld, Feldzugriff | links |
| 2 | `( )` | Gruppierung | – |
| 3 | `^` | Potenz: `2 ^ 3` ist 8 | rechts |
| 4 | `-`, `+` (Vorzeichen) | Vorzeichen | rechts |
| 5 | `*`, `/`, `%` | Multiplikation, Division, Rest | links |
| 6 | `+`, `-` | Addition, Subtraktion, Verbinden | links |
| 7 | `..` | Bereich | – (nicht verkettbar) |
| 8 | `<`, `>`, `<=`, `>=`, `in`, `not in` | Vergleiche | links |
| 9 | `==`, `!=` | Gleichheit | links |
| 10 | `not` | Logische Umkehrung | rechts |
| 11 | `and` | Logisches Und | links |
| 12 | `or` | Logisches Oder | links |

Hinweise:

- `not` bindet schwächer als die Vergleiche: `not score == 10` bedeutet `not (score == 10)`. In `not in` gehört `not` dagegen zum Operator.
- Vergleiche sollten nicht verkettet werden. Schreibe `1 < value and value < 5` statt einer Kette.
- `=`, `+=`, `-=`, `*=` und `/=` sind keine Operatoren in Ausdrücken, sondern Teil einer Zuweisung.

### Bedeutung der Operatoren

| Operator | Bedeutung |
| --- | --- |
| `+` | Zwei Zahlen addieren; Text mit Text, Zahl, Wahrheitswert oder `nothing` verbinden; zwei Listen verbinden |
| `-`, `*`, `/` | Rechnen mit zwei Zahlen. Teilen durch 0 ist ein Fehler |
| `%` | Rest beim Teilen zweier Zahlen. Rest bei Teilung durch 0 ist ein Fehler |
| `^` | Potenz: `a ^ b` ist a hoch b. Nur mit Zahlen. `0 ^ -1` ist ein Fehler |
| `==`, `!=` | Gleichheit und Ungleichheit, bei Listen und Datensätzen nach Inhalt |
| `<`, `>`, `<=`, `>=` | Vergleich zweier Zahlen oder zweier Texte |
| `in` | `wert in liste`: Wert ist in der Liste (Vergleich wie `==`); `teil in text`: Teiltext kommt vor; `schlüssel in datensatz`: Schlüssel ist vorhanden |
| `not in` | Umkehrung von `in` |

## 7. Anweisungen

### let

`let name = ausdruck` erstellt eine neue Variable im aktuellen Block. Der Name darf in diesem Block noch nicht existieren.

### Zuweisung

`ziel = ausdruck` ändert eine vorhandene Variable, ein Listenelement oder ein Datensatzfeld.

Mögliche Ziele:

- `name`
- `liste[position]`
- `datensatz.feld`
- `datensatz[schlüssel]`

Ein neues Datensatzfeld wird beim Zuweisen angelegt. Ein neues Listenelement kann so nicht angelegt werden; dafür gibt es `push`. Einzelne Zeichen eines Textes können nicht geändert werden.

### Zusammengesetzte Zuweisung

`+=`, `-=`, `*=` und `/=` rechnen mit dem bisherigen Wert weiter. `ziel += wert` bedeutet `ziel = ziel + wert`, entsprechend für die anderen.

```lune
let score = 10
score += 5
score -= 3
score *= 2
score /= 4
print score

let items = [1, 2]
items[0] += 9
print items

let person = { score: 1 }
person.score += 4
print person.score

let greeting = "Hello"
greeting += "!"
print greeting
```

Ausgabe:

```text
6
[10, 2]
5
Hello!
```

`+=` hängt bei Text weiteren Text an. Die Variable muss bereits existieren.

### print

`print` gibt nichts, einen oder mehrere Werte aus. Mehrere Werte werden durch Kommas getrennt und mit Leerzeichen dazwischen ausgegeben. `print` allein gibt eine leere Zeile aus.

### if, else if, else

```text
if bedingung then
  ...
else if bedingung then
  ...
else
  ...
end
```

`then` ist erforderlich. Die Bedingungen werden von oben nach unten geprüft; nur der erste zutreffende Block wird ausgeführt. `else if` steht in einer Zeile. Die ganze Kette endet mit einem einzigen `end`.

### match, when, else

```text
match ausdruck
  when wert then
    ...
  when wert, wert then
    ...
  else
    ...
end
```

- Der Ausdruck nach `match` wird genau einmal berechnet.
- Lune prüft die Fälle von oben nach unten und die Werte eines Falls von links nach rechts. Verglichen wird wie mit `==`.
- Nur der erste Fall, bei dem ein Wert gleich ist, wird ausgeführt. Weitere Werte und Fälle werden danach nicht mehr berechnet.
- Nach `when` steht mindestens ein Wert. Jeder Wert kann ein beliebiger Ausdruck sein.
- `then` nach den Werten ist erforderlich.
- `else` ist optional, darf nur einmal vorkommen und muss der letzte Zweig sein. Ein `else if` gibt es innerhalb von `match` nicht; für Bedingungen wird `if` verwendet.
- Passt kein Fall und fehlt `else`, passiert nichts.
- Jeder Zweig hat einen eigenen Bereich wie ein Zweig von `if`. Alle Befehle innerhalb von `match` gehören zu einem Zweig.
- `stop` und `skip` in einem Zweig steuern die innerste umgebende Schleife. `return` beendet die umgebende Funktion.
- `match` und `if` können beliebig ineinander stehen. Ein einzelnes `end` beendet das ganze `match`.

Beispiele stehen unter [Auswählen mit match](sprache/match.md).

### while

```text
while bedingung do
  ...
end
```

`do` ist erforderlich. Die Bedingung wird vor jedem Durchlauf geprüft.

### repeat

```text
repeat anzahl times
  ...
end
```

Die Anzahl muss eine ganze Zahl ab 0 sein.

### for … in

```text
for name in werte
  ...
end

for name in start..ende by schritt
  ...
end
```

- `werte` kann eine Liste (Elemente), ein Text (Zeichen), ein Datensatz (Schlüssel) oder ein Bereich (Zahlen) sein.
- Nach dem Kopf ist `do` optional.
- Bei einem Bereich gehören Start und Ende dazu. Ohne `by` ist die Schrittweite 1, oder -1, wenn der Start größer als das Ende ist.
- `by` braucht eine ganze Zahl ungleich 0. Eine positive Schrittweite zählt aufwärts, eine negative abwärts. Zeigt die Schrittweite vom Ende weg, läuft die Schleife nicht.
- Die Laufvariable gibt es nur innerhalb der Schleife.
- Listen werden anhand einer Kopie vom Beginn der Schleife durchlaufen.

### stop und skip

`stop` beendet die innerste Schleife. `skip` beendet den aktuellen Durchlauf und setzt mit dem nächsten fort. Beide funktionieren in `while`, `repeat` und `for`. Außerhalb einer Schleife sind sie ein Fehler: `Line N: 'stop' can only be used inside a loop.` Eine Funktion kann damit keine Schleife außerhalb der Funktion verlassen.

### function und return

```text
function name(parameter, optional = ausdruck)
  ...
  return ausdruck
end
```

- Die Parameterliste darf leer sein.
- Ein Parameter kann einen Standardwert haben: `function greet(name = "friend")`. Fehlt beim Aufruf der Wert für diesen Parameter, verwendet Lune den Standardwert.
- Alle Parameter ohne Standardwert müssen vor allen Parametern mit Standardwert stehen. Anders ist es ein Fehler beim Lesen des Programms.
- Ein Standardwert kann jeder Ausdruck sein. Er wird erst beim Aufruf berechnet, und nur dann, wenn der Wert beim Aufruf fehlt. Jeder Aufruf berechnet ihn neu; eine Liste als Standardwert ist deshalb bei jedem Aufruf eine neue Liste.
- Die Parameter werden von links nach rechts gesetzt. Ein Standardwert sieht die vorherigen Parameter desselben Aufrufs und die Variablen des Bereichs, in dem die Funktion erstellt wurde. Fehler im Standardwert nennen die Zeile des Standardwerts.
- Die Werte beim Aufruf werden den Parametern der Reihe nach zugeordnet. Einen Parameter in der Mitte kann man nicht überspringen. Wer ausdrücklich `nothing` übergibt, übergibt genau diesen Wert; der Standardwert wird dann nicht verwendet.
- Fehlt der Wert für einen Parameter ohne Standardwert oder werden zu viele Werte übergeben, ist das ein Fehler.
- `return` beendet die Funktion. Ohne Wert oder ohne `return` gibt die Funktion `nothing` zurück.
- `return` ist nur innerhalb einer Funktion erlaubt.
- Eine Funktion muss erstellt sein, bevor sie aufgerufen wird.
- Funktionen können sich selbst aufrufen (Rekursion) und als Werte verwendet werden.

### Ausdruck als Anweisung

Ein Aufruf darf allein als Anweisung stehen, zum Beispiel `push(items, 3)`. Andere Ausdrücke allein sind ein Fehler.

## 8. Gültigkeitsbereiche

- Das ganze Programm hat einen äußeren Bereich.
- Jeder Block (`if`-Zweig, `match`-Zweig, Schleife, Funktion) hat einen eigenen Bereich. Eine Variable, die dort mit `let` erstellt wird, verschwindet am `end`.
- Jeder Schleifendurchlauf beginnt mit neuen Blockvariablen.
- Eine Zuweisung ohne `let` ändert die nächste vorhandene Variable mit diesem Namen in einem umgebenden Bereich.
- Ein inneres `let` mit demselben Namen verdeckt die äußere Variable innerhalb des Blocks.
- Eine Funktion sieht die Variablen des Bereichs, in dem sie erstellt wurde.

## 9. Wertarten

| Art | Beispiele | Ausgabe mit `print` |
| --- | --- | --- |
| Zahl | `3`, `2.5` | `3`, `2.5` |
| Text | `"Hi"` | `Hi` |
| Wahrheitswert | `true`, `false` | `true`, `false` |
| nothing | `nothing` | `nothing` |
| Liste | `[1, "a"]` | `[1, "a"]` |
| Datensatz | `{ name: "Sam" }` | `{ name: "Sam" }` |
| Funktion | `greet` | `<function greet>` |
| Textfeld | `input("Your name")` | `<input Your name>` |
| Kontrollkästchen | `checkbox("Agree")` | `<checkbox Agree>` |

- Innerhalb einer Liste oder eines Datensatzes steht Text in Anführungszeichen.
- `text(wert)` ergibt denselben Text, den `print` ausgeben würde.
- Beim Verbinden mit `+` wird ein Text mit Text, Zahl, Wahrheitswert oder `nothing` verbunden. Listen können nur mit Listen verbunden werden.
- `==` vergleicht Listen und Datensätze nach Inhalt, auch verschachtelt. Werte verschiedener Arten sind nicht gleich.
- Listen und Datensätze werden gemeinsam verwendet: `let other = items` erzeugt keine Kopie.

## 10. Bedingungen

Bedingungen von `if` und `while` sowie die Seiten von `and`, `or` und `not` müssen `true` oder `false` sein. Zahlen, Text oder andere Werte sind dort ein Fehler. Es gibt keine automatische Umwandlung in Wahrheitswerte.

`and` und `or` werten die rechte Seite nur aus, wenn das Ergebnis noch nicht feststeht.

## 11. Indexe

- Die erste Position ist `0`.
- Negative Positionen zählen vom Ende: `-1` ist das letzte Element bzw. Zeichen, `-2` das vorletzte.
- Eine Position außerhalb des Bereichs ist ein Fehler, ebenso eine Position, die keine ganze Zahl ist.
- Das gilt für Listen und Text.

```lune
let fruits = ["Apple", "Banana", "Cherry"]
print fruits[-1]
print "Moon"[-1]
```

Ausgabe:

```text
Cherry
n
```

## 12. Eingebaute Funktionen

| Funktion | Ergebnis | Fehler, wenn … |
| --- | --- | --- |
| `length(wert)` | Anzahl der Elemente einer Liste, Zeichen eines Textes oder Felder eines Datensatzes | der Wert etwas anderes ist |
| `push(liste, wert)` | `nothing`; hängt den Wert an die Liste an | das erste Argument keine Liste ist oder die Liste zu groß wird |
| `pop(liste)` | das entfernte letzte Element | die Liste leer ist oder keine Liste übergeben wird |
| `random(min, max)` | zufällige ganze Zahl von `min` bis `max` | die Grenzen keine ganzen Zahlen sind oder `min` größer als `max` ist |
| `round(zahl)` / `round(zahl, stellen)` | gerundete Zahl; `stellen` ist 0 bis 10; halbe Werte werden von null weg gerundet | die Werte nicht passen |
| `text(wert)` | der Wert als Text, wie bei `print` | – |
| `number(wert)` | Text als Zahl; eine Zahl bleibt unverändert | der Text keine Zahl ist |
| `ask(frage)` / `ask()` | Eingabe als Text, bei Abbruch `nothing` | keine Eingabe möglich ist |
| `uppercase(text)` | Text in Großbuchstaben | kein Text übergeben wird |
| `lowercase(text)` | Text in Kleinbuchstaben | kein Text übergeben wird |
| `trim(text)` | Text ohne Leerzeichen am Anfang und Ende | kein Text übergeben wird |
| `split(text)` / `split(text, trenner)` | Liste der Teile; ohne Trenner an Leerzeichen, Tabulatoren und Zeilenumbrüchen; `""` trennt in Zeichen | kein Text übergeben wird |
| `join(liste)` / `join(liste, trenner)` | verbundener Text; ohne Trenner direkt verbunden | keine Liste übergeben wird oder sie Listen oder Funktionen enthält |
| `replace(text, alt, neu)` | Text, in dem alle Vorkommen von `alt` ersetzt sind | `alt` leer ist |
| `reverse(liste)` / `reverse(text)` | neue umgedrehte Liste bzw. neuer umgedrehter Text | weder Liste noch Text übergeben wird |
| `sort(liste)` | neue sortierte Liste; Zahlen nach Größe, Text alphabetisch | die Liste Werte verschiedener Arten mischt |
| `range(start, ende)` | Liste der ganzen Zahlen von `start` bis `ende`, rückwärts wenn `start` größer ist | die Grenzen keine ganzen Zahlen sind |
| `sum(liste)` | Summe der Zahlen; `sum([])` ist 0 | die Liste keine reine Zahlenliste ist |
| `min(liste)` / `max(liste)` | kleinster bzw. größter Wert einer Zahlen- oder Textliste | die Liste leer ist oder Werte mischt |
| `slice(wert, start, ende)` | Ausschnitt einer Liste oder eines Textes von `start` bis vor `ende`; negative Positionen zählen vom Ende | Positionen keine ganzen Zahlen sind oder der Wert weder Liste noch Text ist |
| `keys(datensatz)` | Liste der Schlüssel in der Reihenfolge, in der sie hinzugefügt wurden | kein Datensatz übergeben wird |
| `values(datensatz)` | Liste der Werte in derselben Reihenfolge wie die Schlüssel | kein Datensatz übergeben wird |
| `remove(datensatz, schlüssel)` | entfernt das Feld | kein Datensatz übergeben wird |

| `sqrt(wert)` | Quadratwurzel einer Zahl, zum Beispiel `sqrt(9)` ergibt 3 | der Wert keine Zahl oder negativ ist |
| `abs(wert)` | Betrag einer Zahl ohne Vorzeichen, zum Beispiel `abs(-3)` ergibt 3 | der Wert keine Zahl ist |
| `floor(wert)` | rundet auf die nächste ganze Zahl nach unten, in Richtung minus unendlich: `floor(-2.2)` ergibt -3 | der Wert keine Zahl ist |
| `ceil(wert)` | rundet auf die nächste ganze Zahl nach oben, in Richtung plus unendlich: `ceil(-2.7)` ergibt -2 | der Wert keine Zahl ist |
| `index_of(liste_oder_text, wert)` | erste Position des Wertes ab 0, sonst -1; in Listen Vergleich wie mit `==`, in Text Suche nach einem Teiltext | der erste Wert weder Liste noch Text ist oder in einem Text nach etwas anderem als Text gesucht wird |
| `insert(liste, position, wert)` | `nothing`; fügt den Wert vor der angegebenen Position in dieselbe Liste ein | das erste Argument keine Liste ist, die Position keine ganze Zahl ist, außerhalb liegt oder die Liste zu groß wird |
| `shuffle(liste)` | neue Kopie der Liste in zufälliger Reihenfolge | keine Liste übergeben wird |
| `pick(liste)` | ein zufälliges Element der Liste | die Liste leer ist oder keine Liste übergeben wird |
| `type(wert)` | Art des Wertes als Text | – |
| `heading(inhalt)` | `nothing`; fügt der Seite eine Überschrift hinzu | – |
| `paragraph(inhalt)` | `nothing`; fügt der Seite einen Absatz hinzu | – |
| `button(beschriftung, aktion)` | `nothing`; fügt einen Knopf hinzu, der beim Klicken `aktion` aufruft | `aktion` keine Funktion ist oder Pflicht-Parameter hat |
| `input(beschriftung)` | ein Textfeld auf der Seite; gibt das Feld zurück | – |
| `value_of(feld)` | der Text, der gerade im Textfeld steht, anfangs `""` | kein Feld von `input` übergeben wird |
| `clear_page()` | `nothing`; entfernt alle Elemente von der Seite | – |
| `checkbox(beschriftung)` | ein Kontrollkästchen auf der Seite; gibt das Feld zurück | – |
| `remember(name, wert)` | `nothing`; speichert den Wert unter dem Namen | `name` kein Text oder leer ist, der Wert eine Funktion oder ein Feld ist, der Wert zu groß ist oder der Speicher voll ist |
| `recall(name)` | der gespeicherte Wert, oder `nothing`, wenn unter dem Namen nichts steht | `name` kein Text oder leer ist, oder der gespeicherte Wert nicht gelesen werden kann |
| `forget(name)` | `nothing`; löscht den gespeicherten Wert | `name` kein Text oder leer ist |

Eine falsche Anzahl von Argumenten ist immer ein Fehler.

### Webseiten

- `heading`, `paragraph`, `button`, `input` und `checkbox` wandeln ihre Texte wie `print` in Text um.
- Die Elemente erscheinen in der Reihenfolge, in der sie hinzugefügt wurden.
- `button` speichert die Funktion. Sie wird erst beim Klicken aufgerufen, mit einem neuen Budget für Schritte und Laufzeit. Fehler in dieser Funktion werden wie andere Laufzeitfehler mit Zeilennummer gemeldet.
- Ein Textfeld von `input` ist eine eigene Wertart. `type` gibt dafür `"input"` zurück, `print` zeigt `<input Beschriftung>`.
- Ein Kontrollkästchen von `checkbox` ist ebenfalls eine eigene Wertart. `type` gibt `"checkbox"` zurück, `print` zeigt `<checkbox Beschriftung>`. `value_of` gibt `true` oder `false` zurück. Der Anfangswert ist `false`.
- `clear_page()` entfernt die Elemente von der Seite. Ein gespeichertes Textfeld bleibt mit `value_of` lesbar.
- Eine Seite kann höchstens 500 Elemente gleichzeitig haben.
- In Node.js enthält das Ergebnis von `run` die Seite in `page`. Mit `click(id)` wird ein Knopf ausgelöst, mit `setInput(id, text)` wird der Inhalt eines Textfeldes gesetzt.

Mehr dazu steht unter [Webseiten](sprache/webseiten.md).

### Einzelheiten zu einigen eingebauten Funktionen

- `slice`: Negative Positionen zählen wie bei Indexen vom Ende: `-1` ist die Position des letzten Elements bzw. Zeichens, `-2` die des vorletzten. Das Ende selbst gehört weiterhin nicht zum Ausschnitt. Liegt eine Position hinter dem Ende, wird das Ende verwendet. Liegt eine negative Position vor dem Anfang, wird der Anfang verwendet. Ist der Start gleich dem Ende oder liegt er dahinter, ist das Ergebnis leer. Das Ergebnis ist immer eine neue Liste oder ein neuer Text; der ursprüngliche Wert bleibt unverändert.
- `index_of`: In einem Text zählt jedes Zeichen einmal, auch ein Emoji. Ein leerer gesuchter Text `""` ergibt 0.
- `insert`: Der neue Wert kommt vor das Element an `position`. `-1` fügt vor dem letzten Element ein. Die Position `length(liste)` fügt den Wert am Ende an; in einer leeren Liste ist 0 erlaubt. Zum Anhängen wird dennoch `push` empfohlen. Alle anderen Positionen außerhalb der Liste sind ein Fehler.
- `shuffle` und `pick`: Beide verwenden denselben Zufall wie `random`. `shuffle` verändert die ursprüngliche Liste nicht. Die Kopie ist nicht tief: Enthaltene Listen und Datensätze werden weiterhin gemeinsam verwendet. `shuffle` einer leeren Liste ergibt eine leere Liste.
- `type`: Gibt genau einen dieser Texte zurück: `"number"`, `"text"`, `"boolean"`, `"nothing"`, `"list"`, `"record"`, `"function"`, `"input"` oder `"checkbox"`. Ein Bereich ist eine Liste. Eigene und eingebaute Funktionen sind beide `"function"`.

- `^`: Die Potenz bindet stärker als ein Vorzeichen davor, also ist `-2 ^ 2` gleich `-(2 ^ 2)`, das heißt `-4`. Mehrere `^` werden von rechts nach links gerechnet: `2 ^ 3 ^ 2` ist `2 ^ 9`, also 512. Ein negativer Exponent ergibt eine Bruchzahl: `2 ^ -1` ist 0.5.
- `remember`, `recall` und `forget`: Gespeicherte Werte bleiben erhalten, auch nach einem neuen Start des Programms. In der Spielwiese werden sie im Browser gespeichert. Außerhalb der Spielwiese, zum Beispiel mit Node.js, gilt der Speicher nur für einen Lauf, sofern der Aufrufer keinen eigenen Speicher übergibt. Gespeichert werden Zahlen, Text, Wahrheitswerte, `nothing`, Listen und Datensätze. Listen und Datensätze behalten ihren Aufbau. Ein Wert wird in höchstens 100.000 Zeichen gespeichert. Ist ein gespeicherter Wert beschädigt, meldet `recall` einen Fehler mit dem Hinweis auf `forget`.

## 13. Fehlermeldungen

Jede Fehlermeldung hat die Form `Line N: Beschreibung`. `N` ist die Zeilennummer, beginnend bei 1. Die Beschreibung ist englisch und enthält oft einen Vorschlag.

- **Fehler beim Lesen:** Lune liest das ganze Programm, bevor es startet. Bei einem Fehler wird nichts ausgeführt.
- **Fehler beim Ausführen:** Lune stoppt an der Fehlerstelle. Vorherige Ausgaben bleiben erhalten.

Entfernte Schreibweisen aus Version 0.2 führen zu einer Meldung, die die neue Schreibweise nennt. Siehe [Umstieg von 0.2](migration-0.3.md).

## 14. Grenzen zur Laufzeit

| Grenze | Wert |
| --- | --- |
| Arbeitsschritte | 200.000 |
| Laufzeit | ungefähr 2 Sekunden, ohne Wartezeit bei `ask` |
| Verschachtelte Aufrufe eigener Funktionen | 100 |
| Ausgabe | 2.000 Aufrufe von `print`, etwa 200.000 Zeichen |
| Text und Listen | 100.000 Zeichen bzw. Elemente |
| Gespeicherter Wert | 100.000 Zeichen je Wert; der Speicher des Browsers ist zusätzlich begrenzt |
| Verschachtelung beim Lesen | mehr als 100 Ebenen werden abgelehnt |
| Elemente auf einer Seite | 500 gleichzeitig; jeder Klick auf einen Knopf bekommt ein neues Budget für Schritte und Laufzeit |

Weitere Einzelheiten stehen unter [Aktuelle Grenzen](grenzen.md).

## 15. Grammatik (EBNF)

Schreibweise: `=` definiert, `|` bedeutet „oder“, `[ ]` bedeutet optional, `{ }` bedeutet beliebig oft, `( )` gruppiert, Anführungszeichen enthalten feste Zeichen. `NEWLINE` ist ein Zeilenende oder `;`.

```text
program        = { NEWLINE }, [ statement, { NEWLINE, statement } ], { NEWLINE } ;

statement      = let_statement
               | assignment
               | print_statement
               | if_statement
               | match_statement
               | while_statement
               | repeat_statement
               | for_statement
               | stop_statement
               | skip_statement
               | function_statement
               | return_statement
               | call_statement ;

let_statement  = "let", name, "=", expression ;
assignment     = target, ( "=" | "+=" | "-=" | "*=" | "/=" ), expression ;
target         = name, { index_or_field }
               | postfix_without_call, index_or_field, { index_or_field } ;
index_or_field = "[", expression, "]" | ".", name ;

print_statement    = "print", [ expression, { ",", expression } ] ;
if_statement       = "if", expression, "then", block,
                     { "else", "if", expression, "then", block },
                     [ "else", block ], "end" ;
match_statement    = "match", expression, NEWLINE, { NEWLINE },
                     { when_case, { NEWLINE } },
                     [ "else", block ], "end" ;
when_case          = "when", expression, { ",", expression }, "then", block ;
while_statement    = "while", expression, "do", block, "end" ;
repeat_statement   = "repeat", expression, "times", block, "end" ;
for_statement      = "for", name, "in", expression, [ "by", expression ], [ "do" ], block, "end" ;
stop_statement     = "stop" ;
skip_statement     = "skip" ;
function_statement = "function", name, "(", [ parameters ], ")", block, "end" ;
required_parameter = name ;
default_parameter  = name, "=", expression ;
parameters         = required_parameter, { ",", required_parameter }, { ",", default_parameter }
                   | default_parameter, { ",", default_parameter } ;
return_statement   = "return", [ expression ] ;
call_statement     = call ;

block          = NEWLINE, { statement, NEWLINE } ;

expression     = or_expression ;
or_expression  = and_expression, { "or", and_expression } ;
and_expression = not_expression, { "and", not_expression } ;
not_expression = "not", not_expression | equality ;
equality       = comparison, { ( "==" | "!=" ), comparison } ;
comparison     = range, { ( "<" | ">" | "<=" | ">=" | "in" | "not", "in" ), range } ;
range          = addition, [ "..", addition ] ;
addition       = multiplication, { ( "+" | "-" ), multiplication } ;
multiplication = unary, { ( "*" | "/" | "%" ), unary } ;
unary          = ( "-" | "+" ), unary | power ;
power          = postfix, [ "^", unary ] ;
postfix        = primary, { call_part | index_or_field } ;
call_part      = "(", [ expression, { ",", expression } ], [ "," ], ")" ;
call           = postfix ;   (* muss mindestens einen Aufruf enthalten *)

primary        = number
               | text
               | "true" | "false" | "nothing"
               | name
               | "(", expression, ")"
               | list
               | record ;

list           = "[", [ expression, { ",", expression } ], [ "," ], "]" ;
record         = "{", [ entry, { ",", entry } ], [ "," ], "}" ;
entry          = ( name | text ), ":", expression ;

number         = digit, { digit }, [ ".", digit, { digit } ] | ".", digit, { digit } ;
text           = '"', { character | escape | interpolation | "{{" | "}}" }, '"'
               | "'", { character | escape | interpolation | "{{" | "}}" }, "'" ;
interpolation  = "{", expression, "}" ;
escape         = "\n" | "\t" | "\\" | '\"' | "\'" ;

name           = ( letter | "_" ), { letter | digit | "_" } ;

(* "match" und "when" sind Kontextwörter und dürfen auch als name vorkommen. *)
digit          = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
letter         = (* ein Unicode-Buchstabe *) ;
```

Zeilenumbrüche innerhalb von Klammern und nach Operatoren sind erlaubt, auch wenn die Grammatik sie nicht einzeln aufführt. Kommentare und Leerraum zwischen den Teilen sind weggelassen.

[Zurück zur Übersicht](README.md)
