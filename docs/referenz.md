# Lune-Referenz

**Stand: Lune v0.3.0**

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
| `then` | Steht nach der Bedingung von `if` und `else if` (erforderlich) |
| `else` | Anderer Zweig einer Entscheidung; `else if` für eine weitere Bedingung |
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
| 3 | `-`, `+` (Vorzeichen) | Vorzeichen | rechts |
| 4 | `*`, `/`, `%` | Multiplikation, Division, Rest | links |
| 5 | `+`, `-` | Addition, Subtraktion, Verbinden | links |
| 6 | `..` | Bereich | – (nicht verkettbar) |
| 7 | `<`, `>`, `<=`, `>=`, `in`, `not in` | Vergleiche | links |
| 8 | `==`, `!=` | Gleichheit | links |
| 9 | `not` | Logische Umkehrung | rechts |
| 10 | `and` | Logisches Und | links |
| 11 | `or` | Logisches Oder | links |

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
function name(parameter, parameter)
  ...
  return ausdruck
end
```

- Die Parameterliste darf leer sein.
- `return` beendet die Funktion. Ohne Wert oder ohne `return` gibt die Funktion `nothing` zurück.
- `return` ist nur innerhalb einer Funktion erlaubt.
- Eine Funktion muss erstellt sein, bevor sie aufgerufen wird.
- Funktionen können sich selbst aufrufen (Rekursion) und als Werte verwendet werden.

### Ausdruck als Anweisung

Ein Aufruf darf allein als Anweisung stehen, zum Beispiel `push(items, 3)`. Andere Ausdrücke allein sind ein Fehler.

## 8. Gültigkeitsbereiche

- Das ganze Programm hat einen äußeren Bereich.
- Jeder Block (`if`-Zweig, Schleife, Funktion) hat einen eigenen Bereich. Eine Variable, die dort mit `let` erstellt wird, verschwindet am `end`.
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
| `slice(wert, start, ende)` | Ausschnitt einer Liste oder eines Textes von `start` bis vor `ende` | Positionen negativ oder keine ganzen Zahlen sind |
| `keys(datensatz)` | Liste der Schlüssel | kein Datensatz übergeben wird |
| `values(datensatz)` | Liste der Werte | kein Datensatz übergeben wird |
| `remove(datensatz, schlüssel)` | entfernt das Feld | kein Datensatz übergeben wird |

Eine falsche Anzahl von Argumenten ist immer ein Fehler.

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
| Verschachtelung beim Lesen | mehr als 100 Ebenen werden abgelehnt |

Weitere Einzelheiten stehen unter [Aktuelle Grenzen](grenzen.md).

## 15. Grammatik (EBNF)

Schreibweise: `=` definiert, `|` bedeutet „oder“, `[ ]` bedeutet optional, `{ }` bedeutet beliebig oft, `( )` gruppiert, Anführungszeichen enthalten feste Zeichen. `NEWLINE` ist ein Zeilenende oder `;`.

```text
program        = { NEWLINE }, [ statement, { NEWLINE, statement } ], { NEWLINE } ;

statement      = let_statement
               | assignment
               | print_statement
               | if_statement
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
while_statement    = "while", expression, "do", block, "end" ;
repeat_statement   = "repeat", expression, "times", block, "end" ;
for_statement      = "for", name, "in", expression, [ "by", expression ], [ "do" ], block, "end" ;
stop_statement     = "stop" ;
skip_statement     = "skip" ;
function_statement = "function", name, "(", [ name, { ",", name } ], ")", block, "end" ;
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
unary          = ( "-" | "+" ), unary | postfix ;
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
digit          = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
letter         = (* ein Unicode-Buchstabe *) ;
```

Zeilenumbrüche innerhalb von Klammern und nach Operatoren sind erlaubt, auch wenn die Grammatik sie nicht einzeln aufführt. Kommentare und Leerraum zwischen den Teilen sind weggelassen.

[Zurück zur Übersicht](README.md)
