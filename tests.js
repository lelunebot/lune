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
output("for i in 1..4\n print i\nend", [1, 2, 3, 4]);
output("for i in -1..0\n for j in 1..2\n print i, j\n end\nend", ["-1 1", "-1 2", "0 1", "0 2"]);
output("let endValue = 2\nfor i in 1..endValue\n endValue = 1\n print i\nend", [1, 2]);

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
output("print [1][-1]", [1]);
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
// v0.2: counting down is allowed now (see the v0.2 tests below).
output("for i in 3..1\n print i\nend", [3, 2, 1]);
error("for i in 1..2.5\nend", /whole numbers/, 1);
error("print length(3)", /needs a list, text or record/, 1);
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
error("let x = 1\nx++", /score = score \+ 1/, 2);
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

// ---------------------------------------------------------------------------
// Lune v0.2: new language features
// ---------------------------------------------------------------------------

// 1. Loop control: stop and skip
output("for i in 1..5\n if i == 3 then stop end\n print i\nend\nprint \"done\"", [1, 2, "done"]);
output("for i in 1..5\n if i == 3 then skip end\n print i\nend", [1, 2, 4, 5]);
output("let n = 0\nwhile n < 10 do\n n = n + 1\n if n == 2 then skip end\n if n == 4 then stop end\n print n\nend", [1, 3]);
output("repeat 5 times\n stop\n print \"never\"\nend\nprint \"after\"", ["after"]);
output("repeat 3 times\n skip\n print \"never\"\nend\nprint \"after\"", ["after"]);
output("repeat 3 times stop end\nprint 1", [1]);
output("let fruits = [\"a\", \"b\", \"c\", \"d\"]\nfor f in fruits\n if f == \"b\" then skip end\n if f == \"d\" then stop end\n print f\nend", ["a", "c"]);
output("for i in 1..3\n for j in 1..3\n  if j == 2 then stop end\n  print i, j\n end\nend", ["1 1", "2 1", "3 1"]);
output("for i in 1..3\n for j in 1..3\n  if j == 2 then skip end\n  print i, j\n end\n if i == 2 then stop end\nend", ["1 1", "1 3", "2 1", "2 3"]);
output("for i in 1..2\n if true then\n  stop\n end\n print \"never\"\nend\nprint \"after\"", ["after"]);
output("for i in 5..1\n if i == 3 then stop end\n print i\nend", [5, 4]);
output("function firstEven(list)\n for n in list\n  if n % 2 == 0 then return n end\n end\n return nothing\nend\nprint firstEven([1, 3, 4, 6])", [4]);
output("function f()\n repeat 3 times\n  stop\n end\n return \"finished\"\nend\nfor i in 1..2\n print f()\nend", ["finished", "finished"]);
output("repeat 2 times\n function f()\n  repeat 1 times\n   stop\n  end\n  return \"inner\"\n end\n print f()\nend", ["inner", "inner"]);
test("'skip' in a loop that never ends still respects the step limit", () => {
  const result = run("while true do\n skip\nend", { maxSteps: 200 });
  assert.strictEqual(result.ok, false);
  assert.match(result.error.message, /too many steps/);
});

