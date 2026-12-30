# Auswählen mit match

Mit `match` vergleichst du **einen** Wert mit mehreren Möglichkeiten. Das ist übersichtlicher als eine lange Kette aus `else if`, wenn du immer denselben Wert prüfst.

```lune
let color = "green"

match color
  when "red" then
    print "Stop"
  when "green", "blue" then
    print "Go"
  else
    print "Unknown color"
end
```

Ausgabe:

```text
Go
```

- Nach `match` steht der Wert, den Lune ansehen soll.
- Jeder Fall beginnt mit `when`. Danach kommen ein oder mehrere Werte, getrennt durch Kommas, und dann **`then`**. Dieses `then` ist erforderlich.
- `else` ist optional und steht immer als letzter Zweig. Er läuft, wenn kein Fall passt. Ohne passenden Fall und ohne `else` passiert nichts.
- Das ganze `match` endet mit **einem einzigen** `end`.

## Wie Lune vergleicht

Lune berechnet den Wert nach `match` genau einmal. Dann prüft es die Fälle von oben nach unten. Ein Vergleich funktioniert genau wie mit `==`: Die Zahl `5` ist also nicht dasselbe wie der Text `"5"`, und Listen und Datensätze werden nach ihrem Inhalt verglichen.

Sobald ein Wert passt, läuft nur dieser Zweig. Danach geht es nach dem `end` weiter, auch wenn ein späterer Fall ebenfalls passen würde.

Nach `when` darf jeder Ausdruck stehen, zum Beispiel eine Rechnung, eine Variable oder ein Funktionsaufruf:

```lune
let number_of_players = 2
let dice = 4

match dice
  when number_of_players + 1 then
    print "One more"
  when number_of_players * 2 then
    print "Twice as many"
  else
    print "Another number"
end
```

Ausgabe:

```text
Twice as many
```

Die Werte eines Falls werden nur berechnet, wenn Lune sie für den Vergleich braucht. Nach dem ersten passenden Wert berechnet Lune keine weiteren Fälle.

## Verschachteln und Schleifen

In einem Zweig darfst du weitere `match`- oder `if`-Befehle verwenden. `stop` und `skip` in einem Zweig steuern die umgebende Schleife:

```lune
let commands = ["start", "skip", "start", "end", "start"]

for command in commands
  match command
    when "skip" then
      skip
    when "end" then
      stop
    when "start" then
      print "Starting"
  end
end
```

Ausgabe:

```text
Starting
Starting
```

Jeder Zweig hat einen eigenen Bereich, genau wie ein Zweig von `if`. Eine Variable, die du dort mit `let` erstellst, gibt es nach diesem Zweig nicht mehr.

## Wann `match`, wann `if`?

- Nimm `match`, um einen Wert auf Gleichheit mit mehreren Möglichkeiten zu prüfen.
- Nimm `if`, um Bedingungen wie `score >= 10` zu prüfen. Ein `when 1..3 then` prüft **nicht**, ob eine Zahl zwischen 1 und 3 liegt, denn es vergleicht nur mit der ganzen Liste.

```lune
let score = 12

if score >= 10 then
  print "You won!"
end
```

## Fehler

Dieses Beispiel zeigt einen Fehler, weil `then` fehlt:

```lune-error
let color = "red"
match color
  when "red"
    print "Stop"
end
```

Fehlermeldung:

```text
Line 3: Every 'when' needs 'then' after its values, but I found the end of the line. Write a case like this: when "red", "blue" then
```

`match` und `when` haben nur am Anfang einer Auswahl beziehungsweise eines Falls ihre besondere Bedeutung. Sie sind nicht reserviert: Ältere Programme können diese Wörter weiterhin als Namen für Variablen, Parameter, Funktionen und Felder verwenden. In neuem Code sind beschreibende andere Namen jedoch leichter zu lesen.

[Entscheidungen mit if](entscheidungen.md) · [Zurück zur Übersicht](../README.md)
