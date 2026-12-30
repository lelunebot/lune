# Farben und Code-Design

**Stand: Lune v0.5.0**

Diese Farbpalette ist das offizielle Design von Lune. Das Code-Farbschema heißt **Lune Mono**. Es verwendet nur die einfarbige (monochrome) Palette. Die Statusfarben werden nicht für die Einfärbung von Code verwendet, sondern nur für Bedeutungen wie Fehler, Warnungen, Erfolg und Hinweise.

## Die Palette

### Flächen

| Rolle | Farbe |
| --- | --- |
| Background | `#292929` |
| Surface | `#363636` |
| Surface Elevated | `#404040` |
| Surface Secondary | `#222222` |
| Surface Inset | `#191919` |

### Text

| Rolle | Farbe |
| --- | --- |
| Foreground Primary | `#F2F1EE` |
| Foreground Secondary | `#B3B3B3` |
| Foreground Muted | `#909090` |
| Foreground Disabled | `#666666` |

### Bedienelemente

| Rolle | Farbe |
| --- | --- |
| Action Primary | `#F2F1EE` |
| On Primary | `#191919` |
| Hover | `#454545` |
| Selected | `#505050` |
| Border Subtle | `#484848` |

### Status

Diese Farben zeigen nur Bedeutungen an:

| Rolle | Farbe | Bedeutung |
| --- | --- | --- |
| Success | `#4ADE80` | Erfolg |
| Warning | `#FBBF24` | Warnung |
| Error | `#F87171` | Fehler |
| Info | `#60A5FA` | Hinweis |

## Das Code-Farbschema „Lune Mono“

Der Hintergrund des Editors ist **Surface Inset** `#191919`.

| Element | Farbe | Stil |
| --- | --- | --- |
| Schlüsselwörter (`let`, `print`, `if`, `then`, `else`, `end`, `while`, `do`, `repeat`, `times`, `for`, `in`, `by`, `function`, `return`, `stop`, `skip`, `and`, `or`, `not`, `match`, `when`) | `#F2F1EE` | fett (600) |
| `true`, `false`, `nothing` | `#F2F1EE` | kursiv |
| Namen, Variablen, Funktionsaufrufe | `#B3B3B3` | normal |
| Funktionsname im Kopf `function name(` | `#F2F1EE` | normal |
| Zahlen | `#F2F1EE` | normal |
| Text in Anführungszeichen | `#909090` | normal |
| Klammern `{ … }` einer Einsetzung im Text | `#F2F1EE` | normal (der Ausdruck darin verwendet die normalen Farben) |
| Operatoren (`=`, `==`, `!=`, `<`, `>`, `<=`, `>=`, `+`, `-`, `*`, `/`, `%`, `+=`, `..`) | `#B3B3B3` | normal |
| Satzzeichen `( ) [ ] { } , . :` | `#909090` | normal |
| Schlüssel eines Datensatzes vor `:` und nach `.` | `#B3B3B3` | kursiv |
| Kommentare | `#909090` | kursiv |
| Zeilennummern | `#909090`, aktuelle Zeilennummer `#B3B3B3` | |
| Hintergrund der aktuellen Zeile | `#222222` | |
| Auswahl | `#505050` | |
| Cursor | `#F2F1EE` | |
| Fehler-Unterstreichung und Zeilennummer einer Fehlerzeile | `#F87171` (nur wenn es einen Fehler gibt) | |

## Kontrast

Der Code muss gut lesbar sein. Ist eine Farbe auf `#191919` zu dunkel, darf die Umsetzung eine Stufe der Palette heller wählen. Eine solche Abweichung wird hier dokumentiert.

In der Spielwiese sind deshalb Satzzeichen, Kommentare und Zeilennummern eine Stufe heller: `#909090` statt `#666666`. Damit steigt der Kontrast auf `#191919` von 3,06:1 auf 5,51:1. Kommentare bleiben kursiv.

Markierter Text liegt auf `#505050`. Dort ist der Kontrast geringer.

Das Farbschema ist auch als [`assets/lune-mono-theme.json`](../../assets/lune-mono-theme.json) und [`assets/lune-mono.css`](../../assets/lune-mono.css) gespeichert.

## Codeblöcke in der Dokumentation

Codeblöcke in dieser Dokumentation bleiben einfaches Markdown ohne eigene Farben.

[Zurück zur Übersicht](../README.md)
