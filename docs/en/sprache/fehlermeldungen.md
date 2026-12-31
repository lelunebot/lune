# Error messages

Errors are completely normal when programming. Lune shows you the line, explains in English what does not fit, and often suggests a correction for typing mistakes. The playground also marks the affected line.

```lune-error
let score = 10
print scor
```

Error:

```text
Line 2: I don't know the variable 'scor'. Did you mean 'score'?
```

This means: in line 2 the computer does not know the variable `scor` and guesses that you meant `score`.

When reading an unknown name, Lune first suggests a similar variable or function of your own. Only if none of these fits does Lune suggest a similar built-in function. If you assign a value to an unknown name, Lune suggests no built-in functions.

## Two kinds of errors

**Errors in the writing:** Lune first reads the whole program. If it finds an error there, nothing at all is run.

```lune-error
print "Start"
if true then
  print "Hello"
```

Error:

```text
Line 2: This 'if' block is missing its closing 'end'.
```

Here the `end` is missing. Lune names the line in which the block begins.

**Errors while running:** The program is written correctly, but a step does not work. Lune stops at that point. Output that was produced before remains visible.

```lune-error
print "Before"
print 10 / 0
print "After"
```

Output:

```text
Before
Line 2: I can't divide by zero.
```

## Common errors

### A variable does not exist yet

```lune-error
score = 5
```

Error:

```text
Line 1: I don't know the variable 'score'. Create it first with 'let'.
```

Create the variable first with `let score = 5`.

### A variable is created twice

```lune-error
let score = 5
let score = 6
```

Error:

```text
Line 2: 'score' already exists. To change it, write score = ... without 'let'.
```

Change an existing variable without `let`: `score = 6`.

### Quotation marks are missing

```lune-error
print "Hello
```

Error:

```text
Line 1: This text is missing its closing quote. Text must start and end on the same line.
```

### An equals sign is used in a comparison

```lune-error
let age = 20
if age = 20 then
  print "Twenty"
end
```

Error:

```text
Line 2: I expected 'then' but found '='. Write a decision like this: if score > 10 then
```

Write comparisons with `==`.

### A position does not exist

```lune-error
let colors = ["Red", "Green"]
print colors[2]
```

Error:

```text
Line 2: There is no position 2 in this list. The first position is 0 and the last is 1 (or -1, counting from the end).
```

### A function receives the wrong number of values

```lune-error
function add(first, second)
  return first + second
end

print add(1)
```

Error:

```text
Line 5: 'add' needs 2 values, but got 1.
```

### A condition is not a truth value

```lune-error
while 1 do
  print "Hello"
end
```

Error:

```text
Line 1: A condition must be true or false, but got a number. Try a comparison like score > 0.
```

### A way of writing from version 0.2

Version 0.3 replaced some ways of writing. Lune recognises the old way and names the new one. Which ones these are is described under [Moving from 0.2](../migration-0.3.md).

## Ways of writing from other languages

For some ways of writing, Lune points to the matching alternative:

| Not in Lune | Instead in Lune |
| --- | --- |
| `&&`, `||` | `and`, `or` |
| `!` to reverse | `not` |
| `score++` | `score += 1` |
| `**` | Multiply with `*` several times, or use a loop |
| `{` and `}` for blocks | Close blocks with `end`. `{ }` is used for [records](records.md) and for inserted values in text |
| `×`, `÷` | `*`, `/` |

Always write commands in lowercase, for example `print` and not `Print`.

## When Lune stops the program

If there are too many steps, the running time is too long, or there is too much output, Lune stops the program. The limit and possible solutions are described under [Current limits](../grenzen.md).

[Back to the overview](../README.md)
