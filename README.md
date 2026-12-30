<img src="assets/lune-lockup-dark.svg" alt="Lune logo" width="400">

# Lune

> 🇩🇪 Die deutsche Dokumentation findest du unter [docs/README.md](docs/README.md).

**Lune is a tiny, beginner-friendly programming language with English keywords that runs directly in the browser.**

## Quick example

```lune
function greet(name)
  return "Hello, " + name + "!"
end

print greet("Lune")

for i from 1 to 3
  print "Count:", i
end
```

Output:

```text
Hello, Lune!
Count: 1
Count: 2
Count: 3
```

## Try it

1. Download this repository using **Code → Download ZIP** and extract it.
2. Open [`playground.html`](playground.html) in a web browser (open the downloaded file; GitHub itself only shows its source). It is a single file and works offline on phones and computers.
3. Choose an example or write your own program, then press **▶ Starten** (Run).

`index.html` is the same playground, but loads `interpreter.js` and `examples.js` from the same folder. The playground interface is in German.

## Features in v0.2.0

- Output with `print`, comments, and variables with `let`
- Numbers, text, booleans, `nothing`, and lists
- Arithmetic, comparisons, and `and`, `or`, `not`
- Decisions with `if`, `else if`, and `else`
- Loops with `repeat`, `for`, `for each`, and `while`, counting down or with a step (`by`)
- Loop control with `stop` and `skip`
- Comparisons written with words, such as `is`, `is at least`, and `contains`
- Functions with recursion
- 21 built-in functions for lists, text, maths, rounding, random numbers, conversion, and user input, including `split`, `join`, `replace`, `sort`, `reverse`, `range`, `sum`, `min`, `max`, and `slice`
- Helpful error messages with line numbers and suggestions
- Playground with syntax highlighting, word buttons, automatic indentation, and sharing via link

Lune is an early learning project. See [current limitations](docs/grenzen.md) for what it cannot do yet.

## Documentation

The [documentation](docs/README.md) is written in German and is updated with each version. Start with [Erste Schritte](docs/erste-schritte.md) (getting started), or read the single-page [beginner's guide](GUIDE.md). Changes are listed in the [changelog](docs/changelog.md).

## Roadmap

Lune will grow step by step as it is being used for learning. No specific features or dates have been decided for future versions.

- [x] v0.1.0: first interpreter, browser playground, and documentation
- [x] v0.2.0: loop control, `for each`, word comparisons, more built-in functions, and playground improvements
- [ ] Future versions: to be decided

## Development

Lune has no external dependencies. With Node.js installed, run:

```sh
node build.js
node tests.js
node docs/check-examples.js
node spec-tests.js
```

Edit `src/playground.html` or `src/GUIDE.md` rather than the generated `index.html`, `playground.html`, and `GUIDE.md`. The README and the files in `docs/` are maintained directly.

| Path | Contents |
| --- | --- |
| `interpreter.js` | Lexer, parser, and interpreter |
| `examples.js` | Example programs shown in the playground |
| `src/` | Templates for the playground and the beginner's guide |
| `build.js` | Builds the playground pages and the beginner's guide |
| `tests.js` | Automated tests |
| `spec-tests.js` | Tests of the language features against the specification |
| `docs/` | German documentation |
| `assets/` | Logo files |

To run a Lune program from Node.js:

```js
const { run } = require("./interpreter.js");
console.log(run('print "Hello"'));

// Programs that use ask() need an input function.
console.log(run('print ask("Name?")', { ask: question => "Sam" }));
```

To rename the language, change the `LANGUAGE` constant at the beginning of `interpreter.js`, update the wordmark in `src/playground.html`, and run `node build.js`, then update the manually maintained documentation.

## License

[MIT](LICENSE) © 2026 Lunemade
