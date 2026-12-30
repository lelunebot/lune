# Ausgabe und Kommentare

## Etwas ausgeben mit print

`print` zeigt Werte im Bereich **Ausgabe** an. Jedes `print` beginnt danach eine neue Ausgabezeile.

```lune
print "Hello, world!"
print 5
print "I am", 20, "years old"
print
print "After an empty line"
```

Ausgabe:

```text
Hello, world!
5
I am 20 years old

After an empty line
```

Die vierte Ausgabe ist eine leere Zeile.

- Text steht in Anführungszeichen. Zahlen brauchen keine.
- Wenn du mehrere Werte mit Kommas trennst, setzt `print` Leerzeichen dazwischen.
- Ein `print` allein erzeugt eine leere Zeile.

## Sonderzeichen im Text

Text muss in derselben Zeile beginnen und enden. Mit einem Backslash `\` kannst du besondere Zeichen einfügen:

| Schreibweise | Bedeutung |
| --- | --- |
| `\n` | Neue Zeile |
| `\t` | Tabulator (ein größerer Abstand) |
| `\\` | Ein Backslash |
| `\"` | Doppelte Anführungszeichen innerhalb des Textes |
| `\'` | Einfaches Anführungszeichen innerhalb des Textes |

```lune
print "Hello\nWorld"
print "Name\tSam"
print "She said \"Hi\""
print 'It\'s sunny'
print "C:\\Games"
```

Ausgabe:

```text
Hello
World
Name	Sam
She said "Hi"
It's sunny
C:\Games
```

Andere Zeichen nach einem Backslash führen zu einem Fehler.

## Rechnungen und Werte ausgeben

`print` berechnet zuerst, was du dahinter schreibst:

```lune
let apples = 3
print "Apples:", apples
print 2 + 3
print ["Apple", "Banana"]
```

Ausgabe:

```text
Apples: 3
5
["Apple", "Banana"]
```

Wenn du einen Text direkt ausgibst, werden keine Anführungszeichen angezeigt. Texte innerhalb einer ausgegebenen Liste stehen dagegen in Anführungszeichen.

## Werte in Text einsetzen

Innerhalb eines Textes setzt `{ }` einen Wert ein:

```lune
let name = "Sam"
let age = 20
print "Hello {name}, you are {age} years old"
print "Next year: {age + 1}"
```

Ausgabe:

```text
Hello Sam, you are 20 years old
Next year: 21
```

Doppelte Klammern `{{` und `}}` ergeben eine einzelne geschweifte Klammer. Mehr dazu steht unter [Text bearbeiten](text.md#werte-in-text-einsetzen).

## Kommentare mit #

Ein Kommentar ist eine Notiz für dich. Lune ignoriert alles ab `#` bis zum Ende der Zeile.

```lune
# Diesen Satz ignoriert der Computer.
print "Hello"   # Auch das hinten ist ein Kommentar.
print "#1 is part of the text"
```

Ausgabe:

```text
Hello
#1 is part of the text
```

Steht das `#` innerhalb von Anführungszeichen, gehört es zum Text. Mehrzeilige Kommentare gibt es nicht: Beginne jede Kommentarzeile mit einem eigenen `#`.

[Zurück zur Übersicht](../README.md)
