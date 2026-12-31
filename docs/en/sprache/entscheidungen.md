# Decisions

## If something applies: if

With `if` you run code only when a condition is `true`. After the condition comes `then`, at the end comes `end`.

```lune
let points = 12

if points >= 10 then
  print "You won!"
end

print "Game over"
```

Output:

```text
You won!
Game over
```

## Something else otherwise: else

```lune
let raining = false

if raining then
  print "Take an umbrella"
else
  print "Take sunglasses"
end
```

Output:

```text
Take sunglasses
```

## Several possibilities: else if

```lune
let temperature = 18

if temperature > 25 then
  print "Hot"
else if temperature > 15 then
  print "Nice"
else
  print "Cold"
end
```

Output:

```text
Nice
```

Lune checks the conditions from top to bottom and runs only the first matching part. `else if` and `else` are optional. You may use several `else if`. Write each `else if` on the same line. A single `else` comes at the end. The whole chain gets **one single `end`** at the end.

If no condition applies and there is no `else`, nothing happens in this block.

## Conditions must be true or false

A condition must give `true` or `false`. A number or a text on its own is not enough.

```lune-error
let count = 3
if count then
  print "There are items"
end
```

Error:

```text
Line 2: A condition must be true or false, but got a number. Try a comparison like score > 0.
```

This is correct:

```lune
let count = 3
if count > 0 then
  print "There are items"
end
```

Output:

```text
There are items
```

Conditions compare values with the symbols `==`, `!=`, `<`, `>`, `<=` and `>=`. With `in` you check whether something occurs in a list or a text:

```lune
let fruits = ["Apple", "Banana"]

if "Banana" in fruits then
  print "We have bananas"
end

if "sun" in "Moonlight" then
  print "Sunny"
else
  print "Not sunny"
end
```

Output:

```text
We have bananas
Not sunny
```

All comparisons are described under [Calculating and comparing](rechnen-und-vergleichen.md).

With `and`, `or` and `not` you combine several conditions. See [Calculating and comparing](rechnen-und-vergleichen.md).

## Decisions inside each other

```lune
let has_ticket = true
let age = 15

if has_ticket then
  if age >= 18 then
    print "Welcome"
  else
    print "Welcome, young visitor"
  end
else
  print "You need a ticket"
end
```

Output:

```text
Welcome, young visitor
```

Each inner decision needs its own `end`. Variables that you create with `let` in one branch exist only in that branch. If you need a value afterwards, create the variable before the `if`:

```lune
let message = "Try again"
let score = 80

if score >= 50 then
  message = "Passed"
end

print message
```

Output:

```text
Passed
```

## Comparing one value with several possibilities

If you compare the same value with several possibilities, use [Choosing with match](match.md).

[Back to the overview](../README.md)
