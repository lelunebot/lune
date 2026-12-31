# Variables and values

## Creating a variable with let

A variable is like a labelled box in which you store something.

```lune
let score = 10
print score
score = score + 1
print score
```

Output:

```text
10
11
```

- With `let` you create a new variable. You must give it a value.
- Without `let` you change a variable that already exists.
- `score = score + 1` means: take the previous value, add 1 and store the result in `score` again. Shorter, you can write `score += 1`. There are also `-=`, `*=` and `/=`. See [Calculating and comparing](rechnen-und-vergleichen.md#changing-values-directly).

A variable must be created before you use it. In the same scope you cannot create the same name again with `let`.

You can also assign a value of another kind to an existing variable:

```lune
let value = 5
value = "Five"
print value
```

Output:

```text
Five
```

## Rules for names

- A name begins with a letter or an underscore `_`. After that, digits are allowed too, for example `score1` or `favorite_food`.
- Names contain no spaces.
- Upper and lower case are different: `score` and `Score` are two different names.
- You cannot use the names of built-in functions such as `length` or `random` for your own variables or functions.

These words have a fixed meaning and are also not allowed as names:

`print`, `let`, `if`, `then`, `else`, `end`, `while`, `do`, `repeat`, `times`, `for`, `in`, `by`, `function`, `return`, `true`, `false`, `nothing`, `and`, `or`, `not`, `stop`, `skip`

## Kinds of values

```lune
let age = 20
let price = 2.5
let temperature = -3
let name = "Sam"
let city = 'Berlin'
let happy = true
let finished = false
let answer = nothing

print age, price, temperature
print name, city
print happy, finished
print answer
```

Output:

```text
20 2.5 -3
Sam Berlin
true false
nothing
```

| Kind | Meaning | Examples |
| --- | --- | --- |
| Number | Whole number or decimal number | `20`, `2.5`, `-3`, `.5` |
| Text | Letters, words or other characters | `"Sam"`, `'Berlin'`, `""` |
| Truth value | `true` means true, `false` means false | `true`, `false` |
| Nothing | There is no value | `nothing` |
| [List](listen.md) | Several values in a fixed order | `[1, 2, 3]` |
| [Record](records.md) | Values under your own keys | `{ name: "Sam" }` |
| Range | Whole numbers from a start to an end | `1..10` |
| [Function](funktionen.md) | Reusable instructions | `function greet()` |

Write decimal numbers with a **dot**: `2.5`, not `2,5`. `""` and `''` are empty texts.

You can write text with double `"..."` or single `'...'` quotation marks. Lune also understands typographic quotation marks such as `“...”` and `„...“`, which mobile keyboards sometimes insert.

## Joining text

With `+` you can join texts. This does not insert a space.

```lune
let name = "Sam"
let age = 20
print "Hello " + name
print "Age: " + age
print 3 + " cats"
print "Happy: " + true
```

Output:

```text
Hello Sam
Age: 20
3 cats
Happy: true
```

This is how you can join text with more text, numbers, truth values or `nothing`. To join a list, first convert it with `text(...)`. Be careful: two texts with digits are only stuck together:

```lune
print "2" + "3"
print 2 + 3
```

Output:

```text
23
5
```

How to convert values between text and numbers is described under [Built-in functions](eingebaute-funktionen.md).

## Single characters of a text

The position is written in square brackets. The first character has the position **0**.

```lune
let word = "Moon"
print word[0]
print word[length(word) - 1]
print word[-1]
print length(word)
```

Output:

```text
M
n
n
4
```

Since version 0.3, negative positions count from the end: `-1` is the last character, `-2` the second to last. This also applies to [lists](listen.md).

You cannot change single characters of an existing text. Create a new text instead.

## Where is a variable?

A variable that you create with `let` inside a block exists only up to the `end` of that block. A block is, for example, an `if`, a loop or a function.

```lune
let total = 0
repeat 3 times
  let points = 2
  total = total + points
end
print total
```

Output:

```text
6
```

`points` no longer exists after the `end`. `total` was created before, so it can be changed and used afterwards. Each run of a loop starts with new block variables of its own. The loop variable of a `for` also exists only inside that loop.

If you use the same name with `let` in an inner block as outside, a new variable is created that hides the outer one only inside that block:

```lune
let color = "Blue"
if true then
  let color = "Red"
  print color
end
print color
```

Output:

```text
Red
Blue
```

[Back to the overview](../README.md)
