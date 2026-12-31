# Current limits

**Status: Lune v0.7.0**

Lune is a first, small version for learning. It runs in the browser or with Node.js.

## What does not exist yet

| Missing in this version | What you can do instead |
| --- | --- |
| Imports: loading code from other files | Write the whole program in one file |
| Graphics, or access to files and the internet from a Lune program | The program prints text and can ask for input with `ask` |
| Images, colours, your own HTML, or saving on web pages | Simple pages with headings, paragraphs, buttons, text fields and checkboxes are possible, see [Web pages](sprache/webseiten.md) |

This version also has no classes and no way to catch errors inside the Lune program itself.

## Rules you must observe

- **Scopes:** Variables created with `let` inside an `if`, a `match`, a loop or a function exist only inside that block.
- **`for` loops:** `for name in values` goes through lists, text, the keys of a record or a range. For a range, the start and end must be whole numbers. Without `by` the step is 1, or -1 if the start is greater than the end. With `by` you set the step; it must be a whole number other than 0. If the step points away from the end, the loop runs not even once.
- **`then` and `do`:** After the condition of `if` and `else if`, and after the values of `when`, comes `then`; after the condition of `while` comes `do`.
- **`match`:** Compares only for equality, like `==`. For conditions such as `score >= 10`, use `if`. `else` is optional and always comes last.
- **`stop` and `skip`:** These commands only affect the innermost loop, and outside a loop they are an error. A function cannot use `stop` or `skip` to leave a loop outside that function, even if the function was defined inside a loop. That is an error.
- **Ranges:** `start..end` gives a list. Both limits must be whole numbers. If the start is greater than the end, the range counts backwards. In a `for` loop a range is gone through number by number.
- **Indexes:** The first position is 0. Negative positions count from the end: `-1` is the last element.
- **Records:** The keys keep the order in which they were added. A key may appear only once in a record literal. Reading a missing field is an error. A new field is created when you assign a value to it.
- **Inserting into text:** `{` and `}` in text have a special meaning. Write a single bracket as `{{` or `}}`.
- **`split`:** Without a separator it splits at spaces, tabs and line breaks. An empty separator `""` splits the text into single characters.
- **Default values:** Parameters with a default value come after all parameters without one. Named arguments in calls do not exist; values are passed in order.
- **`replace`:** The text to search for must not be empty, otherwise there is an error.
- **Empty lists:** `sum([])` gives 0. `min([])`, `max([])` and `pick([])` cause an error.
- **`slice`:** The positions must be whole numbers. Negative positions count from the end as with indexes: `-1` is the position of the last element or character, `-2` that of the second to last. The end itself still does not belong to the section. If a position is after the end, the end is used. If a negative position is before the start, the start is used. If the start equals the end or lies after it, the result is empty.
- **Reserved words:** `print`, `let`, `if`, `then`, `else`, `end`, `while`, `do`, `repeat`, `times`, `for`, `in`, `by`, `function`, `return`, `true`, `false`, `nothing`, `and`, `or`, `not`, `stop` and `skip`. They cannot be used as variable names. `match` and `when` are context words and can still be used as names. `each`, `from`, `to`, `is`, `greater`, `less`, `than`, `least`, `most` and `contains` have not been reserved since version 0.3.
- **Saved values:** `remember` saves numbers, text, truth values, `nothing`, lists and records. In the playground they stay in the browser; outside it they last only for one run. Functions and text fields cannot be saved. See [Remembering values](sprache/merken.md).
- **Conditions:** `if`, `while`, `and`, `or` and `not` need real truth values `true` or `false`.
- **List positions:** The first position is 0. Negative positions count from the end.
- **Text:** Single characters of a text cannot be changed directly. A text in quotation marks must end on the same line.

## Protection limits

So that a faulty program does not block the browser permanently, these limits apply per program start:

| Limit | Value |
| --- | --- |
| Work steps | 200,000 steps. A step is more than one line: the calculation of single values counts too. |
| Running time | About 2 seconds. Lune checks the time regularly, so the program may stop a little later. Waiting time for `ask` does not count. |
| Nested function calls | 100 active calls of your own functions at the same time |
| Output | At most 2,000 calls of `print` and at most about 200,000 characters in total. A `print` with `\n` can produce several visible lines. |
| Text and lists | A single joined text and a single list can contain up to 100,000 characters or elements. |
| Deeply nested code | Very deeply nested code is rejected with an error (more than 100 levels of nesting when reading, or expression trees that are too deep). |
| Opening files | The playground opens files up to 1 MB. |
| Page | A page can have at most 500 elements at the same time. Each click on a button gets a new budget for steps and running time. |

Numbers are floating-point numbers as in JavaScript. Very large results that no longer give a valid finite number cause an error. Some decimal calculations are slightly inaccurate; see [Calculating and comparing](sprache/rechnen-und-vergleichen.md).

Each new start resets the counters for steps and output to zero.

[Back to the overview](README.md)
