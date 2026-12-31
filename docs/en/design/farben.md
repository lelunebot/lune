# Colours and code design

**Status: Lune v0.7.0**

This colour palette is the official design of Lune. The code colour scheme is called **Lune Mono**. It uses only the single-colour (monochrome) palette. The status colours are not used for colouring code, only for meanings such as errors, warnings, success and hints.

## The palette

### Surfaces

| Role | Colour |
| --- | --- |
| Background | `#292929` |
| Surface | `#363636` |
| Surface Elevated | `#404040` |
| Surface Secondary | `#222222` |
| Surface Inset | `#191919` |

### Text

| Role | Colour |
| --- | --- |
| Foreground Primary | `#F2F1EE` |
| Foreground Secondary | `#B3B3B3` |
| Foreground Muted | `#909090` |
| Foreground Disabled | `#666666` |

### Controls

| Role | Colour |
| --- | --- |
| Action Primary | `#F2F1EE` |
| On Primary | `#191919` |
| Hover | `#454545` |
| Selected | `#505050` |
| Border Subtle | `#484848` |

### Status

These colours only show meanings:

| Role | Colour | Meaning |
| --- | --- | --- |
| Success | `#4ADE80` | Success |
| Warning | `#FBBF24` | Warning |
| Error | `#F87171` | Error |
| Info | `#60A5FA` | Hint |

## The code colour scheme "Lune Mono"

The background of the editor is **Surface Inset** `#191919`.

| Element | Colour | Style |
| --- | --- | --- |
| Keywords (`let`, `print`, `if`, `then`, `else`, `end`, `while`, `do`, `repeat`, `times`, `for`, `in`, `by`, `function`, `return`, `stop`, `skip`, `and`, `or`, `not`, `match`, `when`) | `#F2F1EE` | bold (600) |
| `true`, `false`, `nothing` | `#F2F1EE` | italic |
| Names, variables, function calls | `#B3B3B3` | normal |
| Function name in the header `function name(` | `#F2F1EE` | normal |
| Numbers | `#F2F1EE` | normal |
| Text in quotation marks | `#909090` | normal |
| Brackets `{ … }` of an inserted value in text | `#F2F1EE` | normal (the expression inside uses the normal colours) |
| Operators (`=`, `==`, `!=`, `<`, `>`, `<=`, `>=`, `+`, `-`, `*`, `/`, `%`, `+=`, `..`) | `#B3B3B3` | normal |
| Punctuation `( ) [ ] { } , . :` | `#909090` | normal |
| Key of a record before `:` and after `.` | `#B3B3B3` | italic |
| Comments | `#909090` | italic |
| Line numbers | `#909090`, current line number `#B3B3B3` | |
| Background of the current line | `#222222` | |
| Selection | `#505050` | |
| Cursor | `#F2F1EE` | |
| Error underline and line number of an error line | `#F87171` (only when there is an error) | |

## Contrast

The code must be easy to read. If a colour is too dark on `#191919`, the implementation may choose one step lighter in the palette. Such a deviation is documented here.

In the playground, punctuation, comments and line numbers are therefore one step lighter: `#909090` instead of `#666666`. This raises the contrast on `#191919` from 3.06:1 to 5.51:1. Comments remain italic.

Selected text sits on `#505050`. There the contrast is lower.

The colour scheme is also stored as [`assets/lune-mono-theme.json`](../../../assets/lune-mono-theme.json) and [`assets/lune-mono.css`](../../../assets/lune-mono.css).

## Code blocks in the documentation

Code blocks in this documentation remain plain Markdown without their own colours.

[Back to the overview](../README.md)