error("stop", /'stop' can only be used inside a loop\./, 1);
error("print 1\nskip", /'skip' can only be used inside a loop\./, 2);
error("if true then\n stop\nend", /'stop' can only be used inside a loop/, 2);
error("repeat 1 times\nend\nstop", /'stop' can only be used inside a loop/, 3);
error("function f()\n skip\nend", /'skip' can only be used inside a loop/, 2);
error("repeat 2 times\n function f()\n  stop\n end\n f()\nend", /'stop' can only be used inside a loop/, 3);
error("let stop = 1", /'stop' is a special word/, 1);
error("let skip = 1", /'skip' is a special word/, 1);
error("repeat 2 times\n stop 5\nend", /didn't expect '5'/, 2);

// 2. For each
output("let fruits = [\"apple\", \"pear\", \"plum\"]\nfor fruit in fruits\n print fruit\nend", ["apple", "pear", "plum"]);
output("for fruit in [\"apple\", \"pear\"] do\n print uppercase(fruit)\nend", ["APPLE", "PEAR"]);
output("for letter in \"Lune\"\n print letter\nend", ["L", "u", "n", "e"]);
output("for letter in \"a😀b\" do print letter end", ["a", "😀", "b"]);
output("for x in []\n print x\nend\nfor x in \"\"\n print x\nend\nprint \"empty\"", ["empty"]);
output("for row in [[1, 2], [3]]\n print sum(row)\nend", [3, 3]);
output("let total = 0\nfor n in [1, 2, 3]\n total = total + n\nend\nprint total", [6]);
output("for n in range(1, 3)\n for m in range(1, 2)\n  print n, m\n end\nend", ["1 1", "1 2", "2 1", "2 2", "3 1", "3 2"]);
output("let list = [1, 2]\nfor n in list\n push(list, 9)\n print n\nend\nprint length(list)", [1, 2, 4]);
output("for n in [1, 2]\n n = 5\n print n\nend", [5, 5]);
error("for n in [1]\nend\nprint n", /don't know the variable 'n'/, 3);
error("for x in 5\nend", /'for ... in' needs a list, text, record or range, but got a number/, 1);
error("for x in true\nend", /'for ... in' needs a list, text, record or range/, 1);
error("for x in nothing\nend", /'for ... in' needs a list, text, record or range, but got nothing/, 1);
error("for x of [1]\nend", /expected 'in'/, 1);
output("for each in [1]\n print each\nend", [1]);
error("for x in [1]\n print x", /missing its closing 'end'/, 1);
error("let in = 1", /'in' is a special word/, 1);

// 3. Word comparisons and 'contains' were removed in v0.3 (see the migration tests below).

// 5. New built-ins
output('print uppercase("Hello!")', ["HELLO!"]);
output('print uppercase("")', [""]);
output('print lowercase("Hello!")', ["hello!"]);
output('print "[", trim("  hi  "), "]"', ["[ hi ]"]);
output('print trim("\\n x \\t")', ["x"]);
output('print split("one two  three"), split("  padded  "), split("")', ['["one", "two", "three"] ["padded"] []']);
output('print split("a,b,,c", ","), split("a-b", "-"), split("abc", "")', ['["a", "b", "", "c"] ["a", "b"] ["a", "b", "c"]']);
output('print split("a😀b", "")', ['["a", "😀", "b"]']);
output('print join(["a", "b"], "-"), join(["a", "b"]), join([], ","), join([1, true, nothing], ", ")', ["a-b ab  1, true, nothing"]);
output('print replace("banana", "a", "o"), replace("abc", "x", "y"), replace("aaa", "aa", "b")', ["bonono abc ba"]);
output("print reverse([1, 2, 3]), reverse(\"abc\"), reverse(\"a😀\"), reverse([])", ['[3, 2, 1] cba 😀a []']);
output("let a = [1, 2]\nprint reverse(a), a", ["[2, 1] [1, 2]"]);
output("print sort([3, 1, 2]), sort([10, 9, -1]), sort([\"pear\", \"apple\", \"plum\"]), sort([])", ['[1, 2, 3] [-1, 9, 10] ["apple", "pear", "plum"] []']);
output("let a = [2, 1]\nprint sort(a), a", ["[1, 2] [2, 1]"]);
output("print range(1, 5), range(3, 3), range(3, 1), range(-1, 1)", ["[1, 2, 3, 4, 5] [3] [3, 2, 1] [-1, 0, 1]"]);
output("print sum([1, 2, 3.5]), sum([]), sum([-1, 1])", ["6.5 0 0"]);
output("print min([3, 1, 2]), max([3, 1, 2]), min([\"b\", \"a\"]), max([\"b\", \"a\"]), min([7])", ["1 3 a b 7"]);
output("print slice([1, 2, 3, 4], 1, 3), slice([1, 2, 3], 0, 0), slice([1, 2, 3], 1, 99), slice([1, 2, 3], 5, 9), slice([1, 2, 3], 2, 1)", ["[2, 3] [] [2, 3] [] []"]);
output('print slice("hello", 1, 4), slice("a😀b", 1, 2), slice("abc", 0, 3)', ["ell 😀 abc"]);
output("let a = [1, 2, 3]\nlet b = slice(a, 0, 2)\nb[0] = 9\nprint a", ["[1, 2, 3]"]);

error("print uppercase(3)", /'uppercase' needs text, but got a number/, 1);
error("print lowercase([\"a\"])", /'lowercase' needs text/, 1);
error("print trim(nothing)", /'trim' needs text, but got nothing/, 1);
error("print split(5)", /'split' needs text/, 1);
error('print split("a", 1)', /'split' needs text/, 1);
error("print join(\"ab\")", /'join' needs a list/, 1);
error('print join([1], 2)', /'join' needs text/, 1);
error('print join([[1]])', /'join' can only join/, 1);
error('print replace("a", "", "b")', /can't be empty text/, 1);
error('print replace("a", "a")', /needs 3 values, but got 2/, 1);
error("print reverse(1)", /'reverse' needs a list or text/, 1);
error("print sort(\"abc\")", /'sort' needs a list, but got text/, 1);
error('print sort([1, "a"])', /mixes different kinds/, 1);
error("print sort([true])", /mixes different kinds/, 1);
error("print range(1, 2.5)", /'range' needs two whole numbers/, 1);
error("print range(1)", /needs 2 values, but got 1/, 1);
error("print range(1, 200000)", /too big/, 1);
error('print sum([1, "2"])', /'sum' needs a list of numbers/, 1);
error("print min([])", /'min' can't find a value because this list is empty/, 1);
error("print max([])", /'max' can't find a value because this list is empty/, 1);
error("print min([1, true])", /mixes different kinds/, 1);
output("print slice([1, 2], -1, 2)", ["[2]"]);
error("print slice([1, 2], 0.5, 2)", /whole numbers/, 1);
error("print slice(5, 0, 1)", /'slice' needs a list or text/, 1);
error("print slice([1, 2], 0)", /needs 3 values, but got 2/, 1);
error("let sum = 1", /built-in function/, 1);

// 6. Counting down and 'by'
output("for i in 3..1\n print i\nend", [3, 2, 1]);
output("for i in 0..-2\n print i\nend", [0, -1, -2]);
output("for i in 2..2\n print i\nend", [2]);
output("for i in 0..10 by 2\n print i\nend", [0, 2, 4, 6, 8, 10]);
output("for i in 0..9 by 2\n print i\nend", [0, 2, 4, 6, 8]);
output("for i in 10..0 by -3\n print i\nend", [10, 7, 4, 1]);
output("for i in 1..5 by -1\n print \"never\"\nend\nfor i in 5..1 by 1\n print \"never\"\nend\nprint \"done\"", ["done"]);
output("let step = 3\nfor i in 1..7 by step\n print i\nend", [1, 4, 7]);
output("for i in 1..5 by\n 2\n print i\nend", [1, 3, 5]);
output("for i in 1..3 by 1\n if i == 2 then skip end\n print i\nend", [1, 3]);

error("for i in 1..3 by 0\nend", /can't be 0/, 1);
error("for i in 1..3 by 0.5\nend", /whole number after 'by'/, 1);
error('for i in 1..3 by "2"\nend', /whole number after 'by'/, 1);
error("for i in 1..3 by\nend", /expected a value/, 2);
error("for i in 1.5..3\nend", /whole numbers/, 1);
error("let by = 1", /'by' is a special word/, 1);

// Assignment to an unknown name never suggests a built-in function.
test("assignment to undeclared 'score' keeps the v0.1 message", () => {
  const result = run("score = 5");
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.error.message, "Line 1: I don't know the variable 'score'. Create it first with 'let'.");
});
test("assignment to an undeclared name does not suggest a built-in", () => {
  for (const source of ["lenght = 1", "summ = 2", "reveres = []", "upercase = 1"]) {
    const result = run(source);
    assert.strictEqual(result.ok, false);
    assert.doesNotMatch(result.error.message, /Did you mean/);
    assert.match(result.error.message, /Create it first with 'let'\.$/);
  }
});
test("assignment to an undeclared name still suggests a close user variable", () => {
  let result = run("let scor = 1\nscore = 5");
  assert.strictEqual(result.error.message, "Line 2: I don't know the variable 'score'. Did you mean 'scor'?");
  result = run("let total = 1\ntotl = 2");
  assert.strictEqual(result.error.message, "Line 2: I don't know the variable 'totl'. Did you mean 'total'?");
  result = run("function greet()\nend\ngreet2 = 1");
  assert.match(result.error.message, /Did you mean 'greet'\?$/);
});

test("reading an unknown name prefers a close user variable over built-ins", () => {
  assert.strictEqual(run("let lengthxzz = 1\nprint lengthx").error.message, "Line 2: I don't know the variable 'lengthx'. Did you mean 'lengthxzz'?");
  assert.strictEqual(run("let scor = 1\nprint score").error.message, "Line 2: I don't know the variable 'score'. Did you mean 'scor'?");
  assert.strictEqual(run("print score").error.message, "Line 1: I don't know the variable 'score'. Did you mean 'sort'?");
  assert.strictEqual(run("let unrelated = 1\nprint score").error.message, "Line 2: I don't know the variable 'score'. Did you mean 'sort'?");
});

// ---------------------------------------------------------------------------
// Lune v0.3: the language system
// ---------------------------------------------------------------------------

// 1. Removed v0.2 word comparisons and 'contains' give migration errors
error("print 1 is 1", /^Line 1: 'is' was removed in Lune 0\.3\. Use '==' instead\.$/, 1);
error("print 1 is not 2", /'is not' was removed in Lune 0\.3\. Use '!=' instead\./, 1);
error("print 3 is greater than 2", /'is greater than' was removed in Lune 0\.3\. Use '>' instead\./, 1);
error("print 3 is less than 2", /'is less than' was removed in Lune 0\.3\. Use '<' instead\./, 1);
error("print\n\n2 is at least 1", /^Line 3: 'is at least' was removed in Lune 0\.3\. Use '>=' instead\.$/, 3);
error("print 2 is at most 1", /'is at most' was removed in Lune 0\.3\. Use '<=' instead\./, 1);
error("print [1, 2] contains 2", /^Line 1: 'contains' was removed in Lune 0\.3\. Use: value in list$/, 1);
error('print "hello" contains "ell"', /'contains' was removed/, 1);
error("if 1 is 1 then print 1 end", /'is' was removed/, 1);
error("let age = 3\nwhile age is greater than 1 do\n age = age - 1\nend", /'is greater than' was removed/, 2);
// The removed words are no longer reserved, so they can be variable names again.
output("let is = 1\nlet contains = 2\nlet from = 3\nlet each = 4\nlet greater = 5\nprint is, contains, from, each, greater", ["1 2 3 4 5"]);
output("let least = 7\nprint least", [7]);

// 2. 'in' and 'not in'
output("print 2 in [1, 2, 3], 5 in [1, 2], 1 in []", ["true false false"]);
output('print "ell" in "hello", "z" in "hello", "" in "abc"', ["true false true"]);
output("print [1] in [[1], [2]], [1] in [1], \"1\" in [1]", ["true false false"]);
output('let person = { name: "Sam" }\nprint "name" in person, "age" in person, "age" not in person', ["true false true"]);
output("print 3 not in [1, 2], 1 not in [1, 2]", ["true false"]);
output("print not 1 in [1], not (1 in [2])", ["false true"]);
output('print "a" + "b" in "xaby", 1 + 1 in [2]', ["true true"]);
output("print 2 in [1, 2] == true, 2 in 1..3", ["true true"]);
output('if "Sam" in ["Sam", "Alex"] then print "yes" end', ["yes"]);
output("print 1 in\n[1]", [true]);
error("print 1 in 5", /'in' needs a list, text or record on its right, but got a number/, 1);
error('print 1 in "abc"', /'in' can only look for text inside text, but got a number/, 1);
error('print 1 in { a: 1 }', /field name \(text\) in a record/, 1);
error("print 1 in", /expected a value/, 1);
error("print 1 not 2", /didn't expect/, 1);

// 3. 'then' and 'do' stay required
error("if true print 2 end", /expected 'then'/, 1);
error("while true print 2 end", /expected 'do'/, 1);
error("if true\n print 2\nend", /expected 'then'/, 1);
error("while true\n print 2\nend", /expected 'do'/, 1);
error("if false then\n print 1\nelse if true\n print 2\nend", /expected 'then'/, 3);
output("if true then print 1 else print 2 end\nwhile false do print 3 end", [1]);

// 4. Ranges and 'for ... in'
output("print 1..5, 5..1, 3..3, -2..1, 0..0", ["[1, 2, 3, 4, 5] [5, 4, 3, 2, 1] [3] [-2, -1, 0, 1] [0]"]);
output("print 1 + 1..2 * 2, length(1..100)", ["[2, 3, 4] 100"]);
output("let numbers = 2..4\nprint numbers, numbers[-1], 3 in numbers", ["[2, 3, 4] 4 true"]);
output("for count in 1..4\n print count\nend", [1, 2, 3, 4]);
output("for count in 4..1\n print count\nend", [4, 3, 2, 1]);
output("for count in 0..10 by 2\n print count\nend", [0, 2, 4, 6, 8, 10]);
output("for count in 10..0 by -2\n print count\nend", [10, 8, 6, 4, 2, 0]);
output("for count in 1..5 by -1\n print \"never\"\nend\nfor count in 5..1 by 1\n print \"never\"\nend\nprint \"done\"", ["done"]);
output("let step = 3\nfor count in 1..7 by step\n print count\nend", [1, 4, 7]);
output("for count in 1..3 do\n print count\nend", [1, 2, 3]);
output("for fruit in [\"apple\", \"pear\"]\n print fruit\nend", ["apple", "pear"]);
output("for letter in \"a😀b\"\n print letter\nend", ["a", "😀", "b"]);
output('for field in { name: "Sam", score: 1 }\n print field\nend', ["name", "score"]);
output("for fruit in [\"a\", \"b\", \"c\", \"d\"] by 2\n print fruit\nend\nfor fruit in [\"a\", \"b\", \"c\"] by -1\n print fruit\nend", ["a", "c", "c", "b", "a"]);
output("for count in 1..3\n if count == 2 then skip end\n print count\nend\nfor count in 1..9\n if count == 3 then stop end\n print count\nend", [1, 3, 1, 2]);
output("let total = 0\nfor count in 1..5\n total += count\nend\nprint total", [15]);
output("for outer in 1..2\n for inner in 1..2\n  print outer, inner\n end\nend", ["1 1", "1 2", "2 1", "2 2"]);
test("a huge range in a for loop is counted lazily", () => {
  const result = run("for count in 1..1000000000000\n if count == 3 then stop end\n print count\nend");
  assert.strictEqual(result.error, null, result.error && result.error.message);
  assert.deepStrictEqual(result.output, ["1", "2"]);
});
error("for count in 1..2\nend\nprint count", /don't know the variable 'count'/, 3);
error("for each fruit in fruits\nend", /^Line 1: 'for each' was removed in Lune 0\.3\. Use: for fruit in \.\.\.$/, 1);
error("for i from 1 to 10\nend", /^Line 1: 'for \.\.\. from \.\.\. to \.\.\.' was removed in Lune 0\.3\. Use: for i in 1\.\.10$/, 1);
error("for day from 1 to 7\nend", /Use: for day in 1\.\.10$/, 1);
error("for count in 1..3 by 0\nend", /can't be 0/, 1);
error("for count in 1..3 by 0.5\nend", /whole number after 'by'/, 1);
error('for count in 1..3 by "2"\nend', /whole number after 'by'/, 1);
error("for count in 1.5..3\nend", /whole numbers on both sides/, 1);
error("print 1.5..3", /A range needs whole numbers/, 1);
error('print "a".."c"', /A range needs whole numbers/, 1);
error("print 1..2..3", /only have one '\.\.'/, 1);
error("print 1..1000000000000", /too big/, 1);
error("for count of 1..3\nend", /expected 'in'/, 1);
error("for count in 1..3\n print count", /missing its closing 'end'/, 1);

// 5. Compound assignment
output("let score = 5\nscore += 3\nscore -= 2\nscore *= 4\nscore /= 3\nprint score", [8]);
output('let greeting = "Hi"\ngreeting += " there"\ngreeting += "!"\nprint greeting', ["Hi there!"]);
output("let items = [1, 2, 3]\nitems[0] += 10\nitems[-1] *= 5\nprint items", ["[11, 2, 15]"]);
output("let lists = [[1]]\nlists[0] += [2]\nprint lists", ["[[1, 2]]"]);
output("let person = { score: 2 }\nperson.score += 5\nperson.score *= 3\nperson[\"score\"] -= 1\nprint person.score", [20]);
output("let score = 1\nscore +=\n 2\nprint score", [3]);
error("missing += 1", /don't know the variable 'missing'/, 1);
error("score += 1", /Create it first with 'let'\./, 1);
error("let word = \"a\"\nword -= \"b\"", /needs two numbers/, 2);
error("let score = 1\nscore /= 0", /divide by zero/, 2);
error("let person = { score: 1 }\nperson.missing += 1", /no field 'missing'/, 2);
error('let word = "abc"\nword[0] += "x"', /can't be changed/, 2);
error("5 += 1", /can't assign/, 1);
error("let score = 1\nscore +=", /expected a value/, 2);

// 6. Records
output('let person = { name: "Sam", score: 0 }\nprint person', ['{ name: "Sam", score: 0 }']);
output('print { "full name": "Sam Lee", age: 12 }', ['{ "full name": "Sam Lee", age: 12 }']);
output("print {}, { }", ["{} {}"]);
output('print {\n  name: "Sam",\n  score: 0,\n}', ['{ name: "Sam", score: 0 }']);
output('let person = { name: "Sam" }\nprint person.name\nperson.age = 12\nperson["full name"] = "Sam Lee"\nprint person, person["full name"]', ['Sam', '{ name: "Sam", age: 12, "full name": "Sam Lee" } Sam Lee']);
output('let person = { name: "Sam", score: 0 }\nprint keys(person), values(person), length(person)', ['["name", "score"] ["Sam", 0] 2']);
output('let person = { name: "Sam", score: 0 }\nprint remove(person, "score"), person, remove(person, "name"), person', ['0 { name: "Sam" } Sam {}']);
output('let first = { a: 1 }\nlet second = first\nsecond.a = 2\nprint first', ["{ a: 2 }"]);
output('print { a: 1, b: [1, 2] } == { b: [1, 2], a: 1 }, { a: 1 } == { a: 2 }, { a: 1 } == { a: 1, b: 2 }, { a: 1 } == [1], { a: 1 } != { a: 2 }', ["true false false false true"]);
output('let node = {}\nnode.self = node\nprint node, node == node', ["{ self: {...} } true"]);
output('print { end: 1, if: 2 }.end, { a: { b: { c: 3 } } }.a.b.c', ["1 3"]);
output('let person = { name: "Sam" }\nperson.name = "Alex"\nprint keys(person)', ['["name"]']);
error('let person = { name: "Sam" }\nprint person.nam', /^Line 2: This record has no field 'nam'\. Did you mean 'name'\?$/, 2);
error('let person = { name: "Sam", score: 0 }\nprint person.xyz', /no field 'xyz'\. Its fields are: name, score\./, 2);
error('print {}.anything', /no field 'anything'\. It has no fields yet\./, 1);
error('let person = { name: "Sam" }\nprint person["nome"]', /Did you mean 'name'\?/, 2);
error('let person = { name: "Sam" }\nprint person[1]', /field name must be text, but got a number/, 2);
error('print "abc".length', /can only use '\.' to read a field of a record, but this is text/, 1);
error('let score = 1\nscore.x = 2', /can only use '\.' with a record, but this is a number/, 2);
error('print { name }', /expected ':'/, 1);
error('print { 1: 2 }', /expected a field name/, 1);
error('print { name: "Sam"', /expected '}'/, 1);
error('print keys([1])', /'keys' needs a record, but got a list/, 1);
error('print values(1)', /'values' needs a record/, 1);
error('print remove({ a: 1 }, "b")', /no field 'b'/, 1);
error('let keys = 1', /built-in function/, 1);

// 7. String interpolation
output('let name = "Sam"\nlet score = 3\nprint "Hi {name}, you have {score + 1} points"', ["Hi Sam, you have 4 points"]);
output('let name = "Sam"\nprint \'Hello {name}\'', ["Hello Sam"]);
output('print "{{literal}} {{name}}"', ["{literal} {name}"]);
output('print "a } b", "{{ {{ }}"', ["a } b { { }"]);
output('let name = "Sam"\nprint "{name}{name}", "{ uppercase(name) }", "{join([name], \"\")}"', ['SamSam SAM Sam']);
output('print "{ {a: 1}.a }", "{{name}: {1 + 2}}"', ["1 {name}: 3}"]);
output('print "{[1, 2]} {true} {nothing}"', ['[1, 2] true nothing']);
output('let person = { name: "Sam" }\nprint "{person.name} {person}"', ['Sam { name: "Sam" }']);
output('let items = ["a", "b"]\nprint "{items[-1]}"', ["b"]);
output('print "{ join(["x"], "") }"', ["x"]);
error('print "a"\nprint "{missing}"', /don't know the variable 'missing'/, 2);
error('print "{1 +}"', /Inside the \{ \} in this text/, 1);
error('print "{1 2}"', /Inside the \{ \} in this text: I didn't expect '2'/, 1);
error('print "{ }"', /empty/, 1);
error('print "abc {name"', /closing/, 1);
error('print "{1 / 0}"', /divide by zero/, 1);

// 8. Negative indexes
output('let items = [10, 20, 30]\nprint items[-1], items[-2], items[-3], "abc"[-1], "a😀"[-1]', ["30 20 10 c 😀"]);
output('let items = [10, 20, 30]\nitems[-1] = 99\nprint items', ["[10, 20, 99]"]);
output('let items = [[1, 2], [3, 4]]\nprint items[-1][-2]', [3]);
error("print [1, 2][-3]", /There is no position -3 in this list\. The first position is 0 and the last is 1 \(or -1, counting from the end\)\./, 1);
error('print ""[-1]', /empty/, 1);
error("print [][-1]", /empty/, 1);
error("print [1, 2][2]", /no position 2/, 1);
error("print [1, 2][-1.5]", /whole number/, 1);

// Limits still apply
error("let total = 0\nfor count in 1..1000000000\n total += count\nend", /too many steps/, undefined, { maxSteps: 5000 });

// Examples and build
test("there are at least 5 examples", () => {
  // v0.2 adds examples for the new features, so there is no upper limit any more.
  assert.ok(examples.length >= 5);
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
const expectedNewExamples = {
  "16. Profilseite": [],
  "17. Zähler mit Knöpfen": [],
  "19. Potenzen": ["9", "1024", "512", "-4"],
  "20. Ein Zähler, der sich merkt": ["This is visit number 1"],
  "21. Kontrollkästchen": [],
  "22. Quiz mit gemerktem Bestwert": [],
  "23. Zinsrechner": [],
  "24. Einkaufsliste": [],
  "25. Zahlen raten": [],
  "26. Zufällige Karte": [],
  "27. Packliste": [],
  "15. Ampel mit match": ["red: Stop", "green: Go", "yellow: Wait", "blue: Go", "purple: Unknown color"],
  "14. Quiz und Würfel": ["Shuffled questions:","What is the capital of France?","How many legs does a spider have?","Is the moon a planet?","What is the square root of 81?","Answer type: text","What is the square root of 81? -> not sure","Answer type: number","What is the square root of 81? -> 9","Dice: [1, 1, 1]","Average rounded down: 1"],
  "8. Countdown und Überspringen": ["5", "4", "3", "2", "1", "Go!", "0", "2", "6"],
  "9. Für jedes Element": ["APPLE has 5 letters", "PLUM has 4 letters", "L", "u", "n", "e"],
  "10. Vergleiche": ["Sam is old enough", "But still younger than 18", "Alex is on the list"],
  "12. Datensätze": ['{ name: "Sam", score: 10, "high score": 25, level: 2 }', "Sam 25", "name = Sam", "score = 10", "high score = 25", "level = 2", "Level is set", '["name", "score", "high score", "level"] 4'],
  "13. Text mit Werten": ["Hi Alex, you have 7 points.", "Next time you will have 8 points.", "The last item is plum.", "Curly brackets look like this: { }"],
  "11. Text und Listen": ['["lune", "is", "fun", "to", "learn"]', "lune-is-fun-to-learn learn to fun is lune", "  lune is easy to learn  ", "[1, 3, 4, 7] [3, 7, 1, 4]", "Sum: 15 Smallest: 1 Biggest: 7", "[1, 2, 3, 4, 5] [1, 7]"]
};
examples.forEach((example, index) => {
  test("example: " + example.name, () => {
    const result = run(example.code.split("__LANGUAGE_NAME__").join(LANGUAGE.name), { random: () => 0, ask: () => "1" });
    if (example.code.split("\n").includes("print scor")) {
      assert.strictEqual(result.ok, false);
      assert.match(result.error.message, /Did you mean 'score'/);
    } else if (index < expectedExamples.length) {
      assert.strictEqual(result.error, null);
      assert.deepStrictEqual(result.output, expectedExamples[index]);
    } else if (expectedNewExamples[example.name]) {
      assert.strictEqual(result.error, null, result.error && result.error.message);
      assert.deepStrictEqual(result.output, expectedNewExamples[example.name]);
    } else {
      assert.strictEqual(result.ok, false);
      assert.match(result.error.message, /Did you mean 'score'/);
    }
  });
});

// Click scenarios for the example pages, found by their labels.
function exampleCode(prefix) {
  return require("./examples.js").find(example => example.name.startsWith(prefix + ".")).code;
}
function memoryStore() {
  const items = new Map();
  return { items, getItem: key => (items.has(key) ? items.get(key) : null), setItem: (key, text) => items.set(key, text), removeItem: key => items.delete(key) };
}
function elementId(result, kind, label) {
  return result.page.elements.find(element => element.kind === kind && (element.label || element.text) === label).id;
}
function press(result, label) { return result.click(elementId(result, "button", label)); }
function typeInto(result, label, text) { return result.setInput(elementId(result, "input", label), text); }
function tickBox(result, label, value) { return result.setInput(elementId(result, "checkbox", label), value); }

test("example 22 quiz scores answers and keeps the best result", () => {
  const storage = memoryStore();
  const result = run(exampleCode("22"), { storage, random: () => 0.5 });
  typeInto(result, "Hauptstadt von Frankreich?", "Paris");
  typeInto(result, "Wie viele Beine hat eine Spinne?", "8");
  tickBox(result, "Der Mond ist ein Planet", false);
  assert.deepStrictEqual(press(result, "Auswerten").output, ["Du hast 3 von 3 richtig. Dein bester Stand: 3"]);
  typeInto(result, "Hauptstadt von Frankreich?", "Lyon");
  typeInto(result, "Wie viele Beine hat eine Spinne?", "6");
  tickBox(result, "Der Mond ist ein Planet", true);
  assert.deepStrictEqual(press(result, "Auswerten").output, ["Du hast 0 von 3 richtig. Dein bester Stand: 3"]);
  assert.strictEqual(storage.items.get("quiz best"), "3");
});

test("example 23 calculates compound interest and asks for both fields", () => {
  const result = run(exampleCode("23"), { random: () => 0.5 });
  typeInto(result, "Startbetrag in Euro", "1000");
  typeInto(result, "Anzahl der Jahre", "10");
  assert.deepStrictEqual(press(result, "Berechnen").output, ["Nach 10 Jahren mit 5 Prozent: 1628.89 Euro"]);
  typeInto(result, "Startbetrag in Euro", "");
  assert.deepStrictEqual(press(result, "Berechnen").output, ["Bitte fülle beide Felder aus."]);
});

test("example 24 shopping list survives a restart and can be cleared", () => {
  const storage = memoryStore();
  const result = run(exampleCode("24"), { storage });
  typeInto(result, "Was brauchst du?", "Milch");
  assert.deepStrictEqual(press(result, "Hinzufügen").output, ["Auf die Liste gesetzt: Milch"]);
  typeInto(result, "Was brauchst du?", "   ");
  assert.deepStrictEqual(press(result, "Hinzufügen").output, ["Bitte schreibe etwas auf."]);
  typeInto(result, "Was brauchst du?", "Brot");
  press(result, "Hinzufügen");
  const restarted = run(exampleCode("24"), { storage });
  assert.deepStrictEqual(press(restarted, "Liste zeigen").output, ["Einkaufsliste mit 2 Einträgen:", "- Milch", "- Brot"]);
  assert.deepStrictEqual(press(restarted, "Liste leeren").output, ["Die Liste ist leer."]);
  assert.deepStrictEqual(press(restarted, "Liste zeigen").output, ["Einkaufsliste mit 0 Einträgen:"]);
});

test("example 25 guessing game reports too low, too high and empty input", () => {
  const result = run(exampleCode("25"), { random: () => 0.5 });
  assert.deepStrictEqual(press(result, "Raten").output, ["Schreibe zuerst eine Zahl."]);
  typeInto(result, "Deine Zahl von 1 bis 20", "1");
  assert.deepStrictEqual(press(result, "Raten").output, ["Zu klein!"]);
  typeInto(result, "Deine Zahl von 1 bis 20", "20");
  assert.deepStrictEqual(press(result, "Raten").output, ["Zu groß!"]);
});

test("example 26 shows the current card and draws a new one on click", () => {
  const result = run(exampleCode("26"), { random: () => 0.5 });
  assert.strictEqual(result.error, null);
  const cardText = () => result.page.elements.find(element => element.kind === "paragraph").text;
  assert.match(cardText(), /^Deine jetzige Karte: (Apfel|Birne|Kirsche|Banane)$/);
  const before = cardText();
  press(result, "Neue Karte ziehen");
  assert.match(cardText(), /^Deine jetzige Karte: (Apfel|Birne|Kirsche|Banane)$/);
  assert.ok(result.page.elements.some(element => element.kind === "button" && element.text === "Neue Karte ziehen"));
  assert.ok(before.length > 0);
});

test("example 27 packing list counts ticked boxes and remembers the count", () => {
  const storage = memoryStore();
  const result = run(exampleCode("27"), { storage });
  tickBox(result, "Reisepass", true);
  tickBox(result, "Ladekabel", true);
  tickBox(result, "Wasserflasche", false);
  assert.deepStrictEqual(press(result, "Speichern").output, ["2 von 3 Dingen sind eingepackt."]);
  assert.strictEqual(storage.items.get("packed count"), "2");
});

test("every playground text has a German and an English version", () => {
  const html = fs.readFileSync(path.join(__dirname, "src", "playground.html"), "utf8");
  const deStart = html.indexOf("de: {");
  const enStart = html.indexOf("en: {", deStart);
  const de = html.slice(deStart, enStart);
  const en = html.slice(enStart, html.indexOf("let language = (function"));
  const keys = source => new Set([...source.matchAll(/"([a-z.A-Z]+)":/g)].map(match => match[1]));
  const deKeys = keys(de);
  const enKeys = keys(en);
  assert.ok(deKeys.size > 30);
  for (const key of deKeys) assert.ok(enKeys.has(key), "missing English text for " + key);
  for (const key of enKeys) assert.ok(deKeys.has(key), "missing German text for " + key);
  const used = [...html.matchAll(/data-i18n(?:-aria)?="([a-zA-Z.]+)"/g)].map(match => match[1]);
  for (const key of used) assert.ok(deKeys.has(key), "template uses unknown key " + key);
  assert.ok(html.includes('<option value="en">English</option>'));
});

test("every English example runs and prints as many lines as the German one", () => {
  const stubs = { random: () => 0, ask: () => "1" };
  for (const example of require("./examples.js")) {
    if (example.code.split("\n").includes("print scor")) continue; // the intentional error example
    const german = run(example.code, stubs);
    const english = run(example.en.code, stubs);
    assert.strictEqual(english.error, null, example.en.name + ": " + (english.error && english.error.message));
    assert.strictEqual(english.output.length, german.output.length, example.en.name);
  }
});

test("English example names and code exist for every example", () => {
  const all = require("./examples.js");
  assert.strictEqual(all.length, 27);
  for (const example of all) {
    assert.ok(example.en.name.length > 0);
    assert.ok(example.en.code.length > 0);
  }
  assert.strictEqual(all[21].en.name, "22. Quiz with a saved best score");
});

function englishCode(prefix) {
  return require("./examples.js").find(example => example.en.name.startsWith(prefix + ".")).en.code;
}

test("English quiz (22) scores answers and keeps the best result", () => {
  const storage = memoryStore();
  const result = run(englishCode("22"), { storage, random: () => 0.5 });
  typeInto(result, "Capital of France?", "Paris");
  typeInto(result, "How many legs does a spider have?", "8");
  tickBox(result, "The moon is a planet", false);
  assert.deepStrictEqual(press(result, "Check answers").output, ["You scored 3 out of 3. Your best: 3"]);
  typeInto(result, "Capital of France?", "Lyon");
  typeInto(result, "How many legs does a spider have?", "6");
  tickBox(result, "The moon is a planet", true);
  assert.deepStrictEqual(press(result, "Check answers").output, ["You scored 0 out of 3. Your best: 3"]);
});

test("English shopping list (24) remembers items across restarts", () => {
  const storage = memoryStore();
  const result = run(englishCode("24"), { storage });
  typeInto(result, "What do you need?", "Milk");
  assert.deepStrictEqual(press(result, "Add").output, ["Added to the list: Milk"]);
  typeInto(result, "What do you need?", "Bread");
  press(result, "Add");
  const restarted = run(englishCode("24"), { storage });
  assert.deepStrictEqual(press(restarted, "Show list").output, ["Shopping list with 2 items:", "- Milk", "- Bread"]);
  assert.deepStrictEqual(press(restarted, "Clear list").output, ["The list is empty."]);
});

test("English packing list (27) counts ticked boxes", () => {
  const storage = memoryStore();
  const result = run(englishCode("27"), { storage });
  tickBox(result, "Passport", true);
  tickBox(result, "Charger", true);
  tickBox(result, "Water bottle", false);
  assert.deepStrictEqual(press(result, "Save").output, ["2 of 3 things packed."]);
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
  assert.strictEqual(scripts.length, 4);
  const context = vm.createContext({});
  context.globalThis = context;
  vm.runInContext(scripts[0], context);
  vm.runInContext(scripts[1], context);
  vm.runInContext(scripts[2], context);
  assert.strictEqual(context.LanguageLessons.length, require("./lessons.js").length);
  assert.strictEqual(context.ProgrammingLanguage.run("print 2 + 2").output[0], "4");
  assert.strictEqual(context.LanguageExamples.length, examples.length);
  new vm.Script(scripts[3]);
});

test("guide contains runnable examples", () => {
  const guide = fs.readFileSync(path.join(__dirname, "GUIDE.md"), "utf8");
  const blocks = [...guide.matchAll(/~~~[^\n]*\n([\s\S]*?)~~~/g)].map(m => m[1]);
  let checked = 0;
  for (const block of blocks) {
    if (!/^\s*(print|let|if|match|repeat|for|while|function|#)/m.test(block)) continue;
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


// Lune v0.4.0
function v04(parts) { return parts.join("\n"); }

output("print sqrt(9), sqrt(0), sqrt(2.25), abs(-3.5), abs(4)", ["3 0 1.5 3.5 4"]);
output("print floor(2.7), floor(-2.2), ceil(2.1), ceil(-2.7), floor(3)", ["2 -3 3 -2 3"]);
for (const mathName of ["sqrt", "abs", "floor", "ceil"]) {
  for (const badValue of ['"4"', "true", "nothing", "[4]", "{}"]) {
    error("print " + mathName + "(" + badValue + ")", new RegExp("'" + mathName + "' needs a number"), 1);
  }
  error("print " + mathName + "()", /needs 1 value/, 1);
}
error("print sqrt(-1)", /'sqrt' can't calculate the square root of a negative number/, 1);

output(v04([
  'let fruits = ["apple", "pear", "apple"]',
  'print index_of(fruits, "apple"), index_of(fruits, "pear"), index_of(fruits, "plum"), index_of([], 1)',
  'print index_of([[1, 2], { name: "Sam" }], { name: "Sam" }), index_of([[1, 2]], [1, 2])'
]), ["0 1 -1 -1", "1 0"]);
output('print index_of("banana", "an"), index_of("banana", "z"), index_of("😀a😀b", "b"), index_of("abc", "")', ["1 -1 3 0"]);
error('print index_of(5, 1)', /'index_of' needs a list or text/, 1);
error('print index_of({ name: 1 }, "name")', /'index_of' needs a list or text/, 1);
error('print index_of("abc", 1)', /'index_of' can only look for text inside text/, 1);

output(v04([
  'let cards = ["first", "last"]',
  'let other = cards',
  'print insert(cards, 1, "middle")',
  'insert(cards, 0, "start")',
  'insert(cards, -1, "before last")',
  'insert(cards, -5, "very first")',
  'insert(cards, length(cards), "end")',
  'print other',
  'let empty = []',
  'insert(empty, 0, 7)',
  'print empty'
]), ["nothing", '["very first", "start", "first", "middle", "before last", "last", "end"]', "[7]"]);
for (const position of ["3", "-3", "100"]) {
  error('print "start"\ninsert([1, 2], ' + position + ', 9)', /'insert' can't use position/, 2);
}
error("insert([], -1, 1)", /this list is empty/, 1);
error("insert([], 1, 1)", /this list is empty/, 1);
error('insert([1], 0.5, 2)', /'insert' needs a whole number/, 1);
error('insert([1], "0", 2)', /'insert' needs a whole number/, 1);
error('insert("abc", 0, "z")', /'insert' needs a list/, 1);
error("let items = 1..2\ninsert(items, 0)", /'insert' needs 3 values/, 2);

output(v04([
  'let cards = [1, 2, 3]',
  'let mixed = shuffle(cards)',
  'push(mixed, 4)',
  'print cards, mixed, shuffle([]), shuffle([8])'
]), ["[1, 2, 3] [2, 3, 1, 4] [] [8]"], { random: () => 0 });
test("shuffle returns a new copy containing the same items", () => {
  const result = run('let cards = [1, 2, 3, 4, 5]\nlet mixed = shuffle(cards)\nprint cards\nprint sort(mixed)');
  assert.strictEqual(result.error, null);
  assert.deepStrictEqual(result.output, ["[1, 2, 3, 4, 5]", "[1, 2, 3, 4, 5]"]);
});
output('print pick(["red", "green", "blue"]), pick([42])', ["red 42"], { random: () => 0 });
output('print pick(["red", "green", "blue"])', ["blue"], { random: () => 0.99999 });
output('print pick([4, 5, 6]) == 5', ["true"], { random: () => 0.5 });
error("print pick([])", /'pick' can't choose an item because this list is empty/, 1);
error('print pick("abc")', /'pick' needs a list/, 1);
error('print shuffle("abc")', /'shuffle' needs a list/, 1);
error("print shuffle(nothing)", /'shuffle' needs a list/, 1);

output(v04([
  "function greet()",
  "  return 1",
  "end",
  'print type(3), type("hi"), type(true), type(false)',
  "print type(nothing), type([]), type(1..3), type({}), type(greet), type(length)"
]), ["number text boolean boolean", "nothing list list record function function"]);
error("print type()", /'type' needs 1 value/, 1);
error("print type(1, 2)", /'type' needs 1 value/, 1);

output(v04([
  'function greet(name = "friend")',
  '  return "Hi " + name',
  "end",
  'print greet()',
  'print greet("Sam")',
  'print greet(nothing)'
]), ["Hi friend", "Hi Sam", "Hi nothing"]);
output(v04([
  "let greeting = \"before\"",
  "function greet(name, message = greeting, extra = message + \"!\", items = [])",
  "  push(items, name)",
  "  print name, message, extra, items",
  "end",
  'greeting = "after"',
  'greet("Sam")',
  'greet("Alex", "Hello")'
]), ["Sam after after! [\"Sam\"]", "Alex Hello Hello! [\"Alex\"]"]);
output(v04([
  "function fail_default()",
  "  return 1 / 0",
  "end",
  "function choose(",
  "  value = fail_default()",
  ")",
  "  return value",
  "end",
  "print choose(5)"
]), ["5"]);
error(v04(["function greet(name)", "  print name", "end", "greet()"]), /'greet' needs 1 value, but got 0/, 4);
error(v04(['function greet(name, greeting = "Hi")', "  print name", "end", "greet()"]), /'greet' needs 1 to 2 values, but got 0/, 4);
error(v04(['function greet(greeting = "Hi")', "  print greeting", "end", "greet(1, 2)"]), /'greet' needs 0 to 1 values, but got 2/, 4);
error(v04(['print "never"', 'function greet(greeting = "Hi", name)', "  print name", "end"]), /parameter 'name' needs a default value too/, 2);
error(v04(["function greet(name =)", "  print name", "end"]), /I didn't expect|I expected/, 1);
error(v04(["function greet(name = 'Hi', name = 'No')", "  print name", "end"]), /used twice/, 1);
error(v04(["function greet(value = 1 / 0)", "  print value", "end", "greet()"]), /divide by zero/, 1);
output(v04([
  "function countdown(value = 2, saved = 0)",
  "  if value == 0 then",
  "    return saved",
  "  end",
  "  return countdown(value - 1)",
  "end",
  "print countdown()"
]), ["0"]);

output(v04([
  'let person = { zebra: 1, "2": "two", alpha: 3, "1": "one" }',
  'print person',
  'print keys(person)',
  'for field in person',
  '  print field',
  'end',
  'person.alpha = 9',
  'remove(person, "zebra")',
  'person.zebra = 4',
  'print keys(person), values(person)'
]), ['{ zebra: 1, "2": "two", alpha: 3, "1": "one" }', '["zebra", "2", "alpha", "1"]', "zebra", "2", "alpha", "1", '["2", "alpha", "1", "zebra"] ["two", 9, "one", 4]']);
test("duplicate record keys are found before the program runs", () => {
  for (const source of [
    'print "never"\nprint { name: "Sam", name: "Alex" }',
    'print "never"\nprint {\n  name: "Sam",\n  "name": "Alex"\n}'
  ]) {
    const result = run(source);
    assert.strictEqual(result.ok, false);
    assert.deepStrictEqual(result.output, []);
    const line = source.includes("{\n") ? 4 : 2;
    assert.strictEqual(result.error.message, "Line " + line + ": the record has the key 'name' twice.");
  }
});
output('print keys({ outer: { name: 1 }, name: 2, inner: { name: 3 } })', ['["outer", "name", "inner"]']);

output("print slice([1, 2, 3, 4], -3, -1), slice([1, 2, 3, 4], -100, 100), slice([1, 2, 3], -1, -2), slice([], -2, -1)", ["[2, 3] [1, 2, 3, 4] [] []"]);
output('print slice("a😀bc", -3, -1), slice("hello", 1, -1), slice("hello", -100, -100)', ["😀b ell "]);
error("print slice([1, 2], 0, -1.5)", /whole numbers/, 1);


// Lune v0.5.0
function v05(parts) { return parts.join("\n"); }

output(v05([
  'for color in ["red", "green", "blue", "purple"]',
  '  match color',
  '    when "red" then',
  '      print "Stop"',
  '    when "green", "blue" then',
  '      print "Go"',
  '    else',
  '      print "Unknown color"',
  '  end',
  'end'
]), ["Stop", "Go", "Go", "Unknown color"]);

output(v05([
  "let calls = 0",
  "function get_value()",
  '  calls += 1',
  "  return 2",
  "end",
  "match get_value()",
  "  when 1 then",
  '    print "one"',
  "  when 2 then",
  '    print "two"',
  "  when 3 then",
  '    print "three"',
  "end",
  "print calls"
]), ["two", 1]);

output(v05([
  "match 3",
  "  when 3 then",
  '    print "first"',
  "  when 3 then",
  '    print "second"',
  "  else",
  '    print "else"',
  "end",
  'print "after"'
]), ["first", "after"]);

output(v05([
  "match 9",
  "  when 1 then",
  '    print "one"',
  "end",
  "match 9",
  "end",
  "match 9",
  "  else",
  '    print "only else"',
  "end",
  'print "done"'
]), ["only else", "done"]);

output(v05([
  "function mark(value)",
  "  print value",
  "  return value",
  "end",
  "match 2",
  "  when mark(1), mark(2), mark(3) then",
  '    print "matched"',
  "  when mark(4) then",
  '    print "later"',
  "end"
]), [1, 2, "matched"]);

output(v05([
  "let base = 4",
  "function describe(value)",
  "  match value",
  "    when base + 1, base * 2 then",
  '      return "calculated"',
  "    when [1, 2], { name: 'Sam' } then",
  '      return "collection"',
  "    when nothing then",
  '      return "nothing"',
  "    when true, false then",
  '      return "boolean"',
  '    when "hi {base}" then',
  '      return "text"',
  "    when -1 then",
  '      return "negative"',
  "    else",
  '      return "other"',
  "  end",
  "end",
  'for item in [5, 8, [1, 2], { name: "Sam" }, nothing, false, "hi 4", -1, "5"]',
  "  print describe(item)",
  "end"
]), ["calculated", "calculated", "collection", "collection", "nothing", "boolean", "text", "negative", "other"]);

output(v05([
  "for count in 1..5",
  "  match count",
  "    when 1 then",
  "      skip",
  "    when 2, 3 then",
  "      print count",
  "    when 4 then",
  "      stop",
  "  end",
  '  print "end of round"',
  "end"
]), [2, "end of round", 3, "end of round"]);

output(v05([
  "let count = 0",
  "while true do",
  "  count += 1",
  "  match count",
  "    when 1 then",
  "      skip",
  "    else",
  "      stop",
  "  end",
  "end",
  "repeat 3 times",
  "  match 1",
  "    when 1 then",
  "      stop",
  "  end",
  "  count += 10",
  "end",
  "print count"
]), [2]);

output(v05([
  "match 2",
  "  when 1, 3 then",
  "  else",
  "    for inner in 1..3",
  "      match inner",
  "        when 2 then",
  "          skip",
  "      end",
  "      print inner",
  "    end",
  "end"
]), [1, 3]);

output(v05([
  'let message = "outside"',
  "match 1",
  "  when 1 then",
  '    let message = "inside"',
  "    print message",
  "  when 2 then",
  '    let message = "second"',
  "  else",
  '    let message = "else"',
  "end",
  "print message"
]), ["inside", "outside"]);
error(v05(["match 1", "  when 1 then", "    let local_value = 1", "end", "print local_value"]), /don't know the variable 'local_value'/, 5);
error(v05(["match 2", "  when 1 then", "  else", "    let local_value = 1", "end", "print local_value"]), /don't know the variable 'local_value'/, 6);

output(v05([
  "for day in 1..3",
  "  if day == 1 then",
  "    match day",
  "      when 1 then",
  "        if true then",
  '          print "yes"',
  "        else",
  '          print "no"',
  "        end",
  "    end",
  "  else",
  "    match day",
  "      when 2 then",
  "        match day + 1",
  "          when 3 then",
  '            print "nested"',
  "          else",
  '            print "inner else"',
  "        end",
  "      else",
  '        print "outer else"',
  "    end",
  "  end",
  "end"
]), ["yes", "nested", "outer else"]);

output(v05([
  "let match = [10, 20]",
  "let when = 1",
  "match[0] = 11",
  "when += 2",
  "let record_value = { match: match[0], when: when }",
  "match { match: 11, when: 3 }",
  "  when record_value then",
  "    print when",
  "    when = 4",
  "    match = [5]",
  "    print match",
  "  when [5] then",
  "end",
  "function show(when)",
  "  match 1",
  "    when 1 then",
  "      return when",
  "  end",
  "end",
  "print record_value.match, record_value.when, show(when)"
]), [3, "[5]", "11 3 4"]);

output(v05([
  "function match(value)",
  "  print value",
  "end",
  "function when(value)",
  "  print value",
  "end",
  "match(7)",
  "when(8)",
  "match 1",
  "  when 1 then",
  "    match(9)",
  "    when(10)",
  "  when 2 then",
  '    print "no"',
  "end"
]), [7, 8, 9, 10]);

output(v05([
  "match [1, 2]",
  "  when [1, 2] then",
  '    print "list"',
  "end",
  "match (1 + 1)",
  "  when (2) then",
  '    print "group"',
  "end",
  'match 1 when 1 then print "inline" when 2 then print "no" else print "else" end',
  'match 2; when 1 then; print "no"; else print "semicolon"; end',
  "match 3 # comment",
  "  when 1,",
  "    3 then # comment",
  '    print "continued"',
  "end"
]), ["list", "group", "inline", "semicolon", "continued"]);

output("match 2\n when 1..2 then\n print \"range\"\n else\n print \"not equal\"\nend", ["not equal"]);

error('match 1\n  when 1\n    print "missing"\nend', /Every 'when' needs 'then'/, 2);
error('match 1\n  when 1\n  then\nend', /Every 'when' needs 'then'/, 2);
error("match 1\n  when 1 print 2\nend", /Every 'when' needs 'then'/, 2);
error('when 1 then\n  print "outside"\nend', /'when' can only be used inside 'match'/, 1);
error("if true then\n  when 1 then\n  end\nend", /'when' can only be used inside 'match'/, 2);
error("match 1\n  else\n  when 1 then\nend", /'else' must be the last branch/, 3);
error("match 1\n  when 1 then\n  else\n  else\nend", /'else' must be the last branch/, 4);
error("match 1\n  else if true then\nend", /'else' must be last/, 2);
error('match 1\n  print "too early"\n  when 1 then\nend', /after the first 'when/, 2);
error('match 1 print "too early"\n  when 1 then\nend', /after the first 'when/, 1);
error("match 1\n  when 1 then\n    print 1", /'match' block is missing its closing 'end'/, 1);
error("match 1\n  else\n    print 1", /'match' block is missing its closing 'end'/, 1);
error("match 1", /'match' block is missing its closing 'end'/, 1);
error("match\n  when 1 then\nend", /'match' needs a value/, 1);
error("match 1\n  when then\nend", /'when' needs at least one value/, 2);
error("match 1\n  when 1, then\nend", /another value after the comma/, 2);
error("match 1\n  when 1 then\n    stop\nend", /'stop' can only be used inside a loop/, 3);
error("match 1\n  else\n    skip\nend", /'skip' can only be used inside a loop/, 3);
error("repeat 1 times\n  match 1\n    when 1 then\n      function leave()\n        stop\n      end\n    end\n  end\nend", /'stop' can only be used inside a loop/, 5);
error("match 1\n  when 1 then\n    if true then\n      print 1\n  when 2 then\nend", /Close the inner block/, 5);
error("print 1\nmatch 1\n  when 1 / 0 then\nend", /divide by zero/, 3);
test("match syntax errors happen before running", () => {
  const result = run('print "never"\nmatch 1\n  when 1\nend');
  assert.strictEqual(result.ok, false);
  assert.deepStrictEqual(result.output, []);
});
test("the intentional error example comes after the match example", () => {
  const names = examples.map(example => example.name);
  assert.ok(names.indexOf("18. Einen Fehler entdecken") > names.indexOf("15. Ampel mit match"));
});

test("power: ^ binds tighter than a minus sign and groups to the right", () => {
  output("print 2 ^ 10", [1024]);
  output("print -2 ^ 2", [-4]);
  output("print (-2) ^ 2", [4]);
  output("print 2 ^ 3 ^ 2", [512]);
  output("print 2 * 3 ^ 2", [18]);
  output("print 2 ^ -1", [0.5]);
  output("let base = 4\nprint base ^ 0.5", [2]);
  output("print 2 ^ 3 + 1", [9]);
});
error("print \"a\" ^ 2", /'\^' needs two numbers/, 1);
error("print 0 ^ -1", /can't raise 0 to a negative power/, 1);
error("print 2 ** 3", /Multiplication uses '\*'/, 1);

test("remember, recall and forget keep values between runs", () => {
  const stored = new Map();
  const storage = {
    getItem: key => (stored.has(key) ? stored.get(key) : null),
    setItem: (key, text) => stored.set(key, text),
    removeItem: key => stored.delete(key)
  };
  const first = run('remember("score", 42)\nremember("name", "Sam")\nremember("empty", nothing)', { storage });
  assert.strictEqual(first.error, null);
  const second = run('print recall("score") + 1\nprint recall("name")\nprint recall("empty")\nprint recall("missing")\nforget("score")\nprint recall("score")', { storage });
  assert.strictEqual(second.error, null, second.error && second.error.message);
  assert.deepStrictEqual(second.output, ["43", "Sam", "nothing", "nothing", "nothing"]);
});

test("remember keeps lists and records with their structure", () => {
  const stored = new Map();
  const storage = {
    getItem: key => (stored.has(key) ? stored.get(key) : null),
    setItem: (key, text) => stored.set(key, text),
    removeItem: key => stored.delete(key)
  };
  const saved = run('let player = { name: "Sam", tags: [1, "a", true], level: { no: 2 } }\nremember("player", player)', { storage });
  assert.strictEqual(saved.error, null);
  const loaded = run('let player = recall("player")\nprint player.name, player.tags, player.level.no\nprint type(player), type(player.tags)\nprint keys(player)', { storage });
  assert.strictEqual(loaded.error, null, loaded.error && loaded.error.message);
  assert.deepStrictEqual(loaded.output, ["Sam [1, \"a\", true] 2", "record list", "[\"name\", \"tags\", \"level\"]"]);
});

test("remember reports values it cannot save and broken stored data", () => {
  const stored = new Map();
  const storage = {
    getItem: key => (stored.has(key) ? stored.get(key) : null),
    setItem: (key, text) => stored.set(key, text),
    removeItem: key => stored.delete(key)
  };
  const function_result = run("remember(\"f\", print)", { storage });
  assert.strictEqual(function_result.ok, false);
  assert.strictEqual(run('remember(5, "x")', { storage }).ok, false);
  assert.strictEqual(run('remember("", "x")', { storage }).ok, false);
  stored.set("bad", "{not json");
  const broken = run('print recall("bad")', { storage });
  assert.strictEqual(broken.ok, false);
  assert.match(broken.error.message, /can't be read any more/);
  const failing = run('remember("x", 1)', { storage: { getItem: () => null, setItem: () => { throw new Error("full"); }, removeItem: () => {} } });
  assert.match(failing.error.message, /couldn't save this value/);
});

test("without a storage, remember lasts for one run only", () => {
  output('remember("a", 1)\nprint recall("a")', [1]);
  output('print recall("a")', ["nothing"]);
});

test("checkbox gives true or false through value_of", () => {
  const result = run('let agree = checkbox("I agree")\nprint type(agree)\nprint value_of(agree)');
  assert.strictEqual(result.error, null);
  assert.deepStrictEqual(result.output, ["checkbox", "false"]);
  assert.deepStrictEqual(result.page.elements, [{ id: 1, kind: "checkbox", label: "I agree", value: false }]);
});

test("a button reads the checkbox after the user ticks it", () => {
  const source = 'let agree = checkbox("I agree")\nfunction check()\n  print value_of(agree)\nend\nbutton("Check", check)';
  const result = run(source);
  assert.strictEqual(result.error, null);
  assert.strictEqual(result.setInput(1, true), true);
  const clicked = result.click(buttonId(result, "Check"));
  assert.strictEqual(clicked.error, null, clicked.error && clicked.error.message);
  assert.deepStrictEqual(clicked.output, ["true"]);
  assert.deepStrictEqual(clicked.page.elements.find(element => element.kind === "checkbox").value, true);
});


// Lune v0.6.0: web pages
function v06(parts) { return parts.join("\n"); }
function pageTexts(result) {
  return result.page.elements.map(element => element.kind + ":" + (element.kind === "input" ? element.label : element.text));
}
function buttonId(result, label) {
  const found = result.page.elements.find(element => element.kind === "button" && element.text === label);
  assert.ok(found, "no button " + label);
  return found.id;
}

test("a program without page commands has an unused empty page", () => {
  const result = run('print "Hi"');
  assert.deepStrictEqual(result.page, { used: false, elements: [] });
  assert.strictEqual(typeof result.click, "function");
  assert.strictEqual(typeof result.setInput, "function");
});
test("heading and paragraph add page elements and turn values into text like print", () => {
  const result = run(v06(['heading("Welcome")', 'paragraph(42)', 'paragraph(true)', 'paragraph(nothing)', 'paragraph([1, "a"])', 'heading({ name: "Sam" })']));
  assert.strictEqual(result.error, null);
  assert.strictEqual(result.page.used, true);
  assert.deepStrictEqual(pageTexts(result), ['heading:Welcome', 'paragraph:42', 'paragraph:true', 'paragraph:nothing', 'paragraph:[1, "a"]', 'heading:{ name: "Sam" }']);
  assert.deepStrictEqual(result.output, []);
});
test("page commands return nothing", () => {
  output('print heading("A"), paragraph("B"), clear_page()', ["nothing nothing nothing"]);
});
error("heading()", /'heading' needs 1 value, but got 0/, 1);
error('paragraph("a", "b")', /'paragraph' needs 1 value/, 1);
error("clear_page(1)", /'clear_page' needs 0 values/, 1);

test("a button calls its function by bare name when clicked", () => {
  const result = run(v06(['function say_hello()', '  print "Hello from the button"', 'end', 'button("Say hello", say_hello)']));
  assert.strictEqual(result.error, null);
  assert.deepStrictEqual(result.output, []);
  const clicked = result.click(buttonId(result, "Say hello"));
  assert.strictEqual(clicked.ok, true, clicked.error && clicked.error.message);
  assert.deepStrictEqual(clicked.output, ["Hello from the button"]);
  assert.deepStrictEqual(result.output, ["Hello from the button"]);
});
test("a button can use a function stored in a variable and a function with defaults", () => {
  const result = run(v06(['function greet(name = "friend")', '  print "Hi {name}"', 'end', 'let action = greet', 'button("Go", action)']));
  assert.strictEqual(result.error, null);
  assert.deepStrictEqual(result.click(buttonId(result, "Go")).output, ["Hi friend"]);
});
test("a button can use a built-in without required values", () => {
  const result = run('button("Clear", clear_page)\nheading("A")');
  assert.strictEqual(result.error, null);
});
test("clicks change the page", () => {
  const result = run(require("./examples.js").find(example => example.name === "17. Zähler mit Knöpfen").code);
  assert.strictEqual(result.error, null);
  assert.deepStrictEqual(pageTexts(result), ["heading:Counter", "paragraph:You clicked 0 times.", "button:Add one", "button:Start again"]);
  let clicked = result.click(buttonId(result, "Add one"));
  clicked = result.click(buttonId(clicked, "Add one"));
  assert.deepStrictEqual(pageTexts(clicked), ["heading:Counter", "paragraph:You clicked 2 times.", "button:Add one", "button:Start again"]);
  clicked = result.click(buttonId(clicked, "Start again"));
  assert.deepStrictEqual(pageTexts(clicked), ["heading:Counter", "paragraph:You clicked 0 times.", "button:Add one", "button:Start again"]);
});
test("clicking a button that was removed reports it", () => {
  const result = run('function reset()\n  clear_page()\nend\nbutton("Reset", reset)');
  const id = buttonId(result, "Reset");
  assert.strictEqual(result.click(id).ok, true);
  const again = result.click(id);
  assert.strictEqual(again.ok, false);
  assert.match(again.error.message, /not on the page any more/);
});
error('button("Go", 5)', /'button' needs a function as its second value, but got a number/, 1);
error('function greet(name)\nend\nbutton("Go", greet)', /needs a value, but a click can't give it one/, 3);
error('button("Go", length)', /'length' for this button needs a value/, 1);
error('button("Go")', /'button' needs 2 values/, 1);

test("input returns a field and value_of reads what was typed", () => {
  const result = run(v06(['let name_field = input("Your name")', 'function greet()', '  paragraph("Hello, {value_of(name_field)}!")', 'end', 'button("Greet", greet)']));
  assert.strictEqual(result.error, null);
  assert.deepStrictEqual(pageTexts(result), ["input:Your name", "button:Greet"]);
  const field = result.page.elements[0];
  assert.strictEqual(field.value, "");
  assert.strictEqual(result.setInput(field.id, "Sam"), true);
  assert.strictEqual(result.setInput(999, "x"), false);
  const clicked = result.click(buttonId(result, "Greet"));
  assert.deepStrictEqual(pageTexts(clicked), ["input:Your name", "button:Greet", "paragraph:Hello, Sam!"]);
  assert.strictEqual(clicked.page.elements[0].value, "Sam");
});
test("value_of still reads a field after clear_page", () => {
  const result = run(v06(['let name_field = input("Your name")', 'function greet()', '  let name = value_of(name_field)', '  clear_page()', '  heading("Hello, {name}!")', 'end', 'button("Greet", greet)']));
  result.setInput(result.page.elements[0].id, "Kim");
  const clicked = result.click(buttonId(result, "Greet"));
  assert.deepStrictEqual(pageTexts(clicked), ["heading:Hello, Kim!"]);
});
test("input handles print and have the type input", () => {
  output('let name_field = input("Your name")\nprint name_field\nprint type(name_field)\nprint [name_field]', ['<input Your name>', "input", '[<input "Your name">]']);
});
error('print value_of("Sam")', /'value_of' needs an input field/, 1);
error('input()', /'input' needs 1 value/, 1);
error('let input = 1', /built-in function/, 1);
error('let button = 1', /built-in function/, 1);

test("clear_page removes everything and marks the page as used", () => {
  const result = run('heading("A")\nparagraph("B")\nclear_page()');
  assert.deepStrictEqual(result.page, { used: true, elements: [] });
  const only = run("clear_page()");
  assert.strictEqual(only.page.used, true);
});

test("errors in click handlers are reported like normal errors", () => {
  const result = run('function broken()\n  print "before"\n  print missing_value\nend\nbutton("Break", broken)');
  assert.strictEqual(result.ok, true);
  const clicked = result.click(buttonId(result, "Break"));
  assert.strictEqual(clicked.ok, false);
  assert.strictEqual(clicked.error.line, 3);
  assert.match(clicked.error.message, /^Line 3: I don't know the variable 'missing_value'/);
  assert.deepStrictEqual(clicked.output, ["before"]);
});
test("a click handler gets a fresh step budget", () => {
  const result = run(v06(['let total = 0', 'function work()', '  for count in 1..3000', '    total += 1', '  end', 'end', 'button("Work", work)']), { maxSteps: 20000 });
  assert.strictEqual(result.ok, true);
  const id = buttonId(result, "Work");
  for (let round = 0; round < 10; round++) {
    const clicked = result.click(id);
    assert.strictEqual(clicked.ok, true, clicked.error && clicked.error.message);
  }
});
test("a click handler that never stops is stopped", () => {
  const result = run('function forever()\n  while true do\n  end\nend\nbutton("Loop", forever)', { maxSteps: 5000 });
  const clicked = result.click(buttonId(result, "Loop"));
  assert.strictEqual(clicked.ok, false);
  assert.match(clicked.error.message, /too many steps/);
});
test("a page can have at most 500 elements", () => {
  const ok = run('for count in 1..500\n  paragraph(count)\nend');
  assert.strictEqual(ok.error, null);
  assert.strictEqual(ok.page.elements.length, 500);
  const tooMany = run('for count in 1..501\n  paragraph(count)\nend');
  assert.strictEqual(tooMany.ok, false);
  assert.match(tooMany.error.message, /too many elements/);
  assert.strictEqual(tooMany.error.line, 2);
  const again = run('for count in 1..500\n  paragraph(count)\nend\nclear_page()\nparagraph("fresh")');
  assert.strictEqual(again.error, null);
});
test("a failed program still returns the page built before the error", () => {
  const result = run('heading("Before")\nprint missing');
  assert.strictEqual(result.ok, false);
  assert.deepStrictEqual(pageTexts(result), ["heading:Before"]);
});
test("the playground has a page preview and version 0.7", () => {
  const html = fs.readFileSync(path.join(__dirname, "src/playground.html"), "utf8");
  assert.ok(html.includes('id="page-panel"'));
  assert.ok(html.includes("Version 0.7"));
  assert.ok(!/page-preview[\s\S]{0,200}innerHTML/.test(html));
});

// Interactive course: every solution passes its own check, no starting code does.
for (const lesson of require("./lessons.js")) {
  for (const language of ["de", "en"]) {
    test(`lesson ${lesson.id} (${language}): solution passes, start does not`, () => {
      const text = lesson[language];
      assert.ok(text.title && text.text && text.task && text.hint);
      assert.strictEqual(lesson.check(text.solution, run), true, "solution");
      assert.strictEqual(lesson.check(text.starter, run), false, "starter");
      assert.strictEqual(lesson.check("print (", run), false, "broken code");
      if (text.example) assert.strictEqual(run(text.example).error, null, "example");
    });
  }
}

test("a text or comment does not fake a required command", () => {
  const lessons = require("./lessons.js");
  const byId = id => lessons.find(lesson => lesson.id === id);
  assert.strictEqual(byId("math").check('print 1024 # ^', run), false);
  assert.strictEqual(byId("loop").check('print "for"\nprint 1\nprint 2\nprint 3\nprint 4\nprint 5', run), false);
});

for (const failure of failures) console.error("FAIL: " + failure);
console.log(passed + " passed, " + failures.length + " failed.");
if (failures.length) process.exitCode = 1;
