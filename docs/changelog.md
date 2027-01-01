# Änderungen

Hier steht, was sich in jeder Version von Lune geändert hat. Die neueste Version steht oben.

## v0.7.0 – veröffentlicht – 2026-12-31

Version 0.7 bringt Potenzen, gespeicherte Werte und Kontrollkästchen auf Webseiten.

### Sprache

- Neu: `^` rechnet Potenzen, zum Beispiel `2 ^ 10` ergibt 1024. `^` bindet stärker als ein Minuszeichen davor (`-2 ^ 2` ist -4) und wird von rechts nach links gerechnet (`2 ^ 3 ^ 2` ist 512). Siehe [Rechnen und Vergleichen](sprache/rechnen-und-vergleichen.md).
- Neu: `remember(name, wert)` speichert einen Wert, `recall(name)` liest ihn, `forget(name)` löscht ihn. Gespeichert werden Zahlen, Text, Wahrheitswerte, `nothing`, Listen und Datensätze. Siehe [Werte merken](sprache/merken.md).
- Neu: `checkbox(beschriftung)` fügt ein Kontrollkästchen zur Seite hinzu. `value_of` gibt `true` oder `false` zurück. `type` gibt dafür `"checkbox"` zurück.
- Die Namen `checkbox`, `remember`, `recall` und `forget` sind eingebaute Funktionen. Programme, die diese Namen als eigene Variablen verwenden, müssen sie umbenennen.

### Spielwiese

- Das Zeichen `^` ist in der Zeichenleiste und in der Farbhervorhebung enthalten.
- Gespeicherte Werte bleiben im Browser erhalten, unter einem eigenen Präfix, damit sie nicht mit anderen Daten der Seite zusammenfallen.
- Kontrollkästchen erscheinen auf der Seite als Häkchenfeld mit Beschriftung.
- Neues Beispiel „19. Potenzen“, „20. Ein Zähler, der sich merkt“ und „21. Kontrollkästchen“. Das Fehler-Beispiel heißt weiterhin „18. Einen Fehler entdecken“.
- Neue Beispiele für Seiten und Programme: „22. Quiz mit gemerktem Bestwert“, „23. Zinsrechner“, „24. Einkaufsliste“, „25. Zahlen raten“, „26. Zufällige Karte“ und „27. Packliste“.

### Lernkurs

- Neu: Der Knopf **🎓 Lernen** in der Spielwiese öffnet einen Kurs mit 14 Lektionen, auf Deutsch und Englisch. Jede Lektion hat Erklärung, Aufgabe, Tipp und Lösung. **Prüfen** führt dein Programm aus und klickt bei Seiten auch die Knöpfe. Der Fortschritt bleibt im Browser, dein eigenes Programm bleibt unverändert.

### Dokumentation

- Neue Seite [Werte merken](sprache/merken.md). [Rechnen und Vergleichen](sprache/rechnen-und-vergleichen.md), [Webseiten](sprache/webseiten.md), [Eingebaute Funktionen](sprache/eingebaute-funktionen.md), [Referenz](referenz.md) und [Grenzen](grenzen.md) aktualisiert.
- Die Anzahl der eingebauten Funktionen ist jetzt 43.

## v0.6.0 – veröffentlicht – 2026-12-30

Version 0.6 bringt die ersten Befehle für Webseiten.

### Sprache

- Neu: `heading(inhalt)` fügt eine Überschrift hinzu, `paragraph(inhalt)` einen Absatz. Werte werden wie bei `print` in Text umgewandelt.
- Neu: `button(beschriftung, aktion)` fügt einen Knopf hinzu. `aktion` ist eine Funktion ohne Pflicht-Parameter, die beim Klicken aufgerufen wird. Sie wird mit ihrem Namen ohne Klammern übergeben.
- Neu: `input(beschriftung)` fügt ein Textfeld hinzu und gibt es zurück. `value_of(feld)` liest den Text, der gerade darin steht.
- Neu: `clear_page()` entfernt alles von der Seite. Ein gespeichertes Textfeld bleibt danach mit `value_of` lesbar.
- Ein Textfeld ist eine neue Wertart: `type` gibt dafür `"input"` zurück.
- Die Namen `heading`, `paragraph`, `button`, `input`, `value_of` und `clear_page` können nicht mehr als eigene Variablen-, Parameter- oder Funktionsnamen verwendet werden. `input` und `button` sind häufige Namen; nimm stattdessen zum Beispiel `answer` oder `start_button`.
- Eine Seite kann höchstens 500 Elemente gleichzeitig haben. Jeder Klick bekommt ein neues Budget für Schritte und Laufzeit.

