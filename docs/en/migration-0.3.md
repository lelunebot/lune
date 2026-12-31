# Moving from Lune 0.2 to 0.3

**Status: Lune v0.3.0**

Version 0.3 introduces the [Lune language system](sprachsystem.md): symbols for calculating, comparing and data, words for the flow and for blocks. Some ways of writing from version 0.2 were removed for this. This page only shows, for the move, how old ways of writing are replaced. All other pages show only the new way of writing.

If a program from version 0.2 uses a removed way of writing, Lune reports an error with a line number and names the new way of writing.

## Overview

| Version 0.2 | Version 0.3 |
| --- | --- |
| `score is 10` | `score == 10` |
| `score is not 10` | `score != 10` |
| `score is greater than 10` | `score > 10` |
| `score is less than 10` | `score < 10` |
| `score is at least 10` | `score >= 10` |
| `score is at most 10` | `score <= 10` |
| `fruits contains "Apple"` | `"Apple" in fruits` |
| `for each fruit in fruits` | `for fruit in fruits` |
| `for count from 1 to 10` | `for count in 1..10` |
| `for count from 10 to 1` | `for count in 10..1` |
| `for count from 0 to 10 by 2` | `for count in 0..10 by 2` |
| `range(1, 10)` | `1..10` |
| `score = score + 1` | `score += 1` (the long form still works) |
| `"Hi " + name + "!"` | `"Hi {name}!"` (the long form still works) |

`then` after `if` and `else if`, and `do` after `while`, stay as they were in version 0.2.

## Comparisons

```lune
let age = 20
print age >= 18
print age == 20
print age != 21
print age > 10
print age < 30
print age <= 20
```

Output:

```text
true
true
true
true
true
true
```

## Contained

The value you search for now comes **before** `in`, followed by the list or the text:

```lune
let fruits = ["Apple", "Banana"]
print "Banana" in fruits
print "an" in "Banana"
```

Output:

```text
true
true
```

## Loops

```lune
let fruits = ["Apple", "Banana"]
for fruit in fruits
  print fruit
end

for count in 1..3
  print count
end

for countdown in 3..1
  print countdown
end

for even_number in 0..6 by 2
  print even_number
end
```

Output:

```text
Apple
Banana
1
2
3
3
2
1
0
2
4
6
```

## Names that are free again

`each`, `from`, `to`, `is`, `greater`, `less`, `than`, `least`, `most` and `contains` are no longer reserved words and can be used as names again.

## What stays the same

- `then` and `do`
- `stop` and `skip`
- `repeat`, `while`, `if`, `else if`, `else` and `end`
- Lists, all earlier built-in functions, and `print` with commas
- `range(start, finish)` still works; `start..finish` is recommended

[Back to the overview](README.md)
