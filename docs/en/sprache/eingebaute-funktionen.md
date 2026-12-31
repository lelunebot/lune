# Built-in functions

Lune comes with ready-made functions. You can use them directly. Since version 0.7 there are 43 of them.

| Function | What it does |
| --- | --- |
| `length(value)` | Returns the number of elements of a list, the characters of a text or the fields of a record |
| `push(list, value)` | Appends a value to a list |
| `pop(list)` | Removes the last element of a list and returns it |
| `random(min, max)` | Returns a random whole number between `min` and `max` |
| `round(number)` or `round(number, places)` | Rounds a number |
| `text(value)` | Converts a value into text |
| `number(value)` | Converts text into a number |
| `ask(question)` or `ask()` | Asks the person using the program for an input |
| `uppercase(text)` | Converts all letters to capitals |
| `lowercase(text)` | Converts all letters to small letters |
| `trim(text)` | Removes spaces at the start and at the end |
| `split(text)` or `split(text, separator)` | Splits a text into a list of parts |
| `join(list)` or `join(list, separator)` | Joins the elements of a list into a text |
| `replace(text, old, new)` | Replaces all occurrences of a part of a text |
| `reverse(list)` or `reverse(text)` | Returns a reversed copy |
| `sort(list)` | Returns a sorted copy of a list |
| `range(start, end)` | Creates the list of whole numbers from `start` to `end` (`start..end` is recommended) |
| `keys(record)` | Returns the keys of a record as a list |
| `values(record)` | Returns the values of a record as a list |
| `remove(record, key)` | Removes a field from a record |
| `sum(list)` | Adds all numbers of a list |
| `min(list)` | Returns the smallest number of a list |
| `max(list)` | Returns the largest number of a list |
| `slice(list, start, end)` or `slice(text, start, end)` | Returns a section as a new list or a new text |
| `sqrt(value)` | Returns the square root of a number |
| `abs(value)` | Returns a number without a negative sign |
| `floor(value)` | Rounds a number down |
| `ceil(value)` | Rounds a number up |
| `index_of(list_or_text, value)` | Returns the first position of a value, or -1 |
| `insert(list, position, value)` | Inserts a value at a position into a list |
| `shuffle(list)` | Returns a randomly shuffled copy of a list |
| `pick(list)` | Returns a random element of a list |
| `type(value)` | Returns the kind of a value |
| `heading(content)` | Adds a heading to the page |
| `paragraph(content)` | Adds a paragraph to the page |
| `button(label, action)` | Adds a button that calls the function `action` when clicked |
| `input(label)` | Adds a text field and returns it |
| `value_of(field)` | Returns the text that is currently in the text field |
| `clear_page()` | Removes everything from the page |
| `checkbox(label)` | Adds a checkbox and returns it |
| `remember(name, value)` | Stores a value under a name so that it is still there at the next start. See [Remembering values](merken.md) |
| `recall(name)` | Returns the stored value, or `nothing` if nothing is stored |
| `forget(name)` | Deletes the stored value under the name |

The functions for text are described in detail under [Working with text](text.md), those for lists under [Lists](listen.md).

## length

```lune
print length("Hello")
print length("")
print length([10, 20, 30])
print length("🌙")
```

Output:

```text
5
0
3
1
```

`length` works with text, lists and [records](records.md).

## push and pop

```lune
let items = ["A", "B"]
push(items, "C")
print items

let last = pop(items)
print last
print items
```

Output:

```text
["A", "B", "C"]
C
["A", "B"]
```

Both functions change the list that is passed in. `push` returns `nothing`. `pop` causes an error on an empty list.

## random

```lune
let dice = random(1, 6)
print dice >= 1 and dice <= 6
print random(4, 4)
```

Output:

```text
true
4
```

Both limits are whole numbers and may themselves occur as the result. The first number must not be greater than the second. The result may be different at each call.

## round

```lune
print round(3.7)
print round(3.1415, 2)
print round(2.5)
print round(-2.5)
print round(8, 2)
```

Output:

```text
4
3.14
3
-3
8
```

Without a second value, `round` rounds to a whole number. With the second value you set the number of decimal places: a whole number from 0 to 10. Exact halves are rounded away from zero, for example `2.5` to `3` and `-2.5` to `-3`. The output shows no unnecessary zeros at the end.

## text

```lune
let amount = 42
print text(amount)
print length(text(amount))
print "List: " + text([1, 2])
print text(true), text(nothing)
```

Output:

```text
42
2
List: [1, 2]
true nothing
```

`text` converts any value into the text that `print` would show for that value.

## number

```lune
print number("42") + 1
print number(" -3.5 ")
print number(7)
```

Output:

```text
43
-3.5
7
```

`number` recognises digits with an optional sign and a decimal point. Spaces at the start and end are ignored. A number is returned unchanged by the function. If the text cannot be converted, an error occurs:

```lune-error
print number("hello")
```

Error:

```text
Line 1: I can't turn "hello" into a number. Use digits and a decimal point, like "3.5".
```

## ask

In the playground, `ask` opens an input window of the browser.

```lune
let name = ask("What is your name?")
print "Hello,", name
```

`ask` always returns **text**. If you want to calculate with the answer, convert it with `number(...)`. If the person cancels the input, the result is `nothing`. With `ask()` without a question an input window appears without a question text.

```lune
let answer = ask("How old are you?")
if answer == nothing then
  print "Cancelled"
else
  print "Next year:", number(answer) + 1
end
```

