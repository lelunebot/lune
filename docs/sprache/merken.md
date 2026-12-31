# Werte merken

Ein Programm vergisst normalerweise alles, wenn es endet. Mit `remember` speicherst du einen Wert unter einem Namen. Mit `recall` holst du ihn wieder, auch beim nächsten Start.

| Funktion | Was sie tut |
| --- | --- |
| `remember(name, wert)` | Speichert den Wert unter dem Namen. Ein neuer Wert ersetzt den alten |
| `recall(name)` | Gibt den gespeicherten Wert zurück, oder `nothing`, wenn unter dem Namen nichts steht |
| `forget(name)` | Löscht den gespeicherten Wert |

Der Name ist immer ein Text in Anführungszeichen, zum Beispiel `"score"`.

```lune
remember("name", "Sam")
print recall("name")
```

Ausgabe:

```text
Sam
```

Ist unter dem Namen nichts gespeichert, gibt `recall` `nothing` zurück:

```lune
print recall("name")
```

Ausgabe:

```text
nothing
```

## Listen und Datensätze

Listen und Datensätze speichert Lune mit ihrem Aufbau. Nach dem Lesen stehen dieselben Werte und Schlüssel wieder da.

```lune
let player = { name: "Sam", level: 3 }
remember("player", player)
let saved = recall("player")
print saved.name, saved.level
```

Ausgabe:

```text
Sam 3
```

## Einen Wert löschen

```lune
remember("score", 10)
forget("score")
print recall("score")
```

Ausgabe:

```text
nothing
```

## Ein Zähler, der sich merkt

```lune
# remember saves a value, recall reads it back
let visits = recall("visits")
if visits == nothing then
  visits = 0
end
visits += 1
remember("visits", visits)
print "This is visit number", visits
```

Ausgabe:

```text
This is visit number 1
```

Beim ersten Start steht noch nichts gespeichert, deshalb beginnt der Zähler bei 1. In der Spielwiese bleibt der Wert im Browser erhalten. Startest du das Programm erneut, zählt es weiter.

## Wo die Werte bleiben

- **In der Spielwiese** werden die Werte im Speicher deines Browsers abgelegt. Sie bleiben auch nach einem Neustart des Browsers erhalten, aber nur in diesem Browser und auf diesem Gerät.
- **Außerhalb der Spielwiese**, zum Beispiel mit Node.js, gelten die Werte nur für einen einzigen Lauf, sofern das Programm, das Lune startet, keinen eigenen Speicher übergibt.

## Was du speichern kannst

Du kannst speichern:

- Zahlen, Text, `true` und `false`, `nothing`
- Listen und Datensätze, auch verschachtelt

Du kannst **nicht** speichern:

- Funktionen, wie `greet`
- Textfelder von `input` oder `checkbox`

Ein Wert darf nach dem Speichern höchstens 100.000 Zeichen lang sein.

## Fehler

| Fehler | Was du tun kannst |
| --- | --- |
| Der Name ist kein Text, zum Beispiel `remember(5, "x")` | Schreibe den Namen in Anführungszeichen |
| Der Name ist leer, zum Beispiel `remember("", 1)` | Gib dem Wert einen Namen |
| Du speicherst eine Funktion oder ein Textfeld | Speichere nur die Werte, die du daraus brauchst, zum Beispiel den Text eines Textfeldes mit `value_of` |
| Der gespeicherte Wert kann nicht gelesen werden | Lösche ihn mit `forget("name")` und speichere ihn neu |
| Der Speicher ist voll | Lösche Werte, die du nicht mehr brauchst, mit `forget` |

[Eingebaute Funktionen](eingebaute-funktionen.md) · [Zurück zur Übersicht](../README.md)
