# Aktuelle Grenzen

**Stand: Lune v0.2.0**

Lune ist eine erste, kleine Version zum Lernen. Sie läuft im Browser oder mit Node.js.

## Was es noch nicht gibt

| Fehlt in dieser Version | Was du stattdessen tun kannst |
| --- | --- |
| Dictionaries oder Objekte (Werte unter eigenen Schlüsseln speichern) | Einzelne Variablen oder [Listen](sprache/listen.md) verwenden |
| Imports: Code aus anderen Dateien laden | Das ganze Programm in eine Datei schreiben |
| Potenzrechnung mit eigenem Operator | Mehrfach multiplizieren oder eine Schleife verwenden |
| Grafiken, Webseiten-Erstellung oder Zugriff auf Dateien und das Internet aus einem Lune-Programm | Das Programm gibt Text aus und kann mit `ask` Eingaben abfragen |

Diese Version hat außerdem keine Klassen, keine Standardwerte für Funktionsparameter und keine Möglichkeit, Fehler im Lune-Programm selbst abzufangen.

## Regeln, die du beachten musst

- **Gültigkeitsbereiche:** Variablen, die in einem `if`, einer Schleife oder einer Funktion mit `let` erstellt werden, gibt es nur innerhalb dieses Blocks.
- **`for`-Schleifen:** Start und Ende müssen ganze Zahlen sein. Ohne `by` zählt die Schleife in Einerschritten, aufwärts oder rückwärts, einschließlich Start und Ende. Mit `by` bestimmst du die Schrittweite; sie muss eine ganze Zahl ungleich 0 sein. Zeigt die Schrittweite vom Ende weg, wird die Schleife kein einziges Mal ausgeführt.
- **`stop` und `skip`:** Diese Befehle wirken nur auf die innerste Schleife und sind außerhalb einer Schleife ein Fehler. Eine Funktion kann mit `stop` oder `skip` keine Schleife außerhalb dieser Funktion verlassen, auch wenn sie innerhalb einer Schleife definiert wurde. Das ist ein Fehler.
- **`for each`:** Die Schleife geht eine Kopie der Liste vom Anfang der Schleife durch. Änderungen an der Liste während der Schleife ändern nicht mehr, welche Elemente durchlaufen werden. Innere Listen werden dabei nicht kopiert.
- **`range(a, b)`:** Ist `a` größer als `b`, zählt die Liste rückwärts bis `b`.
- **`split`:** Ohne Trennzeichen wird an Leerzeichen, Tabulatoren und Zeilenumbrüchen getrennt. Ein leeres Trennzeichen `""` zerlegt den Text in einzelne Zeichen.
- **`replace`:** Der gesuchte Text darf nicht leer sein, sonst gibt es einen Fehler.
- **Leere Listen:** `sum([])` ergibt 0. `min([])` und `max([])` führen zu einem Fehler.
- **`slice`:** Die Positionen müssen ganze Zahlen ab 0 sein. Negative Positionen sind ein Fehler. Positionen hinter dem Ende werden auf das Ende gesetzt. Ist der Start größer als das Ende, ist das Ergebnis leer.
- **Reservierte Wörter:** Seit Version 0.2 sind zusätzlich `stop`, `skip`, `each`, `in`, `is`, `greater`, `less`, `than`, `least`, `most`, `contains` und `by` reserviert. Sie können nicht als Variablennamen verwendet werden. Ältere Programme, die einen dieser Namen für eine Variable benutzen, müssen angepasst werden.
- **Bedingungen:** `if`, `while`, `and`, `or` und `not` brauchen echte Wahrheitswerte `true` oder `false`.
- **Listenpositionen:** Die erste Position ist 0. Negative Positionen sind nicht erlaubt.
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

Zahlen sind Gleitkommazahlen wie in JavaScript. Sehr große Ergebnisse, die keine gültige endliche Zahl mehr ergeben, führen zu einem Fehler. Manche Dezimalrechnungen sind leicht ungenau; siehe [Rechnen und Vergleichen](sprache/rechnen-und-vergleichen.md).

Bei jedem neuen Start beginnen die Zähler für Schritte und Ausgabe wieder bei null.

[Zurück zur Übersicht](README.md)
