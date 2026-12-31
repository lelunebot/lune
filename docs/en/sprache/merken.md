# Remembering values

A program normally forgets everything when it ends. With `remember` you store a value under a name. With `recall` you get it back, also at the next start.

| Function | What it does |
| --- | --- |
| `remember(name, value)` | Stores the value under the name. A new value replaces the old one |
| `recall(name)` | Returns the stored value, or `nothing` if nothing is stored under the name |
| `forget(name)` | Deletes the stored value |

The name is always a text in quotation marks, for example `"score"`.

```lune
remember("name", "Sam")
print recall("name")
```

Output:

```text
Sam
```

If nothing is stored under the name, `recall` returns `nothing`:

```lune
print recall("name")
```

Output:

```text
nothing
```

## Lists and records

Lune stores lists and records with their structure. After reading, the same values and keys are there again.

```lune
let player = { name: "Sam", level: 3 }
remember("player", player)
let saved = recall("player")
print saved.name, saved.level
```

Output:

```text
Sam 3
```

## Deleting a value

```lune
remember("score", 10)
forget("score")
print recall("score")
```

Output:

```text
nothing
```

## A counter that remembers

```lune
# remember saves a value, recall reads it back
let visits = recall("visits")
if visits == nothing then
  visits = 0
end
visits += 1
remember("visits", visits)
print "This is visit number", visits
```

Output:

```text
This is visit number 1
```

At the first start nothing is stored yet, so the counter begins at 1. In the playground the value stays in the browser. If you start the program again, it keeps counting.

## Where the values stay

- **In the playground** the values are kept in your browser's storage. They remain even after the browser is restarted, but only in this browser and on this device.
- **Outside the playground**, for example with Node.js, the values last only for a single run, unless the program that starts Lune provides its own storage.

## What you can save

You can save:

- Numbers, text, `true` and `false`, `nothing`
- Lists and records, also nested

You **cannot** save:

- Functions, such as `greet`
- Text fields from `input` or `checkbox`

A value may be at most 100,000 characters long after saving.

## Errors

| Error | What you can do |
| --- | --- |
| The name is not text, for example `remember(5, "x")` | Write the name in quotation marks |
| The name is empty, for example `remember("", 1)` | Give the value a name |
| You save a function or a text field | Save only the values you need from it, for example the text of a text field with `value_of` |
| The stored value cannot be read | Delete it with `forget("name")` and save it again |
| The storage is full | Delete values you no longer need with `forget` |

[Built-in functions](eingebaute-funktionen.md) · [Back to the overview](../README.md)
