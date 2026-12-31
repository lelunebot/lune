# The Lune language system

**Status: Lune v0.7.0**

Since version 0.3, Lune follows a fixed system. It consists of one rule and one principle:

> **Symbols for calculating, comparing and data. Words for the flow and for blocks.**

> **Each concept has exactly one recommended way of writing it.**

This page explains the rule, the principle and the reasons for them. How the language works in detail is in the [reference](referenz.md). How to write code consistently is in the [style guide](stil.md).

## The rule: symbol or word?

| Concept | Way of writing | Kind | Example |
| --- | --- | --- | --- |
| Calculating | `+`, `-`, `*`, `/`, `%` | Symbol | `price * count` |
| Storing a value | `=` | Symbol | `score = 10` |
| Changing a value | `+=`, `-=`, `*=`, `/=` | Symbol | `score += 1` |
| Comparing | `==`, `!=`, `<`, `>`, `<=`, `>=` | Symbol | `age >= 18` |
| Being contained | `in`, `not in` | Word (comparison) | `"Banana" in fruits` |
| Logic | `and`, `or`, `not` | Word | `age >= 18 and has_ticket` |
| List | `[ ]` | Symbol | `["Apple", "Banana"]` |
| Record | `{ }` | Symbol | `{ name: "Sam" }` |
| Field of a record | `.` or `[ ]` | Symbol | `person.name`, `person["full name"]` |
| Element of a list | `[ ]` | Symbol | `fruits[0]`, `fruits[-1]` |
| Range of numbers | `..` | Symbol | `1..10` |
| Text | `" "` or `' '` | Symbol | `"Hello"` |
| Inserting a value into text | `{ }` in text | Symbol | `"Hi {name}"` |
| Call and grouping | `( )` | Symbol | `greet("Sam")`, `(2 + 3) * 4` |
| Comment | `#` | Symbol | `# Note` |
| Creating a variable | `let` | Word | `let score = 0` |
| Output | `print` | Word | `print score` |
| Decision | `if`, `then`, `else if`, `else`, `end` | Word | `if score > 10 then` |
| Choice by a value | `match`, `when`, `then`, `else`, `end` | Word | `match color` … `when "red" then` … `end` |
| Loops | `while` … `do`, `repeat` … `times`, `for` … `in` … `by`, `end` | Word | `for count in 1..10` |
| Controlling a loop | `stop`, `skip` | Word | `stop` |
| End of a block | `end` | Word | `end` |
| Functions | `function`, `return`, `end` | Word | `function greet(name)` |
| Default value of a parameter | `=` | Symbol | `function greet(name = "friend")` |
| Building a page | built-in functions | Word (call) | `heading("Hello")`, `button("Start", start_game)` |
| Values | `true`, `false`, `nothing` | Word | `true` |

In short:

- **Symbols** describe what is **done** with values: calculating, comparing, storing, building and reading data.
- **Words** describe **how the program runs**: decisions, repetitions, functions and blocks.
- `in` and `not in` are the exception: they are words, but they belong to the comparisons. They read like a sentence (`"Banana" in fruits`) and have the same precedence level as the other comparisons.

## One way per concept

For every concept there is exactly one recommended way of writing it. This way you do not have to translate between several forms when reading, and examples look the same everywhere.

| Concept | Recommended way | Do not use |
| --- | --- | --- |
| Equality | `score == 10` | Word comparisons from version 0.2 |
| At least | `age >= 18` | Word comparisons from version 0.2 |
| Contained | `"Banana" in fruits` | the earlier operator `contains` |
| Going through all elements | `for fruit in fruits` | `for each` from version 0.2 |
| Counting | `for count in 1..10` | `for count from 1 to 10` from version 0.2 |
| Number range as a list | `1..10` | – |
| Increase a value by 1 | `score += 1` | – |
| Text with values | `"Hi {name}"` | – |
| Decision | `if score > 10 then` … `end` | – |
| Comparing one value with several options | `match color` … `when "red", "blue" then` … `end` | – |
| Loop with a condition | `while count > 0 do` … `end` | – |

Since version 0.6 there are built-in functions for web pages: `heading`, `paragraph`, `button`, `input`, `value_of` and `clear_page`. Since version 0.7 there is also `checkbox`. They need no new way of writing, because a call with `( )` already belongs to the data. See [Web pages](sprache/webseiten.md).

`then` after `if`, `else if` and `when` and `do` after `while` are fixed parts of the way of writing. After a `for` header, `do` is not needed.

The ways of writing removed in version 0.2 and how to replace them are described in [Moving from 0.2](migration-0.3.md).

## Why this system?

- **Shorter and clearer:** `age >= 18` is shorter than a sequence of four words and can be recognised at a glance.
- **Familiar:** You know calculation and comparison symbols from mathematics and from many other programming languages.
- **Clear roles:** When you see a word, it is about the flow. When you see a symbol, it is about values.
- **Fewer reserved words:** Words such as `is`, `each` or `from` are free to use as names again.
- **Consistent examples:** With one way per concept, documentation, examples and your own programs look the same.

## Names should say what they contain

Names of variables, parameters and functions describe their content: `score`, `player_name`, `fruits`. Single letters such as `i`, `x` or `n` say nothing about what is stored. Also do not use names of built-in functions such as `number` or `text` for your own variables. More is in the [style guide](stil.md#namen).

## Checklist for new features

Every new feature of Lune must fit this system:

1. **Determine the kind:** Is it about values (calculating, comparing, data)? Then a symbol. Is it about the flow or a block? Then a word.
2. **Set one way:** Does the concept already exist? Then do not introduce a second way of writing it. Is it new? Then define exactly one recommended way of writing it.
3. **Words instead of abbreviations, only for the flow:** New flow words are lowercase English words, for example `while`.
4. **Blocks end with `end`:** New kinds of blocks end with `end`. `then` and `do` stay as they are.
5. **No new reserved words without need:** If a word only has a meaning in a particular context, it is recognised there and otherwise stays free as a name.
6. **Old ways of writing:** If a way of writing is removed, it gets a friendly error message with a line number that names the new way.
7. **Beginners in mind:** The way of writing should be short, easy to read and easy to type on a phone.
8. **Update the documentation:** [Reference](referenz.md) (including grammar and precedence), [style guide](stil.md), the matching page under `sprache/`, [Changes](changelog.md) and `spec-tests.js`.
9. **Names in examples:** Examples use descriptive names, not single letters.

## Colours

The official colour design of Lune and the code colour scheme "Lune Mono" are described in [Colours and code design](design/farben.md).

[Back to the overview](README.md)