### Spielwiese

- Neuer Bereich **Seite**, der nur erscheint, wenn das Programm eine Seite aufgebaut hat. Knöpfe funktionieren, und eingetippter Text bleibt beim Neuzeichnen erhalten, solange die Seite nicht geleert wird.
- Fehler in der Funktion eines Knopfes werden unter der Seite angezeigt.
- Die Kurzübersicht der Befehle enthält die Webseiten-Befehle.
- Neue Beispiele „16. Profilseite“ und „17. Zähler mit Knöpfen“. Das Fehler-Beispiel heißt jetzt „18. Einen Fehler entdecken“.
- Versionsanzeige: „Version 0.6“.

### Dokumentation

- Neue Seite [Webseiten](sprache/webseiten.md). [Sprachsystem](sprachsystem.md), [Referenz](referenz.md), [Eingebaute Funktionen](sprache/eingebaute-funktionen.md), [Grenzen](grenzen.md), README und Guide aktualisiert.

## v0.5.0 – veröffentlicht – 2026-12-30

Version 0.5 ergänzt die Auswahl mit `match`.

### Sprache

- Neu: `match` wählt anhand eines Wertes einen Zweig aus. `when ... then` nennt einen oder mehrere Werte, ein optionales `else` fängt alle übrigen Werte ab. Siehe [Auswählen mit match](sprache/match.md).
- `match` und `when` sind Kontextwörter und nicht reserviert. Bestehende Programme, die diese Wörter als Namen verwenden, funktionieren weiterhin.

### Spielwiese

- `match` und `when` werden als Befehlswörter eingefärbt.
- Automatische Einrückung nach dem Kopf von `match`.
- Neue Knöpfe für `match` und `when`, erweiterte Kurzübersicht der Befehle.
- Neues Beispiel „Ampel mit match“.
- Versionsanzeige: „Version 0.5“.

### Dokumentation

- Neue Seite [Auswählen mit match](sprache/match.md). [Sprachsystem](sprachsystem.md), [Referenz](referenz.md), [Stil-Guide](stil.md), [Grenzen](grenzen.md), README und Guide aktualisiert.

## v0.4.0 – veröffentlicht – 2026-12-30

Version 0.4 ergänzt neue Funktionen und Standardwerte für Parameter.

### Sprache

- Neue Rechenfunktionen: `sqrt`, `abs`, `floor` und `ceil`.
- Neue Funktionen für Listen und Text: `index_of`, `insert`, `shuffle` und `pick`.
- Neu: `type(wert)` gibt die Art eines Wertes zurück.
- Neue Funktionsparameter mit Standardwert: `function greet(name = "friend")`. Standardwerte werden beim Aufruf berechnet.
- `slice` erlaubt negative Positionen, die vom Ende zählen.
- Datensätze: Festgelegt ist, dass Schlüssel die Reihenfolge ihres Hinzufügens behalten. Ein doppelter Schlüssel in einem Datensatz-Literal ist jetzt ein Fehler.
- Die Namen der neun neuen eingebauten Funktionen können nicht mehr als eigene Variablen-, Parameter- oder Funktionsnamen verwendet werden.

### Spielwiese

- Neues Beispiel „Quiz und Würfel“.
- Erweiterte Kurzübersicht der Befehle.
- Versionsanzeige: „Version 0.4“.

### Dokumentation

- [Referenz](referenz.md), [eingebaute Funktionen](sprache/eingebaute-funktionen.md), [Funktionen](sprache/funktionen.md), [Listen](sprache/listen.md), [Datensätze](sprache/records.md) und [Grenzen](grenzen.md) aktualisiert.

## v0.3.0 – veröffentlicht – 2026-12-30

Version 0.3 führt das [Lune-Sprachsystem](sprachsystem.md) ein: **Zeichen zum Rechnen, Vergleichen und für Daten, Wörter für den Ablauf und für Blöcke.** Für jedes Konzept gibt es genau eine empfohlene Schreibweise.

