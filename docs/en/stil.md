# Style guide

**Status: Lune v0.7.0**

This style guide describes how Lune code is written consistently. The basic rules of the language are in the [language system](sprachsystem.md), all details in the [reference](referenz.md).

In the examples, ✓ marks the recommended way of writing and ✗ marks a way you should avoid.

## Indentation

Indent the content of a block by **2 spaces**. Indentation is not required, but it makes the code easier to read. Every block ends with `end`.

```lune
for level in 1..3
  if level == 2 then
    print "Middle"
  end
end
```

`then` after `if`, `else if` and `when`, and `do` after `while`, belong to the code:

✓
```lune
let score = 12
if score > 10 then
  print "You won!"
end
```

## Names

- Use **snake_case**: lowercase letters, words separated by underscores, for example `player_name` or `total_points`.
- A name should say **what it contains** or what it counts.
- Do **not use single letters** such as `i`, `x` or `n`.
- Do not use names of built-in functions such as `number`, `text`, `round`, `length` or `sum` for your own variables. Lune does not allow it anyway, and it would be confusing.
- Function names describe what the function does, for example `greet` or `calculate_total`.

✓
```lune
for count in 1..10
  print count
end

for level in 1..5
  print "Level", level
end

let fruits = ["Apple", "Banana"]
for fruit in fruits
  print fruit
end
```

✗ Single letters do not say what they count:

```text
for i in 1..10
  print i
end
```

✗ The name of a built-in function:

```text
let text = "Hello"
```

✓
```lune
let message = "Hello"
print message
```

## One way per concept

### Comparisons

✓
```lune
let age = 20
print age >= 18
print age == 20
print age != 5
```

### Contained

✓
```lune
let fruits = ["Apple", "Banana"]
print "Banana" in fruits
print "Pear" not in fruits
```

### Loops

✓
```lune
for count in 1..5
  print count
end

for fruit in ["Apple", "Banana"]
  print fruit
end
```

### Changing values

✓
```lune
let score = 0
score += 1
score *= 2
print score
```

Output:

```text
2
```

### Text with values

✓
```lune
let name = "Sam"
let score = 4
print "Hi {name}, you have {score} points"
```

Output:

```text
Hi Sam, you have 4 points
```

Inserting values with `{ }` is easy to read when several values appear in one text. A single `+` is also allowed.

### Decisions and choices

Use `if` when you check conditions, for example `score >= 10`. Use `match` when you compare the same value with several possible values.

✓
```lune
let color = "red"

match color
  when "red" then
    print "Stop"
  when "green", "blue" then
    print "Go"
  else
    print "Unknown color"
end
```

- Write `match`, each `when`, `else` and `end` on a line of their own.
- Indent the `when` lines and `else` by 2 spaces relative to `match`, and the content of each branch by a further 2 spaces.
- Combine values that lead to the same result in one `when`, separated by a comma and a space.
- Do not use `match` and `when` as your own names in new code, so the code stays easy to read.

## Further recommendations

- Normally write one command per line.
- Put spaces around operators: `score + 1`, not `score+1`.
- Use comments with `#` to explain **why** something happens.
- Write all commands in lowercase.

[Back to the overview](README.md)
