# Changes

This page records what changed in each version of Lune. The newest version is at the top.

## v0.7.0 – released – 2026-12-31

Version 0.7 brings powers, saved values and checkboxes on web pages.

### Language

- New: `^` calculates powers, for example `2 ^ 10` gives 1024. `^` binds more strongly than a minus sign in front of it (`-2 ^ 2` is -4) and is calculated from right to left (`2 ^ 3 ^ 2` is 512). See [Calculating and comparing](sprache/rechnen-und-vergleichen.md).
- New: `remember(name, value)` stores a value, `recall(name)` reads it, `forget(name)` deletes it. Numbers, text, truth values, `nothing`, lists and records can be stored. See [Remembering values](sprache/merken.md).
- New: `checkbox(label)` adds a checkbox to the page. `value_of` returns `true` or `false`. `type` returns `"checkbox"` for it.
- The names `checkbox`, `remember`, `recall` and `forget` are built-in functions. Programs that use these names as their own variables must rename them.

### Playground

- The character `^` is included in the symbol bar and in the syntax highlighting.
- Saved values stay in the browser, under a prefix of their own, so that they do not clash with other data of the page.
- Checkboxes appear on the page as a tick box with a label.
- New examples "19. Powers", "20. A counter that remembers" and "21. Checkboxes". The error example is still called "18. Find an error".
- New examples for pages and programs: "22. Quiz with a saved best score", "23. Interest calculator", "24. Shopping list", "25. Guess the number", "26. Random card" and "27. Packing list".
- Playground can be switched between German and English. Examples have English titles and English code.

### Course

- New: the **🎓 Learn** button in the playground opens a course with 14 lessons in German and English. Each lesson has an explanation, a task, a hint and a solution. **Check** runs your program and, for pages, presses the buttons too. Progress stays in the browser and your own program stays unchanged.

### Documentation

- New page [Remembering values](sprache/merken.md). [Calculating and comparing](sprache/rechnen-und-vergleichen.md), [Web pages](sprache/webseiten.md), [Built-in functions](sprache/eingebaute-funktionen.md), [Reference](referenz.md) and [Limits](grenzen.md) updated.
- The number of built-in functions is now 43.
- The documentation is now also available in English under `docs/en/`.

## v0.6.0 – released – 2026-12-30

Version 0.6 brings the first commands for web pages.

### Language

- New: `heading(content)` adds a heading, `paragraph(content)` a paragraph. Values are converted into text as with `print`.
- New: `button(label, action)` adds a button. `action` is a function without required parameters that is called when clicked. It is passed by its name without brackets.
- New: `input(label)` adds a text field and returns it. `value_of(field)` reads the text currently in it.
- New: `clear_page()` removes everything from the page. A stored text field stays readable with `value_of` afterwards.
- A text field is a new kind of value: `type` returns `"input"` for it.
- The names `heading`, `paragraph`, `button`, `input`, `value_of` and `clear_page` can no longer be used as names of your own variables, parameters or functions. `input` and `button` are common names; use `answer` or `start_button` instead, for example.
- A page can have at most 500 elements at the same time. Each click gets a new budget for steps and running time.

### Playground

- New **Page** panel, which appears only when the program has built a page. Buttons work, and typed text stays when the page is redrawn, as long as the page is not cleared.
- Errors in the function of a button are shown below the page.
- The quick reference of commands contains the web page commands.
- New examples "16. Profile page" and "17. Counter with buttons". The error example is now called "18. Find an error".
- Version label: "Version 0.6".

### Documentation

- New page [Web pages](sprache/webseiten.md). [Language system](sprachsystem.md), [Reference](referenz.md), [Built-in functions](sprache/eingebaute-funktionen.md), [Limits](grenzen.md), README and Guide updated.

## v0.5.0 – released – 2026-12-30

Version 0.5 adds selection with `match`.

### Language

- New: `match` chooses a branch based on a value. `when ... then` names one or more values, an optional `else` catches all other values. See [Choosing with match](sprache/match.md).
- `match` and `when` are context words and not reserved. Existing programs that use these words as names keep working.

### Playground

- `match` and `when` are coloured as command words.
- Automatic indentation after the head of `match`.
- New buttons for `match` and `when`, extended quick reference of commands.
- New example "Traffic light with match".
- Version label: "Version 0.5".

### Documentation

- New page [Choosing with match](sprache/match.md). [Language system](sprachsystem.md), [Reference](referenz.md), [Style guide](stil.md), [Limits](grenzen.md), README and Guide updated.

## v0.4.0 – released – 2026-12-30

Version 0.4 adds new functions and default values for parameters.

### Language

- New maths functions: `sqrt`, `abs`, `floor` and `ceil`.
- New functions for lists and text: `index_of`, `insert`, `shuffle` and `pick`.
- New: `type(value)` returns the kind of a value.
- New function parameters with a default value: `function greet(name = "friend")`. Default values are calculated at the call.
- `slice` allows negative positions that count from the end.
- Records: it is fixed that keys keep the order in which they were added. A duplicate key in a record literal is now an error.
- The names of the nine new built-in functions can no longer be used as names of your own variables, parameters or functions.

