# Loops

With a loop you repeat code. Every loop ends with `end`.

## A fixed number: repeat

```lune
repeat 3 times
  print "Hello"
end
```

Output:

```text
Hello
Hello
Hello
```

The number must be a whole number that is 0 or greater. With `0` the content is not run at all. You can also use a variable or a calculation.

## Going through values: for … in

`for` goes through a series of values one after the other. The loop variable gets the next value in each run.

```lune
let fruits = ["Apple", "Banana", "Cherry"]

for fruit in fruits
  print fruit
end
```

Output:

```text
Apple
Banana
Cherry
```

`for` works with:

| Values | The loop variable gets … |
| --- | --- |
| List | each element |
| Text | each character |
| Record | each key |
| Range | each number of the range |

```lune
for letter in "Moon"
  print letter
end
```

Output:

```text
M
o
o
n
```

After the loop header you may optionally write `do`. The documentation does not use it there.

If the list or the text is empty, the content of the loop is not run. The loop variable exists only inside the loop.

A list is gone through using a copy from the start of the loop. If you change the list during the loop, this does not change which elements are gone through.

## Counting with a range

A range `start..end` contains all whole numbers from `start` to `end`, including both limits.

```lune
for count in 1..5
  print count
end
```

Output:

```text
1
2
3
4
5
```

Start and end are calculated once before the loop begins. Both must be whole numbers and may also be negative.

```lune
for number_value in -2..1
  print number_value, "->", number_value * 2
end
```

Output:

```text
-2 -> -4
-1 -> -2
0 -> 0
1 -> 2
```

### Counting backwards

If the start is greater than the end, the loop counts backwards:

```lune
for countdown in 5..1
  print countdown
end

for countdown in 1..-2
  print countdown
end
```

Output:

```text
5
4
3
2
1
1
0
-1
-2
```

### Another step size: by

With `by` you say how far the loop counts with each run:

```lune
for even_number in 0..10 by 2
  print even_number
end

for countdown in 10..0 by -3
  print countdown
end
```

Output:

```text
0
2
4
6
8
10
10
7
4
1
```

- A positive `by` counts upwards, a negative `by` counts downwards.
- The step must be a whole number. `by 0` is an error, because the loop would never get further.
- The end is only included if the loop lands exactly on it. For `for even_number in 0..5 by 2` the values are 0, 2 and 4.
- If the step points away from the end, for example `for count in 1..10 by -1`, the loop does not run even once.

In a `for` loop a range is gone through number by number, without creating the whole list. That is why very large ranges are possible too.

## Repeating while something applies: while

```lune
let count = 3
while count > 0 do
  print count
  count = count - 1
end
print "Go!"
```

Output:

```text
3
2
1
Go!
```

After the condition comes `do`. Lune checks the condition before each run. If it is `false` from the start, the content is not run at all. The condition must be `true` or `false`.

A `while` loop normally needs a change so that it eventually stops. With `-=` this is short:

```lune
let count = 3
while count > 0 do
  print count
  count -= 1
end
```

Output:

```text
3
2
1
```

If a loop never ends, Lune stops the program automatically. See [Current limits](../grenzen.md).

## Counting in bigger steps

```lune
let step_value = 0
while step_value <= 10 do
  print step_value
  step_value += 5
end
```

Output:

```text
0
5
10
```

With `by` this also works with `for`: `for step_value in 0..10 by 5`.

## Loops inside each other

```lune
for row in 1..2
  for column in 1..3
    print "Row", row, "Column", column
  end
end
```

Output:

```text
Row 1 Column 1
Row 1 Column 2
Row 1 Column 3
Row 2 Column 1
Row 2 Column 2
Row 2 Column 3
```

## Ending a loop early: stop

`stop` ends the loop immediately. The program then continues after the `end` of the loop:

```lune
for count in 1..10
  if count == 4 then
    stop
  end
  print count
end
print "Done"
```

Output:

```text
1
2
3
Done
```

## Skipping one run: skip

`skip` skips the rest of the current run and continues with the next run:

```lune
for count in 1..6
  if count % 2 == 0 then
    skip
  end
  print count
end
```

Output:

```text
1
3
5
```

`stop` and `skip` work in every loop: `repeat`, `for` and `while`.

```lune
let fruits = ["Apple", "Pear", "Banana", "Kiwi"]

for fruit in fruits
  if fruit == "Pear" then
    skip
  end
  if fruit == "Banana" then
    stop
  end
  print fruit
end
```

Output:

```text
Apple
```

If loops are inside each other, `stop` and `skip` only affect the **innermost** loop in which they stand:

```lune
for row in 1..2
  for column in 1..3
    if column == 2 then
      stop
    end
    print row, column
  end
end
```

Output:

```text
1 1
2 1
```

Outside a loop, `stop` and `skip` are an error:

```lune-error
print "Hello"
stop
```

Error:

```text
Line 2: 'stop' can only be used inside a loop.
```

Inside a [function](funktionen.md), `return` does not only end the loop, but the whole function.

A function cannot use `stop` or `skip` to leave the loop in which the function was written or called. The following is therefore an error:

```lune-error
repeat 2 times
  function leave()
    stop
  end
end
```

Error:

```text
Line 3: 'stop' can only be used inside a loop.
```

Inside a function you may only use `stop` and `skip` in loops that stand inside that function themselves.

[Back to the overview](../README.md)
