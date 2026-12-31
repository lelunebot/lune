# Lune Documentation

**Status: Lune v0.7.0**

Lune is a small programming language for beginners. The commands are English words. This documentation explains them step by step. You don't need any prior knowledge.

- [First steps](erste-schritte.md): using the playground and starting your first program

## The system and the reference

- [The Lune language system](sprachsystem.md): the rule "symbols for values, words for flow" and one way per concept
- [Reference](referenz.md): the complete, precise description of the language with precedence, all commands, all built-in functions and grammar
- [Style guide](stil.md): consistent code, indentation and names
- [Moving from 0.2 to 0.3](migration-0.3.md): old spellings and their new form
- [Colours and code design](design/farben.md): the official colour palette and the code colour scheme "Lune Mono"

## The language

| Topic | What it is about |
| --- | --- |
| [Output and comments](sprache/ausgabe-und-kommentare.md) | `print`, special characters in text, comments with `#` |
| [Variables and values](sprache/variablen-und-werte.md) | `let`, numbers, text, truth values, `nothing` and scopes |
| [Calculating and comparing](sprache/rechnen-und-vergleichen.md) | Calculation symbols, powers with `^`, `+=`, comparisons, `in`, ranges, `and`, `or` and `not` |
| [Decisions](sprache/entscheidungen.md) | `if`, `else if` and `else` |
| [Choosing with match](sprache/match.md) | `match`, `when` and `else` |
| [Loops](sprache/schleifen.md) | `repeat`, `for` … `in` and `while`, ranges, counting down, `by`, `stop` and `skip` |
| [Functions](sprache/funktionen.md) | Your own functions with `function` and `return`, recursion |
| [Lists](sprache/listen.md) | Store and change several values, also sort, reverse and search them |
| [Records](sprache/records.md) | Store values under your own keys |
| [Working with text](sprache/text.md) | Change, split, join, replace and search text |
| [Built-in functions](sprache/eingebaute-funktionen.md) | All 43 ready-made functions, including `ask` for input |
| [Web pages](sprache/webseiten.md) | Simple pages with headings, paragraphs, buttons, text fields and checkboxes |
| [Remembering values](sprache/merken.md) | `remember`, `recall` and `forget`: save values for the next start |
| [Error messages](sprache/fehlermeldungen.md) | Understand errors and fix them |

## Further pages

- [Current limits](grenzen.md): what Lune cannot do yet and which protection limits exist
- [Changes](changelog.md): what is new in each version

## How to read the examples

You can copy any Lune code block completely into the playground and click **▶ Run**. Many examples are followed directly by a block with the expected output. Code blocks that deliberately show an error are marked in the text.

The whole basic guide on a single page is currently only available in German: [GUIDE.md](../../GUIDE.md). An English version of the guide is still missing.

## Small exercises

1. Change the first example in the playground so that it prints your name.
2. Use a loop to print the numbers from 1 to 10, each with its double.
3. Write a function `add(first, second)` that adds two numbers.
4. Make a list of your favourite foods and print all of them.
5. Run the example "Guess the number" and then give yourself more tries.

## Maintaining this documentation

This documentation grows with every version of Lune:

1. Update the affected topic under `docs/sprache/` (and its English copy under `docs/en/sprache/`), or create a new page and link it here.
2. Remove what is now possible from [Current limits](grenzen.md).
3. Add a new entry at the top of [Changes](changelog.md) and update the status on this page.
4. Check the examples: `node docs/check-examples.js` in the main folder of the project runs all Lune code blocks with the interpreter.

Marking of code blocks for this check: `lune` marks a program that works, `lune-error` a program that deliberately produces an error. If the text "Output:" or "Error:" directly follows, and then a `text` block, its content is checked too.

[Back to the German documentation](../README.md) · [Back to the project home page](../../README.md)
