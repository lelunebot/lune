# Output and comments

## Printing with print

`print` shows values in the **Output** panel. Each `print` starts a new output line after that.

```lune
print "Hello, world!"
print 5
print "I am", 20, "years old"
print
print "After an empty line"
```

Output:

```text
Hello, world!
5
I am 20 years old

After an empty line
```

The fourth output is an empty line.

- Text is written in quotation marks. Numbers do not need them.
- If you separate several values with commas, `print` puts spaces between them.
- A `print` on its own creates an empty line.

## Special characters in text

Text must begin and end on the same line. With a backslash `\` you can insert special characters:

| Way of writing | Meaning |
| --- | --- |
| `\n` | New line |
| `\t` | Tab (a larger gap) |
| `\\` | A backslash |
| `\"` | Double quotation marks inside the text |
| `\'` | Single quotation mark inside the text |

```lune
print "Hello\nWorld"
print "Name\tSam"
print "She said \"Hi\""
print 'It\'s sunny'
print "C:\\Games"
```

Output:

```text
Hello
World
Name	Sam
She said "Hi"
It's sunny
C:\Games
```

Other characters after a backslash cause an error.

## Calculating and printing values

`print` first calculates whatever you write after it:

```lune
let apples = 3
print "Apples:", apples
print 2 + 3
print ["Apple", "Banana"]
```

Output:

```text
Apples: 3
5
["Apple", "Banana"]
```

When you print a text directly, no quotation marks are shown. Texts inside a printed list, however, are shown in quotation marks.

## Inserting values into text

Inside a text, `{ }` inserts a value:

```lune
let name = "Sam"
let age = 20
print "Hello {name}, you are {age} years old"
print "Next year: {age + 1}"
```

Output:

```text
Hello Sam, you are 20 years old
Next year: 21
```

Double brackets `{{` and `}}` give a single curly bracket. More is under [Working with text](text.md#inserting-values-into-text).

## Comments with #

A comment is a note for you. Lune ignores everything from `#` to the end of the line.

```lune
# The computer ignores this sentence.
print "Hello"   # This part at the end is a comment too.
print "#1 is part of the text"
```

Output:

```text
Hello
#1 is part of the text
```

If the `#` is inside quotation marks, it belongs to the text. There are no multi-line comments: start every comment line with its own `#`.

[Back to the overview](../README.md)
