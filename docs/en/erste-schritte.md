# First steps

A program is a list of instructions for the computer. Lune normally works through these instructions from top to bottom, unless a decision, loop or function changes the flow.

## Opening the playground

Download the project from GitHub (the green **Code** button, then **Download ZIP**) and unpack it.

- **`playground.html`** is a single file with everything you need. Open it in a browser. It also works without internet, on a phone and on a computer.
- **`index.html`** shows the same interface. For this, `interpreter.js`, `examples.js` and `lessons.js` must be in the same folder.

## Your first program

Click **New**, type this code into the **Your code** field and click **▶ Run**:

```lune
print "Hello, world!"
```

Output:

```text
Hello, world!
```

Change the text and run the program again. Trying things out is the best way to learn. You can also choose one of the 27 ready-made examples under **Open example**.

## The course

Click **🎓 Learn**. You solve 14 small tasks, from your first `print` to your own quiz. Write your code in the **Your code** field and click **✓ Check**. **Leave course** takes you back to your own program.

## The controls

| Control | Function |
| --- | --- |
| **Open example** | Loads a ready-made example, or with **My program** an empty program |
| **New** | Starts an empty program |
| **Reset** | Restores the selected example; for your own program the field is cleared |
| **Open file** | Opens a saved program file (at most 1 MB) |
| **Save** | Downloads your program as the file `program.lune` |
| **▶ Run** | Runs the program. On a computer you can also use Ctrl + Enter or Cmd + Enter |
| **Clear** | Clears the displayed output |
| **Quick reference** | Shows a short overview of the most important commands |

Below the code you will find buttons that insert frequently used words and symbols. This is especially helpful on a phone.

Your current code is saved automatically in the browser. This does not work if the browser blocks saving. Therefore also download important programs with **Save**.

If you load an example, start a new program or reset the code, you can get the previous code back with **Undo**, as long as you have not yet edited the new code.

The language switch at the top right changes the playground between German and English.

## Basic writing rules

- Write every Lune command in lowercase, for example `print` and not `Print`.
- Normally write one command per line. Lune does not need semicolons. With `;` you can write several commands on one line, though.
- Decisions, loops and functions form a **block**. Every block ends with `end`.
- Indent the code inside a block with two spaces. This makes it easier to read. Indentation is not required.
- Inside round `( )` and square `[ ]` brackets you may break lines. A calculation may also continue on the next line after an operator.

```lune
print "One"; print "Two"

let colors = [
  "Red",
  "Green",
  "Blue",
]
let total = 10 +
  20
print colors
print total
```

Output:

```text
One
Two
["Red", "Green", "Blue"]
30
```

Next, read [Output and comments](sprache/ausgabe-und-kommentare.md).

[Back to the overview](README.md)