The time you need to type an answer does not count towards the time limit of the program.

If you use Lune directly with Node.js, you must pass an input function yourself. See the [start page](../../README.md#development).

## uppercase and lowercase

```lune
print uppercase("Hello")
print lowercase("Hello")
```

Output:

```text
HELLO
hello
```

## trim

```lune
print "[" + trim("  Moon  ") + "]"
```

Output:

```text
[Moon]
```

## split and join

```lune
print split("red green blue")
print split("a,b,c", ",")
print join(["a", "b", "c"], "-")
print join(["a", "b", "c"])
```

Output:

```text
["red", "green", "blue"]
["a", "b", "c"]
a-b-c
abc
```

Without a separator, `split` separates at spaces, tabs and line breaks. `split(text, "")` splits the text into single characters. `join` without a specified separator places the elements directly next to each other.

## replace

```lune
print replace("banana", "a", "o")
```

Output:

```text
bonono
```

`replace` replaces **all** occurrences. The text to search for must not be empty, otherwise Lune reports an error.

## reverse

```lune
print reverse("Moon")
print reverse([1, 2, 3])
```

Output:

```text
nooM
[3, 2, 1]
```

`reverse` returns a new list or a new text. The original stays unchanged.

## sort

```lune
print sort([3, 1, 2])
print sort(["pear", "apple", "fig"])
```

Output:

```text
[1, 2, 3]
["apple", "fig", "pear"]
```

Numbers are sorted by size, text alphabetically. `sort` returns a new list. A list that mixes numbers and text causes an error.

## range

```lune
print range(1, 5)
print range(3, 1)
```

Output:

```text
[1, 2, 3, 4, 5]
[3, 2, 1]
```

Start and end are included. If the start is greater than the end, the list counts backwards. The recommended way of writing is `start..end`, for example `1..5`. See [Lists](listen.md#creating-a-list-of-numbers-ranges).

## sum, min and max

```lune
let points = [4, 8, 15]
print sum(points)
print min(points)
print max(points)
```

Output:

```text
27
4
15
```

These functions need a list of numbers. For an empty list, `sum([])` gives the value 0. `min([])` and `max([])` cause an error, because without elements there is no smallest or largest value.

## slice

```lune
print slice([10, 20, 30, 40], 1, 3)
print slice("Moonlight", 0, 4)
```

Output:

```text
[20, 30]
Moon
```

The position `start` belongs to the result, the position `end` does not. Counting begins at 0.

Start and end must be whole numbers. Negative positions count from the end as with indexes: `-1` is the position of the last element or character, `-2` that of the second to last. The end itself still does not belong to the section. If a position is after the end, the end is used. If a negative position is before the start, the start is used. If the start equals the end or lies after it, the result is empty.

## keys, values and remove

```lune
let person = { name: "Sam", score: 7 }
print keys(person)
print values(person)
remove(person, "score")
print person
```

Output:

```text
["name", "score"]
["Sam", 7]
{ name: "Sam" }
```

More is under [Records](records.md).

## sqrt, abs, floor and ceil

```lune
print sqrt(16)
print abs(-5)
print floor(3.7), floor(-3.2)
print ceil(3.2), ceil(-3.7)
```

Output:

```text
4
5
3 -4
4 -3
```

All four functions need a number. With another value there is an error. The square root of a negative number is an error as well:

```lune-error
print sqrt(-4)
```

Error:

```text
Line 1: 'sqrt' can't calculate the square root of a negative number like -4. Use 0 or a positive number.
```

## index_of

```lune
let fruits = ["Apple", "Banana", "Apple"]
print index_of(fruits, "Apple")
print index_of(fruits, "Pear")
print index_of("Moonlight", "light")
```

Output:

```text
0
-1
4
```

`index_of` returns the first position, counting from 0. If nothing is found, the result is -1. Lists and records are compared by their content. In a text you must search for text.

## insert

```lune
let fruits = ["Apple", "Cherry"]
insert(fruits, 1, "Banana")
insert(fruits, -1, "Plum")
print fruits
```

Output:

```text
["Apple", "Banana", "Plum", "Cherry"]
```

`insert` changes the list itself and returns `nothing`. The new value stands before the previous element at this position, so with -1 it stands before the last element. The position must be a whole number. If it is smaller or larger than the allowed positions, there is an error. To add something to the end, use `push`.

## shuffle and pick

```lune
let cards = ["Red", "Green", "Blue"]
let mixed = shuffle(cards)
print cards
print mixed
print pick(cards)
```

Output:

```text
["Red", "Green", "Blue"]
["Red", "Blue", "Green"]
Green
```

`shuffle` returns a randomly shuffled copy. The original list stays unchanged. `pick` chooses a random element. Both work only with lists. `pick` causes an error on an empty list.

## type

```lune
print type(5)
print type("Hello")
print type(true)
print type(nothing)
print type([1, 2])
print type({ name: "Sam" })
print type(length)
```

Output:

```text
number
text
boolean
nothing
list
record
function
```

`type` returns the kind of a value as text: `"number"`, `"text"`, `"boolean"`, `"nothing"`, `"list"`, `"record"`, `"function"`, `"input"` for a text field or `"checkbox"` for a checkbox.

## Web pages

The functions `heading`, `paragraph`, `button`, `input`, `checkbox`, `value_of` and `clear_page` build a simple page. They are described in detail under [Web pages](webseiten.md).

[Back to the overview](../README.md)
