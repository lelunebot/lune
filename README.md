<img src="assets/lune-lockup-dark.svg" alt="Lune logo" width="400">

# Lune

> 🇩🇪 Die deutsche Dokumentation findest du unter [docs/README.md](docs/README.md).
> 🇬🇧 The English documentation is in [docs/en/README.md](docs/en/README.md).

**Lune is a tiny, beginner-friendly programming language (version 0.7.0) with English keywords that runs directly in the browser.**

Lune follows one rule: **symbols for calculating, comparing, and data; words for flow and blocks.** Each concept has exactly one recommended way of writing it.

## Quick example

```lune
function greet(name)
  return "Hello, {name}!"
end

print greet("Lune")

for count in 1..3
  print "Count:", count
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

`index.html` is the same playground, but loads `interpreter.js`, `examples.js` and `lessons.js` from the same folder. The playground interface is available in German and English.

## Features in v0.7.0

- Output with `print`, comments, and variables with `let`
- Numbers, text, booleans, `nothing`, lists, records (`{ name: "Sam" }`), and ranges (`1..10`)
- Arithmetic, powers with `^`, compound assignment (`+=`, `-=`, `*=`, `/=`), comparisons (`==`, `!=`, `<`, `>`, `<=`, `>=`, `in`, `not in`), and `and`, `or`, `not`
- String interpolation: `"Hi {name}"`
- Decisions with `if`, `else if`, and `else`
- Selection with `match`, `when ... then`, and `else`: [Auswählen mit match](docs/sprache/match.md)
- Loops with `repeat`, `for ... in`, and `while`, counting down or with a step (`by`)
- Loop control with `stop` and `skip`
- Functions with recursion and default parameter values: `function greet(name = "friend")`
- 43 built-in functions for lists, text, maths, rounding, random numbers, conversion, and user input, including `split`, `join`, `replace`, `sort`, `reverse`, `range`, `sum`, `min`, `max`, and `slice`
- Additional built-in functions: `sqrt`, `abs`, `floor`, `ceil`, `index_of`, `insert`, `shuffle`, `pick`, and `type`
- Simple web pages with `heading`, `paragraph`, `button`, `input`, `checkbox`, `value_of`, and `clear_page`, shown in a page preview in the playground: [Webseiten](docs/sprache/webseiten.md)
- Saved values with `remember`, `recall`, and `forget`, kept in the browser in the playground: [Werte merken](docs/sprache/merken.md)
- Helpful error messages with line numbers and suggestions
- Interactive course in the playground (**🎓 Learn**): 14 lessons in German and English that check your program automatically
- Playground with monochrome [Lune Mono](docs/design/farben.md) syntax highlighting, word and symbol buttons, automatic indentation, and sharing via link

Lune is an early learning project. See [current limitations](docs/grenzen.md) for what it cannot do yet.

## Documentation

The [documentation](docs/README.md) is written in German and is updated with each version. An English version is in [docs/en/](docs/en/README.md). Start with [Erste Schritte](docs/erste-schritte.md) (getting started), or read the single-page [beginner's guide](GUIDE.md). The design is described in [Das Lune-Sprachsystem](docs/sprachsystem.md), and every detail is in the [Referenz](docs/referenz.md).

- [Sprachsystem](docs/sprachsystem.md): the design rules of the language
- [Referenz](docs/referenz.md): the complete language reference
- [Farben](docs/design/farben.md): the color palette and the Lune Mono code theme
- [Stil](docs/stil.md): readable names and formatting
- [Umstieg von 0.2 auf 0.3](docs/migration-0.3.md): updating older programs Changes are listed in the [changelog](docs/changelog.md).

## Roadmap

Lune will grow step by step as it is being used for learning. No specific features or dates have been decided for future versions.

- [x] v0.1.0: first interpreter, browser playground, and documentation
- [x] v0.2.0: loop control, `for each`, word comparisons, more built-in functions, and playground improvements
- [x] v0.3.0: the Lune language system with symbols for values and words for flow, records, interpolation, and the Lune Mono theme
- [x] v0.4.0: more maths and list functions, `type()`, and default parameter values
- [x] v0.5.0: selection with the `match` statement
- [x] v0.6.0: first commands for building web pages
- [x] v0.7.0: powers with `^`, saved values with `remember`, checkboxes on web pages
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
| `lessons.js` | The interactive course and its checks |
| `src/` | Templates for the playground and the beginner's guide |
| `build.js` | Builds the playground pages and the beginner's guide |
| `tests.js` | Automated tests |
| `spec-tests.js` | Tests of the language features against the specification |
| `docs/` | German documentation |
| `assets/` | Logo files and the Lune Mono theme |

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
