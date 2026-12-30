# Aktuelle Grenzen

**Stand: Lune v0.1.0 (erste Version)**

Lune ist eine erste, kleine Version zum Lernen. Sie läuft im Browser oder mit Node.js.

## Was es noch nicht gibt

| Fehlt in dieser Version | Was du stattdessen tun kannst |
| --- | --- |
| Dictionaries oder Objekte (Werte unter eigenen Schlüsseln speichern) | Einzelne Variablen oder [Listen](sprache/listen.md) verwenden |
| Imports: Code aus anderen Dateien laden | Das ganze Programm in eine Datei schreiben |
| `break` und `continue` | Eine [`while`-Schleife mit einer zusätzlichen Bedingung](sprache/schleifen.md) verwenden; `return` beendet eine ganze Funktion |
| Direktes Durchlaufen einer Liste mit `for` | Mit `for` über die Positionen zählen |
| Rückwärts oder in anderen Schritten zählen mit `for` | `while` verwenden |
| Potenzrechnung mit eigenem Operator | Mehrfach multiplizieren oder eine Schleife verwenden |
| Grafiken, Webseiten-Erstellung oder Zugriff auf Dateien und das Internet aus einem Lune-Programm | Das Programm gibt Text aus und kann mit `ask` Eingaben abfragen |

Diese Version hat außerdem keine Klassen, keine Standardwerte für Funktionsparameter und keine Möglichkeit, Fehler im Lune-Programm selbst abzufangen.

## Regeln, die du beachten musst

- **Gültigkeitsbereiche:** Variablen, die in einem `if`, einer Schleife oder einer Funktion mit `let` erstellt werden, gibt es nur innerhalb dieses Blocks.
- **`for`-Schleifen:** Start und Ende müssen ganze Zahlen sein. Die Schleife zählt nur in Einerschritten aufwärts, einschließlich Start und Ende. Ein Start, der größer als das Ende ist, führt zu einem Fehler.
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
