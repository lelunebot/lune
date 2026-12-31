# Aktuelle Grenzen

**Stand: Lune v0.7.0**

Lune ist eine erste, kleine Version zum Lernen. Sie läuft im Browser oder mit Node.js.

## Was es noch nicht gibt

| Fehlt in dieser Version | Was du stattdessen tun kannst |
| --- | --- |
| Imports: Code aus anderen Dateien laden | Das ganze Programm in eine Datei schreiben |
| Grafiken oder Zugriff auf Dateien und das Internet aus einem Lune-Programm | Das Programm gibt Text aus und kann mit `ask` Eingaben abfragen |
| Bilder, Farben, eigenes HTML oder Speichern auf Webseiten | Einfache Seiten mit Überschriften, Absätzen, Knöpfen, Textfeldern und Kontrollkästchen sind möglich, siehe [Webseiten](sprache/webseiten.md) |

Diese Version hat außerdem keine Klassen und keine Möglichkeit, Fehler im Lune-Programm selbst abzufangen.

## Regeln, die du beachten musst

- **Gültigkeitsbereiche:** Variablen, die in einem `if`, einem `match`, einer Schleife oder einer Funktion mit `let` erstellt werden, gibt es nur innerhalb dieses Blocks.
- **`for`-Schleifen:** `for name in werte` geht Listen, Text, die Schlüssel eines Datensatzes oder einen Bereich durch. Bei einem Bereich müssen Start und Ende ganze Zahlen sein. Ohne `by` ist die Schrittweite 1, oder -1, wenn der Start größer als das Ende ist. Mit `by` bestimmst du die Schrittweite; sie muss eine ganze Zahl ungleich 0 sein. Zeigt die Schrittweite vom Ende weg, wird die Schleife kein einziges Mal ausgeführt.
- **`then` und `do`:** Nach der Bedingung von `if` und `else if` sowie nach den Werten von `when` steht `then`, nach der Bedingung von `while` steht `do`.
- **`match`:** Vergleicht nur auf Gleichheit wie mit `==`. Für Bedingungen wie `score >= 10` wird `if` verwendet. `else` ist optional und steht immer am Ende.
- **`stop` und `skip`:** Diese Befehle wirken nur auf die innerste Schleife und sind außerhalb einer Schleife ein Fehler. Eine Funktion kann mit `stop` oder `skip` keine Schleife außerhalb dieser Funktion verlassen, auch wenn sie innerhalb einer Schleife definiert wurde. Das ist ein Fehler.
- **Bereiche:** `start..ende` ergibt eine Liste. Beide Grenzen müssen ganze Zahlen sein. Ist der Start größer als das Ende, zählt der Bereich rückwärts. In einer `for`-Schleife wird ein Bereich Zahl für Zahl durchlaufen.
- **Indexe:** Die erste Position ist 0. Negative Positionen zählen vom Ende: `-1` ist das letzte Element.
- **Datensätze:** Die Schlüssel behalten die Reihenfolge, in der sie hinzugefügt wurden. Ein Schlüssel darf in einem Datensatz-Literal nur einmal stehen. Das Lesen eines fehlenden Feldes ist ein Fehler. Ein neues Feld entsteht, wenn du ihm einen Wert zuweist.
- **Einsetzung im Text:** `{` und `}` im Text haben eine besondere Bedeutung. Eine einzelne Klammer schreibst du als `{{` oder `}}`.
- **`split`:** Ohne Trennzeichen wird an Leerzeichen, Tabulatoren und Zeilenumbrüchen getrennt. Ein leeres Trennzeichen `""` zerlegt den Text in einzelne Zeichen.
- **Standardwerte:** Parameter mit Standardwert stehen nach allen Parametern ohne Standardwert. Benannte Argumente beim Aufruf gibt es nicht; Werte werden der Reihe nach übergeben.
- **`replace`:** Der gesuchte Text darf nicht leer sein, sonst gibt es einen Fehler.
- **Leere Listen:** `sum([])` ergibt 0. `min([])`, `max([])` und `pick([])` führen zu einem Fehler.
- **`slice`:** Die Positionen müssen ganze Zahlen sein. Negative Positionen zählen wie bei Indexen vom Ende: `-1` ist die Position des letzten Elements bzw. Zeichens, `-2` die des vorletzten. Das Ende selbst gehört weiterhin nicht zum Ausschnitt. Liegt eine Position hinter dem Ende, wird das Ende verwendet. Liegt eine negative Position vor dem Anfang, wird der Anfang verwendet. Ist der Start gleich dem Ende oder liegt er dahinter, ist das Ergebnis leer.
- **Reservierte Wörter:** `print`, `let`, `if`, `then`, `else`, `end`, `while`, `do`, `repeat`, `times`, `for`, `in`, `by`, `function`, `return`, `true`, `false`, `nothing`, `and`, `or`, `not`, `stop` und `skip`. Sie können nicht als Variablennamen verwendet werden. `match` und `when` sind Kontextwörter und können weiterhin als Namen verwendet werden. `each`, `from`, `to`, `is`, `greater`, `less`, `than`, `least`, `most` und `contains` sind seit Version 0.3 nicht mehr reserviert.
- **Gespeicherte Werte:** `remember` speichert Zahlen, Text, Wahrheitswerte, `nothing`, Listen und Datensätze. In der Spielwiese bleiben sie im Browser, außerhalb davon gelten sie nur für einen Lauf. Funktionen und Textfelder lassen sich nicht speichern. Siehe [Werte merken](sprache/merken.md).
- **Bedingungen:** `if`, `while`, `and`, `or` und `not` brauchen echte Wahrheitswerte `true` oder `false`.
- **Listenpositionen:** Die erste Position ist 0. Negative Positionen zählen vom Ende.
- **Text:** Einzelne Zeichen eines Textes können nicht direkt geändert werden. Ein Text in Anführungszeichen muss in derselben Zeile enden.

