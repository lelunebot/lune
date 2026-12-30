# Änderungen

Hier steht, was sich in jeder Version von Lune geändert hat. Die neueste Version steht oben.

## v0.2.0 – veröffentlicht – 2026-12-30

### Sprache

- `stop` beendet die innerste Schleife, `skip` springt zum nächsten Durchlauf. Beide funktionieren in `repeat`, `for`, `for each` und `while`. Außerhalb einer Schleife gibt es eine Fehlermeldung.
- `for each element in liste` geht alle Elemente einer Liste oder alle Zeichen eines Textes durch. Ein `do` nach dem Kopf ist optional.
- Vergleiche mit Wörtern: `is`, `is not`, `is greater than`, `is less than`, `is at least` und `is at most`. Die Zeichen `==`, `!=`, `>`, `<`, `>=` und `<=` funktionieren weiterhin.
- `contains` prüft, ob eine Liste einen Wert oder ein Text einen Teiltext enthält.
- Neue eingebaute Funktionen: `uppercase`, `lowercase`, `trim`, `split`, `join`, `replace`, `reverse`, `sort`, `range`, `sum`, `min`, `max` und `slice`.
- `for i from 10 to 1` zählt jetzt rückwärts, statt einen Fehler zu melden. Mit `by` lässt sich die Schrittweite festlegen, zum Beispiel `for i from 0 to 10 by 2`. Negative Schrittweiten sind erlaubt, `by 0` ist ein Fehler.
- Neue reservierte Wörter: `stop`, `skip`, `each`, `in`, `is`, `greater`, `less`, `than`, `least`, `most`, `contains` und `by`.
- Alle übrigen Programme aus Version 0.1 funktionieren weiterhin.
- Fehlermeldungen schlagen beim Lesen zuerst eine ähnliche eigene Variable oder Funktion vor, erst danach eine eingebaute Funktion. Beim Ändern einer unbekannten Variablen werden nur eigene Namen vorgeschlagen.

### Spielwiese

- Syntaxhervorhebung im Editor für Befehle, Text, Zahlen und Kommentare. Das Eingabefeld bleibt ein normales Textfeld, damit das Tippen auf dem Handy funktioniert.
- Eine Leiste mit Wort-Schaltflächen wie `let`, `print`, `if`, `then`, `else`, `end`, `repeat`, `times`, `for each`, `in`, `function`, `return` und `is`, zusätzlich zu den bisherigen Zeichen. Die Leiste lässt sich seitlich scrollen.
- Automatisches Einrücken nach der Eingabetaste.
- Schaltfläche **Teilen**: erstellt einen Link, der das Programm enthält, und kopiert ihn. Wer den Link öffnet, sieht das Programm im Editor.
- Versionsanzeige: „Version 0.2“.

### Dokumentation

- Neue Seite [Text bearbeiten](sprache/text.md) und Beschreibungen aller neuen Funktionen in der deutschen Dokumentation.

## v0.1.0 – erste Version (v1) – 2026-12-30

Erste veröffentlichte Version von Lune.

- Englische Befehle für Ausgabe, Variablen, Rechnungen, Vergleiche und logische Verknüpfungen
- Entscheidungen mit `if`, `else if` und `else`
- Schleifen mit `repeat`, `for` und `while`
- Eigene Funktionen mit `function`, `return` und Rekursion
- Listen und acht eingebaute Funktionen
- Spielwiese für Browser auf dem Handy und am Computer, mit acht Beispielen, automatischem Speichern und `.lune`-Dateien
- Englische Fehlermeldungen mit Zeilenangabe und Korrekturvorschlägen
- Deutsche Dokumentation
- Lune-Logo, auch in der Spielwiese eingebunden
