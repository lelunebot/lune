const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { LANGUAGE, lex, parse, run } = require("./interpreter.js");
const examples = require("./examples.js");
const { build } = require("./build.js");

let passed = 0;
const failures = [];

function test(name, fn) {
  try {
    fn();
    passed++;
  } catch (error) {
    failures.push(name + "\n  " + (error.stack || error.message));
  }
}

function output(source, expected, options) {
  test(source.split("\n")[0] + " => " + JSON.stringify(expected), () => {
    const result = run(source, options);
    assert.strictEqual(result.error, null, result.error && result.error.message);
    assert.deepStrictEqual(result.output, expected.map(String));
  });
}

function error(source, pattern, line, options) {
  test("error: " + source.slice(0, 80).replace(/\n/g, " | "), () => {
    const result = run(source, options);
    assert.strictEqual(result.ok, false, "Expected an error for: " + source);
    assert.match(result.error.message, pattern);
    assert.strictEqual(typeof result.error.line, "number");
    if (line !== undefined) assert.strictEqual(result.error.line, line, result.error.message);
    assert.ok(result.error.message.startsWith("Line " + result.error.line + ": "));
    return result;
  });
}

test("lexer tracks tokens and lines", () => {
  const tokens = lex('let x = 12\nprint "hi" # comment');
  assert.deepStrictEqual(tokens.map(t => t.type), ["KEYWORD", "NAME", "SYMBOL", "NUMBER", "NEWLINE", "KEYWORD", "STRING", "EOF"]);
  assert.strictEqual(tokens[5].line, 2);
});

test("parser builds a precedence tree", () => {
  const tree = parse("print 2 + 3 * 4");
  assert.strictEqual(tree.type, "Program");
  assert.strictEqual(tree.body[0].values[0].operator, "+");
  assert.strictEqual(tree.body[0].values[0].right.operator, "*");
});

output("", []);
output("# only a comment\n\n", []);
output('print "Hello # not a comment" # comment', ["Hello # not a comment"]);
output("print\nprint 1", ["", "1"]);
output('print "a", 2, true, nothing', ["a 2 true nothing"]);
output('print("a")\nprint (2 + 3) * 4', ["a", 20]);
output("let x = 5\nx = x + 1\nprint x", [6]);
output('let größe = 3\nprint größe', [3]);
output("print 1; print 2", [1, 2]);
output("print 1 +\n2", [3]);
output("print 1\r\nprint 2", [1, 2]);

output("print 2 + 3 * 4, (2 + 3) * 4", ["14 20"]);
output("print 10 - 3 - 2, 20 / 5 / 2", ["5 2"]);
output("print 7 / 2, 7 % 3, -3 * -2, +4", ["3.5 1 6 4"]);
output("print 1.5 + .5", [2]);
output('print "a" + "b", "n=" + 3, 3 + "x"', ['ab n=3 3x']);
output('print "value: " + true + "/" + nothing', ["value: true/nothing"]);
test("string escape sequences", () => {
  const source = 'print ' + JSON.stringify('a\nb\t"c"') + ", 'single'";
  assert.deepStrictEqual(run(source).output, ['a\nb\t"c" single']);
});
output("print “phone quotes”", ["phone quotes"]);
output("print true == true, true != false, nothing == nothing", ["true true true"]);
output('print 1 < 2, 2 <= 2, 3 > 4, 3 >= 4, "a" < "b"', ["true true false false true"]);
output("print [1, [2]] == [1, [2]], [1] != [2]", ["true true"]);
output('print 1 == "1"', ["false"]);
output("print true or false and false, not 1 == 2, not true or true", ["true true true"]);
output("print false and (1 / 0 == 1), true or (1 / 0 == 1)", ["false true"]);