## Schutzgrenzen

Damit ein fehlerhaftes Programm den Browser nicht dauerhaft blockiert, gelten pro Programmstart diese Grenzen:

| Grenze | Wert |
| --- | --- |
| Arbeitsschritte | 200.000 Schritte. Ein Schritt ist mehr als eine Zeile: Auch die Berechnung einzelner Werte zählt mit. |
| Laufzeit | Ungefähr 2 Sekunden. Lune prüft die Zeit regelmäßig, deshalb kann das Programm etwas später anhalten. Wartezeit bei `ask` zählt nicht mit. |
| Verschachtelte Funktionsaufrufe | 100 gleichzeitig aktive Aufrufe eigener Funktionen |
| Ausgabe | Höchstens 2.000 Aufrufe von `print` und insgesamt höchstens etwa 200.000 Zeichen. Ein `print` mit `\n` kann mehrere sichtbare Zeilen erzeugen. |
| Text und Listen | Ein einzelner verbundener Text und eine einzelne Liste können bis zu 100.000 Zeichen bzw. Elemente enthalten. |
| Verschachtelter Code | Sehr tief verschachtelter Code wird mit einem Fehler abgelehnt (mehr als 100 Verschachtelungsebenen beim Lesen oder zu tiefe Ausdrucksbäume). |
| Dateien öffnen | Die Spielwiese öffnet Dateien bis 1 MB. |
| Seite | Eine Seite kann höchstens 500 Elemente gleichzeitig haben. Jeder Klick auf einen Knopf bekommt ein neues Budget für Schritte und Laufzeit. |

Zahlen sind Gleitkommazahlen wie in JavaScript. Sehr große Ergebnisse, die keine gültige endliche Zahl mehr ergeben, führen zu einem Fehler. Manche Dezimalrechnungen sind leicht ungenau; siehe [Rechnen und Vergleichen](sprache/rechnen-und-vergleichen.md).

Bei jedem neuen Start beginnen die Zähler für Schritte und Ausgabe wieder bei null.

[Zurück zur Übersicht](README.md)
