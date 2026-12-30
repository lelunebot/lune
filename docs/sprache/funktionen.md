# Funktionen

Mit einer Funktion gibst du mehreren Befehlen einen Namen und kannst sie mehrfach verwenden.

## Eine Funktion erstellen und aufrufen

```lune
function greet(name)
  return "Hello, " + name
end

print greet("Sam")
print greet("Alex")
```

Ausgabe:

```text
Hello, Sam
Hello, Alex
```

- `function` erstellt die Funktion. Danach folgen ihr Name und die Parameter in runden Klammern.
- `name` ist ein **Parameter**: ein Platzhalter für den Wert, den du der Funktion gibst.
- `greet("Sam")` ruft die Funktion auf.
- `return` gibt ein Ergebnis zurück und beendet die Funktion sofort.
- `end` schließt die Funktion ab.

Die Funktion muss erstellt worden sein, bevor Lune sie aufruft. Schreibe eine Funktion deshalb am besten auf, bevor du sie aufrufst.

## Keine oder mehrere Parameter

Mehrere Parameter trennst du mit Kommas. Jeder Parameter braucht einen eigenen Namen. Beim Aufruf musst du genau so viele Werte übergeben, wie die Funktion Parameter hat.

```lune
function hello()
  print "Hello!"
end

function add(first, second)
  return first + second
end

hello()
print add(2, 3)
```

Ausgabe:

```text
Hello!
5
```

Wenn eine Funktion keinen Wert braucht, schreibst du trotzdem die Klammern.

## Standardwerte für Parameter

Ein Parameter kann einen Standardwert bekommen. Schreibe dafür `=` und einen Wert hinter den Namen des Parameters. Wenn du beim Aufruf keinen Wert dafür angibst, nimmt Lune den Standardwert.

```lune
function greet(name = "friend")
  return "Hello, " + name + "!"
end

print greet()
print greet("Sam")
```

Ausgabe:

```text
Hello, friend!
Hello, Sam!
```

Parameter ohne Standardwert stehen immer zuerst. Der Standardwert wird bei jedem Aufruf neu berechnet, und zwar nur, wenn er gebraucht wird. Er kann vorherige Parameter verwenden:

```lune
function add_bonus(score, bonus = 10, total = score + bonus)
  print score, bonus, total
end

add_bonus(5)
add_bonus(5, 20)
```

Ausgabe:

```text
5 10 15
5 20 25
```

Steht ein Parameter ohne Standardwert nach einem Parameter mit Standardwert, meldet Lune einen Fehler:

```lune-error
function greet(greeting = "Hello", name)
  print greeting, name
end
```

Fehlermeldung:

```text
Line 1: The parameter 'name' needs a default value too. Parameters without default values must come first, like function greet(name, greeting = 'Hi').
```

Auch wenn ein nötiger Wert beim Aufruf fehlt, gibt es einen Fehler:

```lune-error
function greet(name, greeting = "Hello")
  print greeting, name
end

greet()
```

Fehlermeldung:

```text
Line 5: 'greet' needs 1 to 2 values, but got 0.
```

## Funktionen ohne Rückgabewert

Eine Funktion ohne `return` oder mit einem `return` ohne Wert gibt `nothing` zurück. `return` darf nur innerhalb einer Funktion stehen.

```lune
function check(age)
  if age < 0 then
    print "Invalid age"
    return
  end
  print "Age:", age
end

check(20)
check(-1)
let result = check(30)
print result
```

Ausgabe:

```text
Age: 20
Invalid age
Age: 30
nothing
```

## Funktionen und äußere Variablen

Eine Funktion kann Variablen lesen und ändern, die dort existieren, wo die Funktion erstellt wurde. Mit `let` erstellte Variablen innerhalb der Funktion und ihre Parameter sind nur innerhalb der Funktion sichtbar.

```lune
let visits = 0

function visit()
  let step = 1
  visits = visits + step
end

visit()
visit()
print visits
```

Ausgabe:

```text
2
```

## Rekursion

Eine Funktion darf sich auch selbst aufrufen. Das nennt man **Rekursion**:

```lune
function countdown(start)
  if start == 0 then
    print "Go!"
    return
  end
  print start
  countdown(start - 1)
end

countdown(3)
```

Ausgabe:

```text
3
2
1
Go!
```

Wichtig ist, dass die Funktion irgendwann aufhört, sich selbst aufzurufen. Höchstens 100 Aufrufe eigener Funktionen können gleichzeitig ineinander verschachtelt sein.

## Funktionen als Werte

Du kannst eine Funktion in einer Variable speichern, an eine andere Funktion übergeben oder zurückgeben.

```lune
function double(value)
  return value * 2
end

function apply(action, value)
  return action(value)
end

print apply(double, 6)
print double
```

Ausgabe:

```text
12
<function double>
```

Für Fortgeschrittene: Eine Funktion merkt sich die Variablen aus dem Bereich, in dem sie erstellt wurde.

```lune
function make_counter()
  let count = 0
  function next()
    count = count + 1
    return count
  end
  return next
end

let counter = make_counter()
print counter()
print counter()
```

Ausgabe:

```text
1
2
```

[Zurück zur Übersicht](../README.md)
