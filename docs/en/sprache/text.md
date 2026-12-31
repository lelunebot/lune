# Working with text

In Lune, text is written in quotation marks. How to store text, join it and read single characters is described under [Variables and values](variablen-und-werte.md). This page shows the tools with which you can change, split and search text.

Most of these functions return a **new** text. The original text stays unchanged.

## Inserting values into text

Inside a text you can write a value in curly brackets. Lune inserts the value there:

```lune
let name = "Sam"
let score = 4
print "Hi {name}, you have {score} points"
print "Next year you are {score + 1}"
```

Output:

```text
Hi Sam, you have 4 points
Next year you are 5
```

Inside `{ }` any expression may stand, for example a calculation or a function call. If you want to print a curly bracket yourself, write it twice: `{{` or `}}`. This works with double and single quotation marks.

```lune
print "Braces look like {{ this }}"
```

Output:

```text
Braces look like { this }
```

## Upper and lower case: uppercase and lowercase

```lune
let name = "Lune"
print uppercase(name)
print lowercase(name)
print name
```

Output:

```text
LUNE
lune
Lune
```

This is useful for comparing inputs without caring about upper and lower case:

```lune
let answer = "YES"
if lowercase(answer) == "yes" then
  print "Great!"
end
```

Output:

```text
Great!
```

## Removing spaces at the edges: trim

```lune
let typed = "  Sam  "
print "[" + typed + "]"
print "[" + trim(typed) + "]"
```

Output:

```text
[  Sam  ]
[Sam]
```

`trim` removes spaces at the start and at the end, but not inside the text.

## Splitting text: split

`split` splits a text into a list of parts.

```lune
print split("red green blue")
print split("apple,banana,cherry", ",")
print split("one::two", "::")
```

Output:

```text
["red", "green", "blue"]
["apple", "banana", "cherry"]
["one", "two"]
```

Without a second argument, `split` separates at spaces. With the second argument you give the separator yourself. Tabs and line breaks also count as separators. Several of them in a row, at the start or at the end are ignored. With an empty separator `""` the text is split into single characters:

```lune
print split("Moon", "")
```

Output:

```text
["M", "o", "o", "n"]
```

After that you can use the parts like any other [list](listen.md):

```lune
let words = split("I like the moon")
print length(words)
for word in words
  print uppercase(word)
end
```

Output:

```text
4
I
LIKE
THE
MOON
```

## Joining parts: join

`join` is the counterpart of `split`: it joins the elements of a list into one text.

```lune
let words = ["I", "like", "the", "moon"]
print join(words, " ")
print join(words)
print join([1, 2, 3], " + ")
```

Output:

```text
I like the moon
Ilikethemoon
1 + 2 + 3
```

Without a second argument, the elements are placed directly next to each other.

## Replacing part of a text: replace

```lune
print replace("banana", "a", "o")
print replace("good morning", "morning", "evening")
print replace("a b c", " ", "")
```

Output:

```text
bonono
good evening
abc
```

`replace(text, old, new)` replaces **all** occurrences of `old` with `new`. With an empty text `""` as the replacement you remove the part. The text to search for, `old`, must not be empty, however, otherwise Lune reports an error.

## Reversing text: reverse

```lune
print reverse("Moon")
print reverse("Lagerregal")
```

Output:

```text
nooM
lagerregaL
```

`reverse` also works with [lists](listen.md).

## Taking a section: slice

```lune
let word = "Moonlight"
print slice(word, 0, 4)
print slice(word, 4, 9)
print slice(word, 4, length(word))
```

Output:

```text
Moon
light
light
```

`slice(text, start, end)` returns the characters from position `start` up to **before** position `end`. The first position is 0, just as with single characters. The character at position `end` no longer belongs to the result.

Start and end must be whole numbers. Negative positions count from the end as with indexes: `-1` is the position of the last element or character, `-2` that of the second to last. The end itself still does not belong to the section. If a position is after the end, the end is used. If a negative position is before the start, the start is used. If the start equals the end or lies after it, the result is empty.

## Searching for part of a text: in

With `in` you check whether a text contains another text. The part you search for stands before `in`:

```lune
print "light" in "Moonlight"
print "Light" in "Moonlight"
print "" in "Moonlight"
```

Output:

```text
true
false
true
```

`in` pays attention to upper and lower case. If that should not matter, convert both sides first with `lowercase`. The result is `true` or `false` and can therefore stand in `if` or `while`.

## Going through text character by character

```lune
let count = 0
for letter in "banana"
  if letter == "a" then
    count = count + 1
  end
end
print count
```

Output:

```text
3
```

More about `for` … `in` is under [Loops](schleifen.md).

## Overview

| Function | Result |
| --- | --- |
| `uppercase(text)` | Text in capital letters |
| `lowercase(text)` | Text in small letters |
| `trim(text)` | Text without spaces at the start and end |
| `split(text)` / `split(text, separator)` | List of the parts |
| `join(list)` / `join(list, separator)` | One joined text |
| `replace(text, old, new)` | Text with all replacements |
| `reverse(text)` | Reversed text |
| `slice(text, start, end)` | Section from `start` up to before `end` |
| `length(text)` | Number of characters |
| `part in text` | `true` or `false` |

[Back to the overview](../README.md)
