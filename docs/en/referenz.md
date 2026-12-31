# Lune reference

**Status: Lune v0.7.0**

This reference describes exactly how Lune works. A step-by-step introduction is under [First steps](erste-schritte.md), the basic idea under [Language system](sprachsystem.md).

## 1. Source text and lines

- A Lune program is text in Unicode. It is normally run from top to bottom.
- A command normally stands on its own line. The end of the line ends the command.
- With a semicolon `;` several commands may stand on one line. Inside brackets `;` is not allowed.
- Inside round `( )`, square `[ ]` and curly `{ }` brackets a line break may stand.
- A calculation may continue on the next line after an operator.
- Spaces, tabs and carriage returns separate parts of the program and otherwise have no meaning. Indentation is not required.
- Upper and lower case are distinguished.

## 2. Comments

A comment begins with `#` and extends to the end of the line. Lune ignores it. If `#` stands inside a text, it belongs to the text. There are no multi-line comments.

## 3. Names

- A name begins with a letter (including umlauts and other Unicode letters) or an underscore `_`.
- After that, further letters, digits and underscores may follow.
- A name must not begin with a digit.
- Reserved words and names of built-in functions cannot be used as names of your own variables or functions.
- Recommendation: descriptive names in `snake_case`, no single letters. See [Style guide](stil.md#names).

## 4. Reserved words

| Word | Meaning |
| --- | --- |
| `print` | Outputs values |
| `let` | Creates a new variable |
| `if` | Begins a decision |
| `then` | Stands after the condition of `if` and `else if` and after the values of `when` (required) |
| `else` | Other branch of a decision or selection; `else if` for a further condition with `if` |
| `end` | Ends a block |
| `while` | Loop with a condition |
| `do` | Stands after the condition of `while` (required); after a `for` header optional |
| `repeat` | Loop with a fixed number |
| `times` | Stands after the number of `repeat` |
| `for` | Loop over a list, a text, a record or a range |
| `in` | In `for name in values`; also the comparison operator "contained in" |
| `by` | Step size of a `for` loop over a range |
| `function` | Creates a function |
| `return` | Gives back a value from a function |
| `true` | Truth value true |
| `false` | Truth value false |
| `nothing` | No value |
| `and` | Logical and |
| `or` | Logical or |
| `not` | Logical negation; together with `in` as `not in` |
| `stop` | Ends the innermost loop |
| `skip` | Jumps to the next run of the innermost loop |

### Context words

Context words have a special meaning only in certain places. Otherwise they may be used as names.

| Word | Meaning |
| --- | --- |
| `match` | At the start of a command, begins a selection by a value |
| `when` | Begins a case directly inside `match` |

If `match` or `when` is followed by an assignment, a field access or a standalone function call, the word is read as a name as before. As an expression, for example after `print`, it is always a name.

No longer reserved are `each`, `from`, `to`, `is`, `greater`, `less`, `than`, `least`, `most` and `contains`. If `is` or `contains` stands where an operator is expected, Lune reports that the way of writing has been removed.

## 5. Literals

### Numbers

- Whole numbers such as `42`, decimal numbers with a point such as `3.14` or `.5`.
- A comma as decimal separator is not allowed.
- No name may begin directly after a number.
- Numbers are floating-point numbers. Number literals that are too large are an error.
- Negative numbers arise from the sign `-`, for example `-3`.

### Text

- Text stands in double `"..."` or single `'...'` quotation marks. Typographic quotation marks `“...”` and `„...“` are also recognised.
- A text must begin and end on the same line.

Escape sequences:

| Way of writing | Meaning |
| --- | --- |
| `\n` | New line |
| `\t` | Tab |
| `\\` | A backslash |
| `\"` | Double quotation mark |
| `\'` | Single quotation mark |

Every other escape sequence is an error.

### Inserting into text

In a text, an expression stands in curly brackets. It is calculated and converted into text, exactly as with `print`.

```lune
let name = "Sam"
let score = 4
print "Hi {name}, you have {score + 1} points"
print 'Hi {name}'
print "Braces: {{ and }}"
```

Output:

```text
Hi Sam, you have 5 points
Hi Sam
Braces: { and }
```

- Inside `{ }` any expression may stand.
- `{{` gives an opening curly bracket, `}}` a closing one.
- Inserting works in `"..."` and in `'...'`.
- An error in the inserted expression names the line in which the text stands.

### Truth values and nothing

`true`, `false` and `nothing`.

### Lists

`[value, value]`. A list may be empty: `[]`. A comma after the last element is allowed. A list may contain values of different kinds, including further lists and records.

### Records

`{ key: value, key: value }`. A key is a name or a text. Several lines and a comma after the last entry are allowed. See [Records](sprache/records.md).

The keys of a record keep the order in which they were added. This applies to the output with `print`, to `keys()`, `values()` and `for ... in`, also for keys that look like numbers. A new field is appended at the end. If an existing field is changed, it stays in its place. If a field is removed with `remove` and created again later, it stands at the end.

The same key may appear only once in a record literal. `name` and `"name"` are the same key. A duplicate key is an error that Lune finds before the program starts: `Line N: the record has the key 'name' twice.` Here `N` is the line in which the key appears for the second time. After that, an existing field may be changed by an assignment such as `person.name = "Alex"`.

### Ranges

`start..end` gives the list of whole numbers from `start` to `end`, including both limits. If `start` is greater than `end`, the range counts backwards.

```lune
print 1..5
print 5..1
```

Output:

```text
[1, 2, 3, 4, 5]
[5, 4, 3, 2, 1]
```

Both limits must be whole numbers. In a `for` loop a range is not created as a whole list, but gone through number by number. That is why very large ranges are possible too.

## 6. Operators, precedence and associativity

Level 1 binds most strongly. Operators of the same level are evaluated in the given direction.

| Level | Operators | Meaning | Associativity |
| --- | --- | --- | --- |
| 1 | `( )`, `[ ]`, `.` | Call, index or field, field access | left |
| 2 | `( )` | Grouping | – |
| 3 | `^` | Power: `2 ^ 3` is 8 | right |
| 4 | `-`, `+` (sign) | Sign | right |
| 5 | `*`, `/`, `%` | Multiplication, division, remainder | left |
| 6 | `+`, `-` | Addition, subtraction, joining | left |
| 7 | `..` | Range | – (cannot be chained) |
| 8 | `<`, `>`, `<=`, `>=`, `in`, `not in` | Comparisons | left |
| 9 | `==`, `!=` | Equality | left |
| 10 | `not` | Logical negation | right |
| 11 | `and` | Logical and | left |
| 12 | `or` | Logical or | left |

Notes:

- `not` binds more weakly than the comparisons: `not score == 10` means `not (score == 10)`. In `not in`, however, `not` belongs to the operator.
- Comparisons should not be chained. Write `1 < value and value < 5` instead of a chain.
- `=`, `+=`, `-=`, `*=` and `/=` are not operators in expressions, but parts of an assignment.

### Meaning of the operators

| Operator | Meaning |
| --- | --- |
| `+` | Add two numbers; join text with text, number, truth value or `nothing`; join two lists |
| `-`, `*`, `/` | Calculate with two numbers. Dividing by 0 is an error |
| `%` | Remainder when dividing two numbers. Remainder when dividing by 0 is an error |
| `^` | Power: `a ^ b` is a to the power of b. Only with numbers. `0 ^ -1` is an error |
| `==`, `!=` | Equality and inequality; for lists and records by content |
| `<`, `>`, `<=`, `>=` | Comparison of two numbers or two texts |
| `in` | `value in list`: the value is in the list (comparison as with `==`); `part in text`: the part occurs; `key in record`: the key exists |
| `not in` | Opposite of `in` |

## 7. Commands

### let

`let name = expression` creates a new variable in the current block. The name must not yet exist in this block.

### Assignment

`target = expression` changes an existing variable, a list element or a record field.

Possible targets:

- `name`
- `list[position]`
- `record.field`
- `record[key]`

A new record field is created when assigning. A new list element cannot be created this way; for that there is `push`. Single characters of a text cannot be changed.

### Compound assignment

`+=`, `-=`, `*=` and `/=` continue calculating with the previous value. `target += value` means `target = target + value`, and likewise for the others.

```lune
let score = 10
score += 5
score -= 3
score *= 2
score /= 4
print score

let items = [1, 2]
items[0] += 9
print items

let person = { score: 1 }
person.score += 4
print person.score

let greeting = "Hello"
greeting += "!"
print greeting
```

Output:

```text
6
[10, 2]
5
Hello!
```

`+=` appends further text to a text. The variable must already exist.

### print

`print` outputs nothing, one or several values. Several values are separated by commas and output with spaces between them. `print` on its own outputs an empty line.

### if, else if, else

```text
if condition then
  ...
else if condition then
  ...
else
  ...
end
```

`then` is required. The conditions are checked from top to bottom; only the first block that applies is run. `else if` stands on one line. The whole chain ends with one single `end`.

### match, when, else

```text
match expression
  when value then
    ...
  when value, value then
    ...
  else
    ...
end
```

- The expression after `match` is calculated exactly once.
- Lune checks the cases from top to bottom and the values of a case from left to right. The comparison is made as with `==`.
- Only the first case in which a value is equal is run. Further values and cases are not calculated afterwards.
- After `when` stands at least one value. Each value may be any expression.
- `then` after the values is required.
- `else` is optional, may occur only once and must be the last branch. An `else if` does not exist within `match`; for conditions `if` is used.
- If no case matches and `else` is missing, nothing happens.
- Each branch has its own scope, like a branch of `if`. All commands inside `match` belong to a branch.
- `stop` and `skip` in a branch control the innermost surrounding loop. `return` ends the surrounding function.
- `match` and `if` may be nested in any way. A single `end` ends the whole `match`.

Examples are under [Choosing with match](sprache/match.md).

### while

```text
while condition do
  ...
end
```

`do` is required. The condition is checked before each run.

### repeat

```text
repeat number times
  ...
end
```

The number must be a whole number from 0 upwards.

### for … in

```text
for name in values
  ...
end

for name in start..end by step
  ...
end
```

- `values` can be a list (elements), a text (characters), a record (keys) or a range (numbers).
- After the header, `do` is optional.
- For a range, start and end are included. Without `by` the step is 1, or -1 if the start is greater than the end.
- `by` needs a whole number other than 0. A positive step counts upwards, a negative one downwards. If the step points away from the end, the loop does not run.
- The loop variable exists only inside the loop.
- Lists are gone through using a copy from the start of the loop.

### stop and skip

`stop` ends the innermost loop. `skip` ends the current run and continues with the next. Both work in `while`, `repeat` and `for`. Outside a loop they are an error: `Line N: 'stop' can only be used inside a loop.` A function cannot use them to leave a loop outside the function.

### function and return

```text
function name(parameter, optional = expression)
  ...
  return expression
end
```

- The parameter list may be empty.
- A parameter may have a default value: `function greet(name = "friend")`. If the value for this parameter is missing when calling, Lune uses the default value.
- All parameters without a default value must stand before all parameters with a default value. Otherwise it is an error when reading the program.
- A default value may be any expression. It is calculated only when called, and only if the value is missing in the call. Each call calculates it anew; a list as default value is therefore a new list at each call.
- The parameters are set from left to right. A default value sees the previous parameters of the same call and the variables of the scope in which the function was created. Errors in a default value name the line of the default value.
- The values in a call are assigned to the parameters in order. A parameter in the middle cannot be skipped. Whoever explicitly passes `nothing` passes exactly that value; the default value is then not used.
- If the value for a parameter without a default value is missing, or too many values are passed, it is an error.
- `return` ends the function. Without a value or without `return`, the function gives back `nothing`.
- `return` is allowed only inside a function.
- A function must be created before it is called.
- Functions may call themselves (recursion) and be used as values.

### Expression as a command

A call may stand alone as a command, for example `push(items, 3)`. Other expressions on their own are an error.

## 8. Scopes

- The whole program has an outer scope.
- Each block (`if` branch, `match` branch, loop, function) has its own scope. A variable created there with `let` disappears at the `end`.
- Each loop run begins with new block variables.
- An assignment without `let` changes the next existing variable with this name in a surrounding scope.
- An inner `let` with the same name hides the outer variable inside the block.
- A function sees the variables of the scope in which it was created.

## 9. Kinds of values

| Kind | Examples | Output with `print` |
| --- | --- | --- |
| Number | `3`, `2.5` | `3`, `2.5` |
| Text | `"Hi"` | `Hi` |
| Truth value | `true`, `false` | `true`, `false` |
| nothing | `nothing` | `nothing` |
| List | `[1, "a"]` | `[1, "a"]` |
| Record | `{ name: "Sam" }` | `{ name: "Sam" }` |
| Function | `greet` | `<function greet>` |
| Text field | `input("Your name")` | `<input Your name>` |
| Checkbox | `checkbox("Agree")` | `<checkbox Agree>` |

- Inside a list or a record, text stands in quotation marks.
- `text(value)` gives the same text that `print` would output.
- When joining with `+`, a text is joined with text, number, truth value or `nothing`. Lists can only be joined with lists.
- `==` compares lists and records by content, also nested. Values of different kinds are not equal.
- Lists and records are shared: `let other = items` does not create a copy.

## 10. Conditions

Conditions of `if` and `while`, and the operands of `and`, `or` and `not`, must be `true` or `false`. Numbers, text or other values are an error there. There is no automatic conversion into truth values.

`and` and `or` evaluate the right side only if the result is not yet certain.

## 11. Indexes

- The first position is `0`.
- Negative positions count from the end: `-1` is the last element or character, `-2` the second to last.
- A position outside the range is an error, as is a position that is not a whole number.
- This applies to lists and text.

```lune
let fruits = ["Apple", "Banana", "Cherry"]
print fruits[-1]
print "Moon"[-1]
```

Output:

```text
Cherry
n
```

## 12. Built-in functions

| Function | Result | Error when … |
| --- | --- | --- |
| `length(value)` | Number of elements of a list, characters of a text or fields of a record | the value is something else |
| `push(list, value)` | `nothing`; appends the value to the list | the first argument is not a list or the list becomes too large |
| `pop(list)` | the removed last element | the list is empty or no list is passed |
| `random(min, max)` | random whole number from `min` to `max` | the limits are not whole numbers or `min` is greater than `max` |
| `round(number)` / `round(number, places)` | rounded number; `places` is 0 to 10; exact halves are rounded away from zero | the values do not fit |
| `text(value)` | the value as text, as with `print` | – |
| `number(value)` | text as a number; a number stays unchanged | the text is not a number |
| `ask(question)` / `ask()` | input as text; `nothing` if cancelled | no input is possible |
| `uppercase(text)` | text in capital letters | no text is passed |
| `lowercase(text)` | text in small letters | no text is passed |
| `trim(text)` | text without spaces at the start and end | no text is passed |
| `split(text)` / `split(text, separator)` | list of the parts; without separator at spaces, tabs and line breaks; `""` splits into characters | no text is passed |
| `join(list)` / `join(list, separator)` | joined text; without separator directly joined | no list is passed or it contains lists or functions |
| `replace(text, old, new)` | text in which all occurrences of `old` are replaced | `old` is empty |
| `reverse(list)` / `reverse(text)` | new reversed list or new reversed text | neither a list nor a text is passed |
| `sort(list)` | new sorted list; numbers by size, text alphabetically | the list mixes values of different kinds |
| `range(start, end)` | list of whole numbers from `start` to `end`, backwards if `start` is greater | the limits are not whole numbers |
| `sum(list)` | sum of the numbers; `sum([])` is 0 | the list is not a pure list of numbers |
| `min(list)` / `max(list)` | smallest or largest value of a list of numbers or text | the list is empty or mixes values |
| `slice(value, start, end)` | section of a list or text from `start` up to before `end`; negative positions count from the end | positions are not whole numbers or the value is neither a list nor a text |
| `keys(record)` | list of the keys in the order they were added | no record is passed |
| `values(record)` | list of the values in the same order as the keys | no record is passed |
| `remove(record, key)` | removes the field | no record is passed |
| `sqrt(value)` | square root of a number, for example `sqrt(9)` gives 3 | the value is not a number or is negative |
| `abs(value)` | absolute value of a number without sign, for example `abs(-3)` gives 3 | the value is not a number |
| `floor(value)` | rounds down to the next whole number, towards minus infinity: `floor(-2.2)` gives -3 | the value is not a number |
| `ceil(value)` | rounds up to the next whole number, towards plus infinity: `ceil(-2.7)` gives -2 | the value is not a number |
| `index_of(list_or_text, value)` | first position of the value from 0, otherwise -1; in lists a comparison as with `==`, in text a search for a part of text | the first value is neither a list nor a text, or a text is searched for something other than text |
| `insert(list, position, value)` | `nothing`; inserts the value before the given position into the same list | the first argument is not a list, the position is not a whole number or lies outside, or the list becomes too large |
| `shuffle(list)` | new copy of the list in random order | no list is passed |
| `pick(list)` | a random element of the list | the list is empty or no list is passed |
| `type(value)` | kind of the value as text | – |
| `heading(content)` | `nothing`; adds a heading to the page | – |
| `paragraph(content)` | `nothing`; adds a paragraph to the page | – |
| `button(label, action)` | `nothing`; adds a button that calls `action` when clicked | `action` is not a function or has required parameters |
| `input(label)` | a text field on the page; returns the field | – |
| `value_of(field)` | the text currently in the text field, initially `""` | no field from `input` is passed |
| `clear_page()` | `nothing`; removes all elements from the page | – |
| `checkbox(label)` | a checkbox on the page; returns the field | – |
| `remember(name, value)` | `nothing`; stores the value under the name | `name` is not text or is empty, the value is a function or a field, the value is too large, or the storage is full |
| `recall(name)` | the stored value, or `nothing` if nothing is stored under the name | `name` is not text or is empty, or the stored value cannot be read |
| `forget(name)` | `nothing`; deletes the stored value | `name` is not text or is empty |

A wrong number of arguments is always an error.

### Web pages

- `heading`, `paragraph`, `button`, `input` and `checkbox` convert their texts into text as `print` does.
- The elements appear in the order in which they were added.
- `button` stores the function. It is called only when clicked, with a new budget for steps and running time. Errors in this function are reported like other runtime errors with a line number.
- A text field from `input` is a kind of value of its own. `type` returns `"input"` for it, `print` shows `<input label>`.
- A checkbox from `checkbox` is also a kind of value of its own. `type` returns `"checkbox"`, `print` shows `<checkbox label>`. `value_of` returns `true` or `false`. The initial value is `false`.
- `clear_page()` removes the elements from the page. A stored text field stays readable with `value_of`.
- A page can have at most 500 elements at the same time.
- In Node.js the result of `run` contains the page in `page`. `click(id)` triggers a button, `setInput(id, text)` sets the content of a text field.

More is under [Web pages](sprache/webseiten.md).

### Details on some built-in functions

- `slice`: Negative positions count from the end as with indexes: `-1` is the position of the last element or character, `-2` that of the second to last. The end itself still does not belong to the section. If a position is after the end, the end is used. If a negative position is before the start, the start is used. If the start equals the end or lies after it, the result is empty. The result is always a new list or a new text; the original value stays unchanged.
- `index_of`: In a text each character counts once, including an emoji. An empty search text `""` gives 0.
- `insert`: The new value comes before the element at `position`. `-1` inserts before the last element. The position `length(list)` appends the value at the end; in an empty list 0 is allowed. For appending, `push` is nevertheless recommended. All other positions outside the list are an error.
- `shuffle` and `pick`: Both use the same randomness as `random`. `shuffle` does not change the original list. The copy is not deep: contained lists and records are still shared. `shuffle` of an empty list gives an empty list.
- `type`: Returns exactly one of these texts: `"number"`, `"text"`, `"boolean"`, `"nothing"`, `"list"`, `"record"`, `"function"`, `"input"` or `"checkbox"`. A range is a list. Own and built-in functions are both `"function"`.

- `^`: The power binds more strongly than a sign in front of it, so `-2 ^ 2` equals `-(2 ^ 2)`, that is `-4`. Several `^` are calculated from right to left: `2 ^ 3 ^ 2` is `2 ^ 9`, which is 512. A negative exponent gives a fraction: `2 ^ -1` is 0.5.
- `remember`, `recall` and `forget`: Stored values are kept, also after a new start of the program. In the playground they are stored in the browser. Outside the playground, for example with Node.js, the storage lasts only for one run, unless the caller provides its own storage. Numbers, text, truth values, `nothing`, lists and records can be stored. Lists and records keep their structure. A value is stored in at most 100,000 characters. If a stored value is damaged, `recall` reports an error with a hint about `forget`.

## 13. Error messages

Every error message has the form `Line N: description`. `N` is the line number, starting at 1. The description is in English and often contains a suggestion.

- **Errors while reading:** Lune reads the whole program before it starts. If there is an error, nothing is run.
- **Errors while running:** Lune stops at the place of the error. Earlier output remains visible.

Removed ways of writing from version 0.2 lead to a message that names the new way of writing. See [Moving from 0.2](migration-0.3.md).

## 14. Limits at runtime

| Limit | Value |
| --- | --- |
| Work steps | 200,000 |
| Running time | about 2 seconds, without waiting time for `ask` |
| Nested calls of your own functions | 100 |
| Output | 2,000 calls of `print`, about 200,000 characters |
| Text and lists | 100,000 characters or elements |
| Stored value | 100,000 characters per value; the browser's storage is additionally limited |
| Nesting when reading | more than 100 levels are rejected |
| Elements on a page | 500 at the same time; each click on a button gets a new budget for steps and running time |

More details are under [Current limits](grenzen.md).

## 15. Grammar (EBNF)

Notation: `=` defines, `|` means "or", `[ ]` means optional, `{ }` means any number of times, `( )` groups, quotation marks contain fixed characters. `NEWLINE` is a line end or `;`.

```text
program        = { NEWLINE }, [ statement, { NEWLINE, statement } ], { NEWLINE } ;

statement      = let_statement
               | assignment
               | print_statement
               | if_statement
               | match_statement
               | while_statement
               | repeat_statement
               | for_statement
               | stop_statement
               | skip_statement
               | function_statement
               | return_statement
               | call_statement ;

let_statement  = "let", name, "=", expression ;
assignment     = target, ( "=" | "+=" | "-=" | "*=" | "/=" ), expression ;
target         = name, { index_or_field }
               | postfix_without_call, index_or_field, { index_or_field } ;
index_or_field = "[", expression, "]" | ".", name ;

print_statement    = "print", [ expression, { ",", expression } ] ;
if_statement       = "if", expression, "then", block,
                     { "else", "if", expression, "then", block },
                     [ "else", block ], "end" ;
match_statement    = "match", expression, NEWLINE, { NEWLINE },
                     { when_case, { NEWLINE } },
                     [ "else", block ], "end" ;
when_case          = "when", expression, { ",", expression }, "then", block ;
while_statement    = "while", expression, "do", block, "end" ;
repeat_statement   = "repeat", expression, "times", block, "end" ;
for_statement      = "for", name, "in", expression, [ "by", expression ], [ "do" ], block, "end" ;
stop_statement     = "stop" ;
skip_statement     = "skip" ;
function_statement = "function", name, "(", [ parameters ], ")", block, "end" ;
required_parameter = name ;
default_parameter  = name, "=", expression ;
parameters         = required_parameter, { ",", required_parameter }, { ",", default_parameter }
                   | default_parameter, { ",", default_parameter } ;
return_statement   = "return", [ expression ] ;
call_statement     = call ;

block          = NEWLINE, { statement, NEWLINE } ;

expression     = or_expression ;
or_expression  = and_expression, { "or", and_expression } ;
and_expression = not_expression, { "and", not_expression } ;
not_expression = "not", not_expression | equality ;
equality       = comparison, { ( "==" | "!=" ), comparison } ;
comparison     = range, { ( "<" | ">" | "<=" | ">=" | "in" | "not", "in" ), range } ;
range          = addition, [ "..", addition ] ;
addition       = multiplication, { ( "+" | "-" ), multiplication } ;
multiplication = unary, { ( "*" | "/" | "%" ), unary } ;
unary          = ( "-" | "+" ), unary | power ;
power          = postfix, [ "^", unary ] ;
postfix        = primary, { call_part | index_or_field } ;
call_part      = "(", [ expression, { ",", expression } ], [ "," ], ")" ;
call           = postfix ;   (* must contain at least one call *)

primary        = number
               | text
               | "true" | "false" | "nothing"
               | name
               | "(", expression, ")"
               | list
               | record ;

list           = "[", [ expression, { ",", expression } ], [ "," ], "]" ;
record         = "{", [ entry, { ",", entry } ], [ "," ], "}" ;
entry          = ( name | text ), ":", expression ;

number         = digit, { digit }, [ ".", digit, { digit } ] | ".", digit, { digit } ;
text           = '"', { character | escape | interpolation | "{{" | "}}" }, '"'
               | "'", { character | escape | interpolation | "{{" | "}}" }, "'" ;
interpolation  = "{", expression, "}" ;
escape         = "\n" | "\t" | "\\" | '\"' | "\'" ;

name           = ( letter | "_" ), { letter | digit | "_" } ;

(* "match" and "when" are context words and may also occur as a name. *)
digit          = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
letter         = (* a Unicode letter *) ;
```

Line breaks inside brackets and after operators are allowed, even if the grammar does not list them individually. Comments and whitespace between the parts are omitted.

[Back to the overview](README.md)
