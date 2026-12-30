# Lune-Dokumentation

**Stand: Lune v0.2.0**

Lune ist eine kleine Programmiersprache für Anfänger. Die Befehle sind englische Wörter. Diese Dokumentation erklärt sie auf Deutsch, Schritt für Schritt. Vorkenntnisse brauchst du nicht.

- [Erste Schritte](erste-schritte.md): die Spielwiese benutzen und dein erstes Programm starten

## Die Sprache

| Thema | Worum es geht |
| --- | --- |
| [Ausgabe und Kommentare](sprache/ausgabe-und-kommentare.md) | `print`, Sonderzeichen im Text, Kommentare mit `#` |
| [Variablen und Werte](sprache/variablen-und-werte.md) | `let`, Zahlen, Text, Wahrheitswerte, `nothing` und Gültigkeitsbereiche |
| [Rechnen und Vergleichen](sprache/rechnen-und-vergleichen.md) | Rechenzeichen, Vergleiche mit Zeichen oder Wörtern, `contains`, `and`, `or` und `not` |
| [Entscheidungen](sprache/entscheidungen.md) | `if`, `else if` und `else` |
| [Schleifen](sprache/schleifen.md) | `repeat`, `for`, `for each` und `while`, rückwärts zählen, `by`, `stop` und `skip` |
| [Funktionen](sprache/funktionen.md) | Eigene Funktionen mit `function` und `return`, Rekursion |
| [Listen](sprache/listen.md) | Mehrere Werte speichern und bearbeiten, auch sortieren, umdrehen und durchsuchen |
| [Text bearbeiten](sprache/text.md) | Text umwandeln, zerlegen, verbinden, ersetzen und durchsuchen |
| [Eingebaute Funktionen](sprache/eingebaute-funktionen.md) | Alle 21 fertigen Funktionen, auch `ask` für Eingaben |
| [Fehlermeldungen](sprache/fehlermeldungen.md) | Fehler verstehen und beheben |

## Weitere Seiten

- [Aktuelle Grenzen](grenzen.md): was Lune noch nicht kann und welche Schutzgrenzen es gibt
- [Änderungen](changelog.md): was in welcher Version neu ist

## So liest du die Beispiele

Du kannst jeden Lune-Codeblock vollständig in die Spielwiese kopieren und auf **Starten** klicken. Viele Beispiele werden direkt von einem Block mit der erwarteten Ausgabe gefolgt. Codeblöcke, die absichtlich einen Fehler zeigen, sind im Text entsprechend gekennzeichnet.

Die ganze Grundanleitung auf einer einzigen Seite findest du außerdem in [GUIDE.md](../GUIDE.md).

## Kleine Übungen

1. Ändere das erste Beispiel der Spielwiese so, dass es deinen Namen ausgibt.
2. Gib mit einer Schleife alle Zahlen von 1 bis 10 aus und dazu jeweils das Doppelte.
3. Schreibe eine Funktion `add(a, b)`, die zwei Zahlen addiert.
4. Erstelle eine Liste mit deinen Lieblingsessen und gib alle aus.
5. Spiele das Beispiel „Zahlen raten“ und gib dir danach mehr Versuche.

## Diese Dokumentation pflegen

Diese Dokumentation wächst mit jeder Version von Lune mit:

1. Das betroffene Thema unter `docs/sprache/` aktualisieren oder eine neue Seite anlegen und hier verlinken.
2. Was jetzt möglich ist, aus [Aktuelle Grenzen](grenzen.md) streichen.
3. Einen neuen Eintrag ganz oben in [Änderungen](changelog.md) ergänzen und den Stand auf dieser Seite anpassen.
4. Die Beispiele prüfen: `node docs/check-examples.js` im Hauptordner des Projekts führt alle Lune-Codeblöcke mit dem Interpreter aus.

Kennzeichnung der Codeblöcke für diese Prüfung: `lune` steht für ein Programm, das funktioniert, `lune-error` für ein Programm, das absichtlich einen Fehler erzeugt. Folgt direkt danach der Text „Ausgabe:“ oder „Fehlermeldung:“ und ein `text`-Block, wird auch dessen Inhalt geprüft.

[Zurück zur Startseite](../README.md)
