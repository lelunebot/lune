# Datensätze

Ein **Datensatz** (englisch *record*) speichert Werte unter eigenen Namen, den **Schlüsseln**. Anders als bei einer [Liste](listen.md) greifst du nicht über eine Position zu, sondern über den Schlüssel.

## Einen Datensatz erstellen

Ein Datensatz steht in geschweiften Klammern. Nach jedem Schlüssel folgt ein Doppelpunkt und der Wert. Die Einträge werden durch Kommas getrennt.

```lune
let person = { name: "Sam", score: 0 }
print person
print person.name
print person.score
```

Ausgabe:

```text
{ name: "Sam", score: 0 }
Sam
0
```

Ein Datensatz darf leer sein: `{}`.

Schlüssel sind normalerweise Namen. Wenn ein Schlüssel Leerzeichen oder andere Zeichen enthält, schreibst du ihn als Text. Dann liest du ihn mit eckigen Klammern:

```lune
let person = { "full name": "Sam Lee", age: 12 }
print person["full name"]
print person["age"]
print person.age
```

Ausgabe:

```text
Sam Lee
12
12
```

Ein Datensatz darf über mehrere Zeilen gehen. Nach dem letzten Eintrag ist ein Komma erlaubt:

```lune
let person = {
  name: "Sam",
  score: 0,
}
print person
```

Ausgabe:

```text
{ name: "Sam", score: 0 }
```

## Reihenfolge und doppelte Schlüssel

Die Schlüssel eines Datensatzes behalten die Reihenfolge, in der sie hinzugefügt wurden. Das gilt für die Ausgabe mit `print`, für `keys()`, `values()` und `for ... in`, auch bei Schlüsseln, die wie Zahlen aussehen. Ein neues Feld wird hinten angehängt. Wird ein vorhandenes Feld geändert, bleibt es an seiner Stelle. Wird ein Feld mit `remove` entfernt und später erneut angelegt, steht es hinten.

Derselbe Schlüssel darf in einem Datensatz-Literal nur einmal stehen. `name` und `"name"` sind derselbe Schlüssel. Ein doppelter Schlüssel ist ein Fehler, den Lune findet, bevor das Programm startet: `Line N: the record has the key 'name' twice.` Dabei ist `N` die Zeile, in der der Schlüssel zum zweiten Mal steht. Danach darf ein vorhandenes Feld durch eine Zuweisung wie `person.name = "Alex"` geändert werden.

```lune
let person = { name: "Sam", age: 12 }
person.city = "Berlin"
print keys(person)
for field in person
  print field
end
```

Ausgabe:

```text
["name", "age", "city"]
name
age
city
```

```lune-error
let person = { name: "Sam", name: "Alex" }
```

Fehlermeldung:

```text
Line 1: the record has the key 'name' twice.
```

## Felder ändern und hinzufügen

```lune
let person = { name: "Sam", score: 0 }
person.score = 5
person.age = 12
person["full name"] = "Sam Lee"
print person
```

Ausgabe:

```text
{ name: "Sam", score: 5, age: 12, "full name": "Sam Lee" }
```

- `person.score = 5` ändert ein vorhandenes Feld.
- `person.age = 12` fügt ein neues Feld hinzu, wenn es den Schlüssel noch nicht gibt.

Mit `+=`, `-=`, `*=` und `/=` veränderst du ein Feld direkt:

```lune
let person = { name: "Sam", score: 3 }
person.score += 2
print person.score
```

Ausgabe:

```text
5
```

## Wenn es ein Feld nicht gibt

Das Lesen eines Feldes, das es nicht gibt, ist ein Fehler. Lune schlägt einen ähnlichen vorhandenen Schlüssel vor:

```lune-error
let person = { name: "Sam" }
print person.nmae
```

Wenn du nicht sicher bist, ob ein Feld existiert, prüfe es vorher mit `in`:

```lune
let person = { name: "Sam" }
if "age" in person then
  print person.age
else
  print "No age saved"
end
```

Ausgabe:

```text
No age saved
```

## Schlüssel, Werte und Anzahl

```lune
let person = { name: "Sam", score: 7 }
print keys(person)
print values(person)
print length(person)

remove(person, "score")
print person
print length(person)
```

Ausgabe:

```text
["name", "score"]
["Sam", 7]
2
{ name: "Sam" }
1
```

- `keys(datensatz)` gibt die Schlüssel als Liste zurück.
- `values(datensatz)` gibt die Werte als Liste zurück.
- `length(datensatz)` gibt die Anzahl der Felder zurück.
- `remove(datensatz, schlüssel)` entfernt ein Feld.

## Alle Felder durchgehen

`for` … `in` geht die Schlüssel eines Datensatzes durch. Mit dem Schlüssel liest du den zugehörigen Wert:

```lune
let scores = { Sam: 7, Alex: 4 }
for name in scores
  print name, scores[name]
end
```

Ausgabe:

```text
Sam 7
Alex 4
```

## Datensätze werden gemeinsam verwendet

Wie bei Listen zeigen zwei Namen auf denselben Datensatz, wenn du ihn zuweist. Eine Änderung ist dann bei beiden sichtbar:

```lune
let person = { score: 1 }
let same_person = person
same_person.score = 9
print person.score
```

Ausgabe:

```text
9
```

## Datensätze vergleichen

`==` vergleicht den Inhalt. Zwei Datensätze sind gleich, wenn sie dieselben Schlüssel mit denselben Werten haben:

```lune
print { name: "Sam", score: 1 } == { name: "Sam", score: 1 }
print { name: "Sam" } == { name: "Alex" }
```

Ausgabe:

```text
true
false
```

## Datensätze und Listen zusammen

```lune
let players = [
  { name: "Sam", score: 7 },
  { name: "Alex", score: 4 }
]

for player in players
  print "{player.name}: {player.score}"
end
```

Ausgabe:

```text
Sam: 7
Alex: 4
```

[Zurück zur Übersicht](../README.md)
