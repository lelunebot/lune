# Webseiten

Seit Version 0.6 kann ein Lune-Programm eine einfache Webseite aufbauen. Dafür gibt es sieben fertige Funktionen. Die Seite erscheint in der Spielwiese im Bereich **Seite**, sobald das Programm etwas darauf gesetzt hat.

| Funktion | Was sie tut |
| --- | --- |
| `heading(inhalt)` | Fügt eine Überschrift hinzu |
| `paragraph(inhalt)` | Fügt einen Absatz hinzu |
| `button(beschriftung, aktion)` | Fügt einen Knopf hinzu, der beim Klicken die Funktion `aktion` aufruft |
| `input(beschriftung)` | Fügt ein Textfeld mit einer Beschriftung hinzu und gibt das Feld zurück |
| `checkbox(beschriftung)` | Fügt ein Kontrollkästchen mit einer Beschriftung hinzu und gibt es zurück |
| `value_of(feld)` | Gibt den Text zurück, der gerade im Textfeld steht |
| `clear_page()` | Entfernt alles von der Seite |

## Eine einfache Seite

```lune
heading("About Sam")
paragraph("Hi, I am Sam from Berlin.")
paragraph("My favourite hobby is drawing.")
```

Die Elemente erscheinen auf der Seite in der Reihenfolge, in der das Programm sie hinzufügt. Zahlen und andere Werte werden wie bei `print` in Text umgewandelt:

```lune
heading("Points")
paragraph(42)
```

`heading`, `paragraph`, `button` und `clear_page` geben `nothing` zurück.

## Knöpfe

Ein Knopf ruft beim Klicken eine Funktion auf. Schreibe den **Namen der Funktion ohne Klammern**, damit Lune die Funktion selbst an den Knopf weitergibt:

```lune
function say_hello()
  paragraph("Hello!")
end

button("Say hello", say_hello)
```

Mit `say_hello()` würde Lune die Funktion sofort aufrufen und ihr Ergebnis an den Knopf geben. Das ist ein Fehler.

Die Funktion eines Knopfes darf keine Pflicht-Parameter haben. Parameter mit Standardwert sind erlaubt. Die Funktion muss schon existieren, wenn `button` aufgerufen wird.

## Textfelder

`input` zeigt ein Textfeld und gibt es zurück. Speichere das Feld in einer Variablen. Mit `value_of` liest du später, was eingetippt wurde. `value_of` gibt immer Text zurück.

```lune
heading("Greeting")
let name_field = input("Your name")

function greet()
  let visitor = value_of(name_field)
  if visitor == "" then
    paragraph("Please type your name.")
  else
    paragraph("Hello, {visitor}!")
  end
end

button("Greet", greet)
```

So probierst du es in der Spielwiese aus: auf **Starten** tippen, einen Namen in das Feld schreiben und auf **Greet** tippen.

Was du in ein Textfeld tippst, bleibt erhalten, wenn ein Knopf die Seite neu zeichnet und das Feld dabei stehen bleibt. Ein neu erstelltes Textfeld ist leer.

## Kontrollkästchen

`checkbox` zeigt ein Kontrollkästchen und gibt es zurück. Speichere es in einer Variablen. `value_of` gibt `true` zurück, wenn es angehakt ist, sonst `false`.

```lune
let news = checkbox("Send me news")

function show_choice()
  if value_of(news) then
    print "Great, we will send you news."
  else
    print "No news for you."
  end
end

button("Show my choice", show_choice)
```

Die Meldung erscheint im Bereich **Ausgabe**, nachdem du auf den Knopf geklickt hast.

## Die Seite neu zeichnen

Oft soll ein Klick die Seite verändern. Dann leert die Funktion des Knopfes die Seite mit `clear_page()` und baut sie neu auf:

```lune
let count = 0

function show_counter()
  clear_page()
  heading("Counter")
  paragraph("You clicked {count} times.")
  button("Add one", add_one)
end

function add_one()
  count += 1
  show_counter()
end

show_counter()
```

`clear_page()` entfernt nur die sichtbaren Elemente. Ein Textfeld, das du in einer Variablen gespeichert hast, kannst du danach mit `value_of` weiterhin lesen. So kannst du erst den Text lesen und dann die Seite neu aufbauen.

`show_counter` ruft hier `add_one` erst beim Klicken auf, also nachdem `add_one` erstellt wurde. Deshalb funktioniert das, obwohl `add_one` weiter unten steht.

## Gut zu wissen

- Die Seite wird nicht gespeichert. Nach einem neuen Start beginnt sie wieder leer.
- Eine Seite kann höchstens 500 Elemente gleichzeitig haben. Danach meldet Lune einen Fehler.
- Jeder Klick darf so lange rechnen wie ein ganzer Programmstart. Eine Schleife, die nie endet, wird auch in der Funktion eines Knopfes angehalten.
- Tritt in der Funktion eines Knopfes ein Fehler auf, zeigt die Spielwiese ihn unter der Seite an, genau wie andere Fehler mit Zeilennummer.
- `print` schreibt weiterhin in die Ausgabe, nicht auf die Seite.
- Bilder, Farben oder eigenes HTML gibt es für Seiten noch nicht.

## Namen

Die Namen `heading`, `paragraph`, `button`, `input`, `checkbox`, `value_of` und `clear_page` sind Namen eingebauter Funktionen. Du kannst sie deshalb nicht für eigene Variablen verwenden. Nimm zum Beispiel `page_title`, `description`, `start_button` oder `answer`.

Ein Textfeld ist eine eigene Art von Wert. `type(feld)` gibt dafür `"input"` zurück, und `print` zeigt es als `<input Beschriftung>` an. Ein Kontrollkästchen gibt `type` als `"checkbox"` zurück und `print` als `<checkbox Beschriftung>`.

[Funktionen](funktionen.md) · [Eingebaute Funktionen](eingebaute-funktionen.md) · [Zurück zur Übersicht](../README.md)