output([
  "function classify(n)",
  '  if n < 0 then',
  '    return "negative"',
  "  else if n == 0 then",
  '    return "zero"',
  "  else if n < 10 then",
  '    return "small"',
  "  else",
  '    return "big"',
  "  end",
  "end",
  "print classify(-2), classify(0), classify(5), classify(20)"
].join("\n"), ["negative zero small big"]);
output("if false then print 1 end\nif true then print 2 else print 3 end", [2]);
output("if false then\n print 1\nelse\n if true then\n print 2\n end\nend", [2]);

output("let n = 0\nwhile n < 3 do\n n = n + 1\n print n\nend", [1, 2, 3]);
output("while false do print 1 end", []);
output("let n = 0\nrepeat 3 times\n let x = 2\n n = n + x\nend\nrepeat 0 times\n print 99\nend\nprint n", [6]);
output("for i from 1 to 4\n print i\nend", [1, 2, 3, 4]);
output("for i from -1 to 0\n for j from 1 to 2\n print i, j\n end\nend", ["-1 1", "-1 2", "0 1", "0 2"]);
output("let endValue = 2\nfor i from 1 to endValue\n endValue = 1\n print i\nend", [1, 2]);

output('function greet(name)\n return "Hello " + name\nend\nprint greet("Sam")', ["Hello Sam"]);
output("function nothingHere()\n print 1\nend\nprint nothingHere()", ["1", "nothing"]);
output("function f()\n repeat 3 times\n return 7\n end\n print 8\nend\nprint f(), 9", ["7 9"]);
output("function fact(n)\n if n <= 1 then return 1 end\n return n * fact(n - 1)\nend\nprint fact(5)", [120]);
output("function even(n)\n if n == 0 then return true end\n return odd(n - 1)\nend\nfunction odd(n)\n if n == 0 then return false end\n return even(n - 1)\nend\nprint even(6)", [true]);
output("function makeCounter()\n let n = 0\n function next()\n n = n + 1\n return n\n end\n return next\nend\nlet c = makeCounter()\nprint c(), c()", ["1 2"]);
output("let x = 1\nfunction f(x)\n let y = 2\n x = x + y\n return x\nend\nprint f(10), x", ["12 1"]);
output("let total = 0\nfunction add()\n total = total + 1\n return\nend\nadd()\nprint total", [1]);

output('let a = [1, [2, 3], "x"]\nprint a[0], a[1][1], a[2], length(a)\na[1][0] = 9\nprint a', ['1 3 x 3', '[1, [9, 3], "x"]']);
output("let a = [\n 1,\n 2,\n]\npush(a, 3)\nprint a, pop(a), a", ["[1, 2, 3] 3 [1, 2]"]);
output('print [] , length(""), "A😀"[1], length("A😀")', ['[] 0 😀 2']);
output("print [1, 2] + [3]", ["[1, 2, 3]"]);
output("let a = []\npush(a, a)\nprint a, a == a", ["[[...]] true"]);
output("let a = []\nlet b = []\npush(a, a)\npush(b, b)\nprint a == b", [true]);

output("print random(3, 3)", [3], { random: () => 0.5 });
output("print random(1, 6)", [1], { random: () => 0 });
output("print random(-2, 2)", [2], { random: () => 0.99999 });
test("random stays in range", () => {
  const result = run("repeat 100 times\n print random(1, 6)\nend");
  assert.ok(result.ok);
  for (const value of result.output) assert.ok(Number(value) >= 1 && Number(value) <= 6 && Number.isInteger(Number(value)));
});
output("print round(2.5), round(-2.5), round(3.1415, 2), round(-0.1)", ["3 -3 3.14 0"]);
output('print text(3), text(nothing), text([1, "a"])', ['3 nothing [1, "a"]']);
output('print number(" 12 "), number("-2.5"), number(7), number(".5")', ["12 -2.5 7 0.5"]);

test("ask passes questions and returns text or nothing", () => {
  const questions = [];
  const answers = ["Sam", null];
  const result = run('print ask("Name?")\nprint ask()', {
    ask(question) { questions.push(question); return answers.shift(); }
  });
  assert.ok(result.ok);
  assert.deepStrictEqual(questions, ["Name?", ""]);
  assert.deepStrictEqual(result.output, ["Sam", "nothing"]);
});

