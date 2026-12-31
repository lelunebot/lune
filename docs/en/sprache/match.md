# Choosing with match

With `match` you compare **one** value with several possibilities. This is clearer than a long chain of `else if` when you always check the same value.

```lune
let color = "green"

match color
  when "red" then
    print "Stop"
  when "green", "blue" then
    print "Go"
  else
    print "Unknown color"
end
```

Output:

```text
Go
```

- After `match` comes the value that Lune should look at.
- Each case begins with `when`. After that come one or more values, separated by commas, and then **`then`**. This `then` is required.
- `else` is optional and always the last branch. It runs when no case matches. Without a matching case and without `else`, nothing happens.
- The whole `match` ends with **one single** `end`.

## How Lune compares

Lune calculates the value after `match` exactly once. Then it checks the cases from top to bottom. A comparison works exactly like `==`: the number `5` is therefore not the same as the text `"5"`, and lists and records are compared by their content.

As soon as a value matches, only that branch runs. Afterwards the program continues after the `end`, even if a later case would also match.

After `when` any expression may stand, for example a calculation, a variable or a function call:

```lune
let number_of_players = 2
let dice = 4

match dice
  when number_of_players + 1 then
    print "One more"
  when number_of_players * 2 then
    print "Twice as many"
  else
    print "Another number"
end
```

Output:

```text
Twice as many
```

The values of a case are only calculated when Lune needs them for the comparison. After the first matching value, Lune calculates no further cases.

## Nesting and loops

Inside a branch you may use further `match` or `if` commands. `stop` and `skip` in a branch control the surrounding loop:

```lune
let commands = ["start", "skip", "start", "end", "start"]

for command in commands
  match command
    when "skip" then
      skip
    when "end" then
      stop
    when "start" then
      print "Starting"
  end
end
```

Output:

```text
Starting
Starting
```

Each branch has its own scope, just like a branch of `if`. A variable that you create there with `let` no longer exists after that branch.

## When match, when if?

- Use `match` to check a value for equality with several possibilities.
- Use `if` to check conditions such as `score >= 10`. A `when 1..3 then` does **not** check whether a number lies between 1 and 3, because it only compares with the whole list.

```lune
let score = 12

if score >= 10 then
  print "You won!"
end
```

## Errors

This example shows an error, because `then` is missing:

```lune-error
let color = "red"
match color
  when "red"
    print "Stop"
end
```

Error:

```text
Line 3: Every 'when' needs 'then' after its values, but I found the end of the line. Write a case like this: when "red", "blue" then
```

`match` and `when` have their special meaning only at the start of a selection or a case. They are not reserved: older programs can still use these words as names for variables, parameters, functions and fields. In new code, descriptive other names are easier to read, however.

[Decisions with if](entscheidungen.md) · [Back to the overview](../README.md)