### Sprache

- Vergleiche werden nur noch mit Zeichen geschrieben: `==`, `!=`, `<`, `>`, `<=`, `>=`. Die Wortvergleiche aus Version 0.2 wurden entfernt und führen zu einer Fehlermeldung, die die neue Schreibweise nennt.
- Neuer Operator `in` mit derselben Rangstufe wie die Vergleiche: `wert in liste`, `teil in text`, `schlüssel in datensatz`. Dazu `not in`. Er ersetzt den Operator `contains`.
- `for name in werte` geht Listen, Text, die Schlüssel eines Datensatzes und Bereiche durch. Es ersetzt `for each`.
- Bereiche `start..ende` mit beiden Grenzen, auch rückwärts. In `for`-Schleifen: `for count in 1..10`, `for countdown in 10..1`, `for even_number in 0..10 by 2`. Bereiche in Schleifen werden Zahl für Zahl durchlaufen.
- Die alte Zählschleife mit `from` und `to` wurde entfernt und führt zu einer Fehlermeldung mit der neuen Schreibweise.
- Zusammengesetzte Zuweisung `+=`, `-=`, `*=`, `/=` für Variablen, Listenelemente und Datensatzfelder. `+=` hängt bei Text an.
- Datensätze: `{ name: "Sam", score: 0 }`, Zugriff mit `person.name` oder `person["full name"]`, neue Felder durch Zuweisung, `keys`, `values`, `remove`, `length`.
- Einsetzung im Text: `"Hi {name}, you have {score} points"`. `{{` und `}}` ergeben einzelne geschweifte Klammern.
- Negative Indexe: `liste[-1]` ist das letzte Element, auch bei Text.
- `then` nach `if` und `else if` sowie `do` nach `while` bleiben erforderlich wie in Version 0.2.
- Nicht mehr reserviert: `each`, `from`, `to`, `is`, `greater`, `less`, `than`, `least`, `most`, `contains`.

### Spielwiese

- Werkzeugleiste mit den Wörtern und Zeichen des neuen Systems. Die Schaltflächen für `for each` und `is` entfallen.
- Syntaxhervorhebung für die neuen Schlüsselwörter, Operatoren, Einsetzungen im Text und Schlüssel von Datensätzen.
- Automatisches Einrücken auch nach `for` … `in`.
- Versionsanzeige: „Version 0.3“.
- Das offizielle Code-Farbschema „Lune Mono“ verwendet nur die einfarbige Palette. Siehe [Farben und Code-Design](design/farben.md).

### Dokumentation

- Neu: [Sprachsystem](sprachsystem.md), [Referenz](referenz.md) mit Grammatik, [Stil-Guide](stil.md), [Umstieg von 0.2](migration-0.3.md), [Datensätze](sprache/records.md) und [Farben und Code-Design](design/farben.md).
- Alle Seiten verwenden die neue Schreibweise und beschreibende Namen.

## v0.2.0 – veröffentlicht – 2026-12-30

### Sprache

- `stop` beendet die innerste Schleife, `skip` springt zum nächsten Durchlauf. Beide funktionieren in `repeat`, `for`, `for each` und `while`. Außerhalb einer Schleife gibt es eine Fehlermeldung.
- `for each element in liste` geht alle Elemente einer Liste oder alle Zeichen eines Textes durch. Ein `do` nach dem Kopf ist optional.
- Vergleiche mit Wörtern: `is`, `is not`, `is greater than`, `is less than`, `is at least` und `is at most`. Die Zeichen `==`, `!=`, `>`, `<`, `>=` und `<=` funktionieren weiterhin.
- `contains` prüft, ob eine Liste einen Wert oder ein Text einen Teiltext enthält.
- Neue eingebaute Funktionen: `uppercase`, `lowercase`, `trim`, `split`, `join`, `replace`, `reverse`, `sort`, `range`, `sum`, `min`, `max` und `slice`.
- `for countdown from 10 to 1` zählt jetzt rückwärts, statt einen Fehler zu melden. Mit `by` lässt sich die Schrittweite festlegen, zum Beispiel `for even_number from 0 to 10 by 2`. Negative Schrittweiten sind erlaubt, `by 0` ist ein Fehler.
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