test("each run starts with fresh variables", () => {
  assert.ok(run("let a = 1").ok);
  assert.ok(run("let a = 2").ok);
});

// Errors
error("print 1\nlet score = 2\nprint scor", /I don't know the variable 'scor'\. Did you mean 'score'\?/, 3);
error("unknownThing = 1", /I don't know the variable 'unknownThing'/, 1);
error("let x = 1\nlet x = 2", /already exists/, 2);
error("let if = 2", /special word/, 1);
error("print @", /don't understand the character/, 1);
error('print 1\nprint "unfinished', /closing quote/, 2);
error('print "' + "\\" + 'q"', /escape sequence/, 1);
error("print 1\n\nif true then\n print 2", /missing its closing 'end'/, 3);
error("end", /doesn't belong to any block/, 1);
error("else", /needs an 'if'/, 1);
error("if 1 then print 2 end", /condition must be true or false/, 1);
error("if true print 2 end", /expected 'then'/, 1);
error("while true print 2 end", /expected 'do'/, 1);
error("print 1 2", /didn't expect '2'/, 1);
error("5 = 2", /can't assign/, 1);
error("let x 5", /expected '='/, 1);
error("3 + 4", /doesn't do anything/, 1);
error("print 1 / 0", /divide by zero/, 1);
error("print 1 % 0", /remainder/, 1);
error('print "a" * 2', /needs two numbers/, 1);
error('print "a" + [1]', /can't join/, 1);
error("print nothing + 1", /can't add/, 1);
error('print 1 < "a"', /can't compare/, 1);
error("print not 1", /condition must be true or false/, 1);
error('print -"a"', /needs a number/, 1);
error("print [1, 2][2]", /first position is 0 and the last is 1/, 1);
error("print [1][-1]", /no position -1/, 1);
error("print [1][0.5]", /position must be a whole number/, 1);
error("print [][0]", /list is empty/, 1);
error("print 5[0]", /only use/, 1);
error('let a = "abc"\na[0] = "b"', /can't be changed/, 2);
error("print [1, 2", /expected ']'/, 1);
error("return 1", /only works inside a function/, 1);
error("function f(a, a)\nend", /used twice/, 1);
error("function f(a)\nend\nf()", /needs 1 value, but got 0/, 3);
error("let a = 1\na()", /only call a function/, 2);
error("if true then\n let hidden = 1\nend\nprint hidden", /don't know the variable 'hidden'/, 4);
error("repeat -1 times\nend", /whole number/, 1);
error("repeat 1.5 times\nend", /whole number/, 1);
error("for i from 3 to 1\nend", /must not be bigger/, 1);
error("for i from 1 to 2.5\nend", /whole numbers/, 1);
error("print length(3)", /needs a list or text/, 1);
error("push(3, 1)", /needs a list/, 1);
error("pop([])", /list is empty/, 1);
error("print random(5, 1)", /must not be bigger/, 1);
error("print random(1.2, 3)", /two whole numbers/, 1);
error('print number("hello")', /can't turn/, 1);
error('print number("")', /can't turn/, 1);
error("print number(true)", /needs text or a number/, 1);
error("print round(1, 20)", /second value/, 1);
error("print ask()", /needs an input method/, 1);
error("let length = 1", /built-in function/, 1);
error("length = 1", /built-in function/, 1);
error("let x = 1\nx++", /x = x \+ 1/, 2);
error("let 2x = 1", /cannot start with a number/, 1);
error("while true do\nend", /too many steps/, 1, { maxSteps: 1000 });
error("repeat 5 times\n print 1\nend", /too many steps/, undefined, { maxSteps: 3 });
error("function f()\n print 1 / 0\nend\n\nf()", /divide by zero/, 2);
error("function forever()\n forever()\nend\nforever()", /Too many function calls/, 2);
error("print " + "(".repeat(150) + "1" + ")".repeat(150), /nested too deeply|Too many parts/, 1);
error("print " + Array(1000).fill("1").join(" + "), /nested too deeply/, 1);
error("repeat 2001 times\n print 1\nend", /too much output/, 2);
error('let s = "abcdefghij"\nrepeat 30 times\n s = s + s\nend', /too long/, 3);

test("output before runtime error is preserved", () => {
  const result = run('print "before"\nprint 1 / 0');
  assert.deepStrictEqual(result.output, ["before"]);
});
test("syntax errors prevent any execution", () => {
  const result = run('print "before"\nprint @');
  assert.deepStrictEqual(result.output, []);
});

// Examples and build
test("there are 5 to 8 examples", () => {
  assert.ok(examples.length >= 5 && examples.length <= 8);
});
const expectedExamples = [
  ["Hello, world!", "My language is called " + LANGUAGE.name],
  ["Count: 1", "Count: 2", "Count: 3", "You rolled 1", "You rolled 1", "Rounded: 4"],
  ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"],
  ["Hello, Alex!", "5 factorial = 120"],
  ["1 Apples", "2 Bread", "3 Milk", "4 Chocolate", "Removed: Chocolate", '["Apples", "Rolls", "Milk"]'],
  ["Correct!"],
  ["Total: 9.85 EUR", "You have 0.15 EUR left"]
];
examples.forEach((example, index) => {
  test("example: " + example.name, () => {
    const result = run(example.code.split("__LANGUAGE_NAME__").join(LANGUAGE.name), { random: () => 0, ask: () => "1" });
    if (index < expectedExamples.length) {
      assert.strictEqual(result.error, null);
      assert.deepStrictEqual(result.output, expectedExamples[index]);
    } else {
      assert.strictEqual(result.ok, false);
      assert.match(result.error.message, /Did you mean 'score'/);
    }
  });
});

test("generated files are up to date", () => {
  for (const [file, content] of Object.entries(build())) {
    assert.strictEqual(fs.readFileSync(path.join(__dirname, file), "utf8"), content, file + " needs rebuilding");
  }
});

test("standalone playground contains working inline scripts", () => {
  const html = fs.readFileSync(path.join(__dirname, "playground.html"), "utf8");
  assert.ok(!/<script[^>]+src=/i.test(html));
  // The only permitted link is an embedded favicon; no external resources.
  for (const link of html.matchAll(/<link[^>]*>/gi)) {
    assert.match(link[0], /^<link rel="icon" type="image\/svg\+xml" href="data:image\/svg\+xml,[^"]+">$/);
  }
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  assert.strictEqual(scripts.length, 3);
  const context = vm.createContext({});
  context.globalThis = context;
  vm.runInContext(scripts[0], context);
  vm.runInContext(scripts[1], context);
  assert.strictEqual(context.ProgrammingLanguage.run("print 2 + 2").output[0], "4");
  assert.strictEqual(context.LanguageExamples.length, examples.length);
  new vm.Script(scripts[2]);
});

test("guide contains runnable examples", () => {
  const guide = fs.readFileSync(path.join(__dirname, "GUIDE.md"), "utf8");
  const blocks = [...guide.matchAll(/~~~[^\n]*\n([\s\S]*?)~~~/g)].map(m => m[1]);
  let checked = 0;
  for (const block of blocks) {
    if (!/^\s*(print|let|if|repeat|for|while|function|#)/m.test(block)) continue;
    const result = run(block, { ask: () => "20" });
    if (block.split("\n").includes("print scor")) {
      assert.strictEqual(result.ok, false);
    } else {
      assert.strictEqual(result.error, null, block + "\n" + (result.error && result.error.message));
    }
    checked++;
  }
  assert.ok(checked >= 15);
});

for (const failure of failures) console.error("FAIL: " + failure);
console.log(passed + " passed, " + failures.length + " failed.");
if (failures.length) process.exitCode = 1;