### Playground

- New example "Quiz and dice".
- Extended quick reference of commands.
- Version label: "Version 0.4".

### Documentation

- [Reference](referenz.md), [built-in functions](sprache/eingebaute-funktionen.md), [Functions](sprache/funktionen.md), [Lists](sprache/listen.md), [Records](sprache/records.md) and [Limits](grenzen.md) updated.

## v0.3.0 – released – 2026-12-30

Version 0.3 introduces the [Lune language system](sprachsystem.md): **symbols for calculating, comparing and data, words for the flow and for blocks.** For every concept there is exactly one recommended way of writing it.

### Language

- Comparisons are now written only with symbols: `==`, `!=`, `<`, `>`, `<=`, `>=`. The word comparisons from version 0.2 were removed and lead to an error message that names the new way of writing.
- New operator `in` with the same precedence as the comparisons: `value in list`, `part in text`, `key in record`. Also `not in`. It replaces the operator `contains`.
- `for name in values` goes through lists, text, the keys of a record and ranges. It replaces `for each`.
- Ranges `start..end` with both limits, also backwards. In `for` loops: `for count in 1..10`, `for countdown in 10..1`, `for even_number in 0..10 by 2`. Ranges in loops are gone through number by number.
- The old counting loop with `from` and `to` was removed and leads to an error message with the new way of writing.
- Compound assignment `+=`, `-=`, `*=`, `/=` for variables, list elements and record fields. `+=` appends to text.
- Records: `{ name: "Sam", score: 0 }`, access with `person.name` or `person["full name"]`, new fields by assignment, `keys`, `values`, `remove`, `length`.
- Inserting into text: `"Hi {name}, you have {score} points"`. `{{` and `}}` give single curly brackets.
- Negative indexes: `list[-1]` is the last element, also for text.
- `then` after `if` and `else if`, and `do` after `while`, remain required as in version 0.2.
- No longer reserved: `each`, `from`, `to`, `is`, `greater`, `less`, `than`, `least`, `most`, `contains`.

### Playground

- Tool bar with the words and symbols of the new system. The buttons for `for each` and `is` are removed.
- Syntax highlighting for the new keywords, operators, inserted values in text and keys of records.
- Automatic indentation also after `for` … `in`.
- Version label: "Version 0.3".
- The official code colour scheme "Lune Mono" uses only the single-colour palette. See [Colours and code design](design/farben.md).

### Documentation

- New: [Language system](sprachsystem.md), [Reference](referenz.md) with grammar, [Style guide](stil.md), [Moving from 0.2](migration-0.3.md), [Records](sprache/records.md) and [Colours and code design](design/farben.md).
- All pages use the new way of writing and descriptive names.

## v0.2.0 – released – 2026-12-30

### Language

- `stop` ends the innermost loop, `skip` jumps to the next run. Both work in `repeat`, `for`, `for each` and `while`. Outside a loop there is an error message.
- `for each element in list` goes through all elements of a list or all characters of a text. A `do` after the header is optional.
- Comparisons with words: `is`, `is not`, `is greater than`, `is less than`, `is at least` and `is at most`. The symbols `==`, `!=`, `>`, `<`, `>=` and `<=` continue to work.
- `contains` checks whether a list contains a value or a text contains a part of text.
- New built-in functions: `uppercase`, `lowercase`, `trim`, `split`, `join`, `replace`, `reverse`, `sort`, `range`, `sum`, `min`, `max` and `slice`.
- `for countdown from 10 to 1` now counts backwards instead of reporting an error. With `by` the step can be set, for example `for even_number from 0 to 10 by 2`. Negative steps are allowed, `by 0` is an error.
- New reserved words: `stop`, `skip`, `each`, `in`, `is`, `greater`, `less`, `than`, `least`, `most`, `contains` and `by`.
- All other programs from version 0.1 continue to work.
- Error messages first suggest a similar variable or function of your own when reading, and only then a built-in function. When changing an unknown variable, only your own names are suggested.

### Playground

- Syntax highlighting in the editor for commands, text, numbers and comments. The input field remains a normal text field so that typing on a phone works.
- A bar with word buttons such as `let`, `print`, `if`, `then`, `else`, `end`, `repeat`, `times`, `for each`, `in`, `function`, `return` and `is`, in addition to the symbols. The bar can be scrolled sideways.
- Automatic indentation after the Enter key.
- **Share** button: creates a link that contains the program, and copies it. Whoever opens the link sees the program in the editor.
- Version label: "Version 0.2".

### Documentation

- New page [Working with text](sprache/text.md) and descriptions of all new functions in the German documentation.

## v0.1.0 – first version (v1) – 2026-12-30

First published version of Lune.

- English commands for output, variables, calculations, comparisons and logical links
- Decisions with `if`, `else if` and `else`
- Loops with `repeat`, `for` and `while`
- Own functions with `function`, `return` and recursion
- Lists and eight built-in functions
- Playground for the browser on phone and computer, with eight examples, automatic saving and `.lune` files
- English error messages with line numbers and correction suggestions
- German documentation
- Lune logo, also shown in the playground
