/* Independent specification tests for Lune v0.3.
 *
 * These tests are written from the v0.3 specification ("Das Lune-Sprachsystem"),
 * not from the current behaviour of interpreter.js. They load ./interpreter.js
 * without changing it.
 *
 * Usage: node spec-tests.js
 * Exit code is 1 if any test fails.
 */
const assert = require("assert");
const path = require("path");
const { run } = require(path.join(__dirname, "interpreter.js"));

const features = [];
let current = null;

function feature(name) {
  current = { name, tests: [] };
  features.push(current);
}

function describeError(error) {
  if (error && error.message) return error.message;
  return String(error);
}

// Output lines are compared as strings.
function expectOutput(source, expected, options) {
  current.tests.push({
    label: source.replace(/\n/g, " | "),
    check() {
      let result;
      try {
        result = run(source, options);
      } catch (error) {
        assert.fail("Interpreter crashed: " + describeError(error));
      }
      assert.strictEqual(result.ok, true, "Program failed: " + (result.error && result.error.message));
      assert.deepStrictEqual(result.output, expected.map(String));
    }
  });
}

// The program must fail with a Lune error (not crash).
// pattern: optional regular expression or list of regular expressions the message must match.
// line: optional line number the error must point to.
function expectError(source, pattern, line, options) {
  current.tests.push({
    label: "error: " + source.replace(/\n/g, " | "),
    check() {
      let result;
      try {
        result = run(source, options);
      } catch (error) {
        assert.fail("Interpreter crashed instead of reporting a Lune error: " + describeError(error));
      }
      assert.strictEqual(result.ok, false, "Expected an error, but the program succeeded. Output: " + JSON.stringify(result.output));
      assert.ok(result.error && typeof result.error.message === "string", "Error has no message.");
      assert.strictEqual(typeof result.error.line, "number", "Error has no line number.");
      assert.ok(result.error.message.startsWith("Line " + result.error.line + ": "), "Message does not start with 'Line N: ': " + result.error.message);
      const patterns = pattern == null ? [] : [].concat(pattern);
      for (const p of patterns) assert.match(result.error.message, p, "Unexpected message: " + result.error.message);
      if (line !== undefined) assert.strictEqual(result.error.line, line, "Wrong line in: " + result.error.message);
    }
  });
}

// A migration error for a removed v0.2 form: friendly, with line number,
// mentions that something was removed, and names the replacement.
function expectMigration(source, removed, replacement, line) {
  expectError(source, [/removed/i, removed, replacement], line);
}

// ------------------------------------------------------------------ kept
feature("0. Kept from earlier versions");
expectOutput('print "Hello"', ["Hello"]);
expectOutput("let x = 2\nprint x + 3 * 4", [14]);
expectOutput("if 3 > 2 then\n  print \"yes\"\nelse\n  print \"no\"\nend", ["yes"]);
expectOutput("repeat 2 times\n  print \"hi\"\nend", ["hi", "hi"]);
expectOutput("let n = 2\nwhile n > 0 do\n  print n\n  n = n - 1\nend", [2, 1]);
expectOutput("function double(x)\n  return x * 2\nend\nprint double(4)", [8]);
expectOutput('let l = [1, 2]\npush(l, 3)\nprint l, length(l), l[0]', ["[1, 2, 3] 3 1"]);
expectOutput('print "a" == "a", 1 != 2, 2 <= 2, "a" < "b"', ["true true true true"]);
expectOutput("print true and false, true or false, not true", ["false true false"]);
expectOutput('print ask("Name?")', ["Sam"], { ask: () => "Sam" });
expectOutput('print uppercase("ab"), lowercase("AB"), trim("  x  ")', ["AB ab x"]);
expectOutput('print split("a b"), join(["a", "b"], "-"), replace("aaa", "a", "b")', ['["a", "b"] a-b bbb']);
expectOutput("print reverse([1, 2]), sort([3, 1, 2]), sum([1, 2, 3]), min([3, 1]), max([3, 1])", ["[2, 1] [1, 2, 3] 6 1 3"]);
expectOutput("print slice([1, 2, 3], 1, 3)", ["[2, 3]"]);
expectOutput('print "n=" + 3, [1] + [2]', ["n=3 [1, 2]"]);
expectOutput("print 7 / 2, -7 % 3", ["3.5 -1"]);
// stop / skip still work
expectOutput("for i in 1..10\n  if i == 4 then\n    stop\n  end\n  print i\nend", [1, 2, 3]);
expectOutput("for i in 1..5\n  if i % 2 == 0 then\n    skip\n  end\n  print i\nend", [1, 3, 5]);
expectError("stop", [/'stop' can only be used inside a loop/], 1);
expectError("skip", [/'skip' can only be used inside a loop/], 1);
// conditions must be booleans
expectError("if 1 then\n  print 1\nend", [/true or false/], 1);
expectError("while \"x\" do\nend", [/true or false/]);

// ------------------------------------------- A1 removed word comparisons
feature("A1. Removed word comparisons and contains (migration errors)");
expectMigration("print 5 is 5", /'is'/, /==/);
expectMigration("print 5 is not 6", /'is not'/, /!=/);
expectMigration("print 5 is greater than 3", /'is greater than'/, />/);
expectMigration("print 3 is less than 5", /'is less than'/, /</);
expectMigration("print 5 is at least 5", /'is at least'/, />=/);
expectMigration("print 5 is at most 5", /'is at most'/, /<=/);
expectMigration('print [1, 2] contains 1', /'contains'/, /\bin\b/);
expectMigration('print "abc" contains "b"', /'contains'/, /\bin\b/);
expectMigration('if x is 3 then\nend', /'is'/, /==/, 1);
expectMigration('let a = 1\nlet b = 2\nprint a is at least b', /'is at least'/, />=/, 3);
// The spec example wording.
expectError("let x = 5\nlet y = 3\nprint x is at least y", [/was removed in Lune 0\.3\. Use '>=' instead\./]);
expectError('print 1 contains 1', [/was removed/, /Use: value in list/]);
// Removed words are no longer reserved: they can be variable names.
expectOutput("let is = 1\nprint is", [1]);
expectOutput("let contains = 2\nprint contains", [2]);
expectOutput("let greater = 1\nlet less = 2\nlet than = 3\nlet least = 4\nlet most = 5\nprint greater + less + than + least + most", [15]);
expectOutput("let each = 1\nlet from = 2\nlet to = 3\nprint each, from, to", ["1 2 3"]);
expectOutput("let is = 4\nlet contains = 5\nprint is * contains", [20]);

// ------------------------------------------------------- A2 in / not in
feature("A2. in and not in operator");
expectOutput("print 2 in [1, 2, 3], 5 in [1, 2, 3]", ["true false"]);
expectOutput('print "Banana" in ["Apple", "Banana"]', ["true"]);
expectOutput("print 1 in []", ["false"]);
expectOutput("print [2] in [[1], [2]]", ["true"]);
expectOutput('print "1" in [1]', ["false"]);
expectOutput('print "ab" in "xabcy", "z" in "abc"', ["true false"]);
expectOutput('print "" in "abc"', ["true"]);
expectOutput('let p = { name: "Sam", score: 0 }\nprint "name" in p, "age" in p', ["true false"]);
expectOutput('let p = { "full name": "Sam Lee" }\nprint "full name" in p', ["true"]);
expectOutput("print 2 not in [1, 3], 2 not in [1, 2]", ["true false"]);
expectOutput('print "x" not in "abc"', ["true"]);
expectOutput('print "age" not in { name: "Sam" }', ["true"]);
expectOutput("if 3 in [1, 2, 3] then\n  print \"yes\"\nend", ["yes"]);
expectOutput("print 3 in [3] and 4 not in [3]", ["true"]);
expectOutput("print not (3 in [1])", ["true"]);
// comparison precedence: arithmetic binds tighter
expectOutput("print 1 + 1 in [2]", ["true"]);
expectOutput("print 1 + 2 in [1, 2]", ["false"]);
expectOutput('print "a" + "b" in "xaby"', ["true"]);
// result can be stored
expectOutput("let found = 2 in [1, 2]\nprint found", ["true"]);
// 'in' is reserved
expectError("let in = 1", null);

// ------------------------------------------------- A3 then / do required
feature("A3. then and do stay required");
expectOutput('let x = 6\nif x > 5 then\n  print "big"\nend', ["big"]);
expectOutput('let x = 1\nif x > 5 then\n  print "big"\nelse\n  print "small"\nend', ["small"]);
expectOutput('let t = 20\nif t > 25 then\n  print "hot"\nelse if t > 15 then\n  print "nice"\nelse\n  print "cold"\nend', ["nice"]);
expectOutput("let n = 3\nwhile n > 0 do\n  print n\n  n = n - 1\nend", [3, 2, 1]);
expectOutput('for x in [1, 2]\n  print x\nend', [1, 2]);
// optional do after a for header stays allowed, as before
expectOutput('for x in [1, 2] do\n  print x\nend', [1, 2]);
expectOutput('for i in 1..3 do\n  print i\nend', [1, 2, 3]);
// missing then / do is an error, as in v0.2
expectError('let x = 6\nif x > 5\n  print "big"\nend', [/'then'/], 2);
expectError('let x = 1\nif x > 5 then\n  print "big"\nelse if x > 0\n  print "small"\nend', [/'then'/]);
expectError("let n = 3\nwhile n > 0\n  print n\n  n = n - 1\nend", [/'do'/], 2);
// repeat still uses times
expectOutput("repeat 2 times\n  print 1\nend", [1, 1]);

// ------------------------------------------------------------- A4 ranges
feature("A4. Ranges and for ... in");
expectOutput("print 1..5", ["[1, 2, 3, 4, 5]"]);
expectOutput("print 3..3", ["[3]"]);
expectOutput("print 5..1", ["[5, 4, 3, 2, 1]"]);
expectOutput("print -2..1", ["[-2, -1, 0, 1]"]);
expectOutput("let r = 2..4\nprint r, length(r), r[0]", ["[2, 3, 4] 3 2"]);
expectOutput("print (1 + 1)..(2 * 2)", ["[2, 3, 4]"]);
expectOutput("for i in 1..5\n  print i\nend", [1, 2, 3, 4, 5]);
expectOutput("for i in 10..1\n  print i\nend", [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
expectOutput("for i in 0..10 by 2\n  print i\nend", [0, 2, 4, 6, 8, 10]);
expectOutput("for i in 0..5 by 2\n  print i\nend", [0, 2, 4]);
expectOutput("for i in 10..0 by -2\n  print i\nend", [10, 8, 6, 4, 2, 0]);
expectOutput("for i in 10..0 by -3\n  print i\nend", [10, 7, 4, 1]);
expectOutput("let s = 3\nfor i in 0..9 by s\n  print i\nend", [0, 3, 6, 9]);
expectOutput("for i in 1..10 by -1\n  print i\nend\nprint \"done\"", ["done"]);
expectError("for i in 1..5 by 0\n  print i\nend", null);
// lazy: a huge range in a loop must not allocate a huge list
expectOutput("let n = 0\nfor i in 1..100000000\n  n = n + 1\n  if n == 3 then\n    stop\n  end\nend\nprint n", [3]);
expectOutput("let n = 0\nfor i in 100000000..1 by -1\n  n = n + 1\n  if n == 3 then\n    stop\n  end\nend\nprint n", [3]);
// for item in list / text / record keys / range / list variable
expectOutput('let fruits = ["Apple", "Banana"]\nfor item in fruits\n  print item\nend', ["Apple", "Banana"]);
expectOutput('for letter in "Moon"\n  print letter\nend', ["M", "o", "o", "n"]);
expectOutput('let p = { name: "Sam", score: 0 }\nfor key in p\n  print key\nend', ["name", "score"]);
expectOutput('let p = { a: 1, b: 2 }\nlet total = 0\nfor key in p\n  total = total + p[key]\nend\nprint total', [3]);
expectOutput("for x in []\n  print x\nend\nprint \"done\"", ["done"]);
expectOutput("let total = 0\nfor n in 1..4\n  total = total + n\nend\nprint total", [10]);
expectOutput("for a in 1..2\n  for b in [\"x\", \"y\"]\n    print a, b\n  end\nend", ["1 x", "1 y", "2 x", "2 y"]);
expectError("for x in 5\n  print x\nend", null, 1);
// migration errors
expectMigration('for each fruit in ["a"]\n  print fruit\nend', /each/, /for .* in/);
expectMigration("for i from 1 to 10\n  print i\nend", /from/, /for i in 1\.\.10/);
expectError("for i from 1 to 10\n  print i\nend", [/Use: for i in 1\.\.10/]);
expectMigration("for i from 0 to 10 by 2\n  print i\nend", /from/, /in/);

// ----------------------------------------------- A5 compound assignment
feature("A5. Compound assignment");
expectOutput("let x = 5\nx += 3\nprint x", [8]);
expectOutput("let x = 5\nx -= 3\nprint x", [2]);
expectOutput("let x = 5\nx *= 3\nprint x", [15]);
expectOutput("let x = 6\nx /= 3\nprint x", [2]);
expectOutput("let x = 1\nx += 2 * 3\nprint x", [7]);
expectOutput('let s = "ab"\ns += "cd"\nprint s', ["abcd"]);
expectOutput('let s = "n="\ns += 3\nprint s', ["n=3"]);
expectOutput("let a = [1, 2]\na[0] += 10\na[1] *= 5\nprint a", ["[11, 10]"]);
expectOutput("let a = [10, 20]\na[1] -= 5\na[0] /= 4\nprint a", ["[2.5, 15]"]);
expectOutput('let a = ["x"]\na[0] += "y"\nprint a', ['["xy"]']);
expectOutput("let p = { score: 1 }\np.score += 2\nprint p.score", [3]);
expectOutput("let p = { score: 10 }\np.score -= 4\np.score *= 2\np.score /= 3\nprint p.score", [4]);
expectOutput('let p = { name: "Sam" }\np.name += " Lee"\nprint p.name', ["Sam Lee"]);
expectOutput('let p = { "a b": 1 }\np["a b"] += 1\nprint p["a b"]', [2]);
expectOutput("let a = [[1]]\na[0][0] += 1\nprint a", ["[[2]]"]);
expectError("let x = 1\ny += 1", null);
expectError("x += 1", null, 1);
expectError('let s = "a"\ns -= "b"', null);
expectError("let x = 1\nx /= 0", [/zero/i]);

// ------------------------------------------------------------ A6 records
feature("A6. Records");
expectOutput('let p = { name: "Sam", score: 0 }\nprint p', ['{ name: "Sam", score: 0 }']);
expectOutput("print {}", ["{}"]);
expectOutput('let p = { "full name": "Sam Lee" }\nprint p', ['{ "full name": "Sam Lee" }']);
expectOutput('let p = {\n  name: "Sam",\n  score: 0,\n}\nprint p', ['{ name: "Sam", score: 0 }']);
expectOutput('let p = { name: "Sam", score: 0 }\nprint p.name, p.score', ["Sam 0"]);
expectOutput('let p = { "full name": "Sam Lee" }\nprint p["full name"]', ["Sam Lee"]);
expectOutput('let p = { name: "Sam" }\nprint p["name"]', ["Sam"]);
expectOutput('let p = { name: "Sam" }\np.age = 12\nprint p', ['{ name: "Sam", age: 12 }']);
expectOutput('let p = {}\np["x"] = 1\nprint p', ["{ x: 1 }"]);
expectOutput('let p = { a: 1 }\np.a = 2\nprint p.a', [2]);
expectOutput('let p = { a: { b: 3 } }\nprint p.a.b', [3]);
expectOutput('let list = [{ a: 1 }, { a: 2 }]\nprint list[1].a', [2]);
// missing field
expectError('let p = { name: "Sam" }\nprint p.nmae', [/nmae/, /name/], 2);
expectError('let p = { name: "Sam" }\nprint p["nope"]', null, 2);
// built-ins
expectOutput('let p = { name: "Sam", score: 0 }\nprint keys(p), values(p), length(p)', ['["name", "score"] ["Sam", 0] 2']);
expectOutput('print keys({}), values({}), length({})', ["[] [] 0"]);
expectOutput('let p = { a: 1, b: 2 }\nremove(p, "a")\nprint p', ["{ b: 2 }"]);
expectOutput('let p = { a: 1 }\nremove(p, "a")\nprint length(p)', [0]);
expectError('print keys([1])', null, 1);
expectError('print values("x")', null, 1);
// shared by reference
expectOutput('let p = { a: 1 }\nlet q = p\nq.a = 5\nprint p.a', [5]);
expectOutput('function set(r)\n  r.x = 1\nend\nlet p = {}\nset(p)\nprint p.x', [1]);
// deep equality
expectOutput('print { a: 1, b: [1, 2] } == { a: 1, b: [1, 2] }', ["true"]);
expectOutput('print { a: 1 } == { a: 2 }', ["false"]);
expectOutput('print { a: 1 } == { a: 1, b: 2 }', ["false"]);
expectOutput('print { a: 1 } != { a: 1 }', ["false"]);
expectOutput('print { a: { b: 1 } } == { a: { b: 1 } }', ["true"]);
expectOutput('print [{ a: 1 }] == [{ a: 1 }]', ["true"]);
expectOutput('print { a: 1 } == [1]', ["false"]);
expectOutput('let p = { a: 1 }\nprint p == p', ["true"]);
// nested printing
expectOutput('print [{ a: 1 }], { l: [1, "x"] }', ['[{ a: 1 }] { l: [1, "x"] }']);

// ---------------------------------------------------- A7 interpolation
feature("A7. String interpolation");
expectOutput('let name = "Sam"\nlet score = 4\nprint "Hi {name}, you have {score + 1} points"', ["Hi Sam, you have 5 points"]);
expectOutput("let name = 'Sam'\nprint 'Hi {name}'", ["Hi Sam"]);
expectOutput('print "a {{ b }} c"', ["a { b } c"]);
expectOutput('print "{{"', ["{"]);
expectOutput('print "}}"', ["}"]);
expectOutput('print "{1 + 2 * 3}"', ["7"]);
expectOutput('let l = [1, 2]\nprint "{l} {length(l)}"', ["[1, 2] 2"]);
expectOutput('let p = { name: "Sam" }\nprint "{p.name}"', ["Sam"]);
expectOutput('print "{"x"}"', ["x"]);
expectOutput('print "{true} {nothing}"', ["true nothing"]);
expectOutput('print "no braces"', ["no braces"]);
expectOutput('let a = 1\nlet s = "{a}"\nprint s + "!"', ["1!"]);
expectError('print "{missing_name}"', [/missing_name/], 1);
expectError('let x = 1\nprint "a"\nprint "{nope}"', [/nope/], 3);
expectError('print "{1 / 0}"', [/zero/i], 1);

// -------------------------------------------------- A8 negative indexes
feature("A8. Negative indexes");
expectOutput("let a = [10, 20, 30]\nprint a[-1], a[-2], a[-3]", ["30 20 10"]);
expectOutput('print "Moon"[-1], "Moon"[-4]', ["n M"]);
expectOutput("let a = [1, 2, 3]\na[-1] = 9\nprint a", ["[1, 2, 9]"]);
expectOutput("let a = [1, 2, 3]\nprint a[-1] + a[0]", [4]);
expectOutput("let a = [[1, 2]]\nprint a[-1][-1]", [2]);
expectError("let a = [1, 2]\nprint a[-3]", null, 2);
expectError("let a = [1, 2]\nprint a[2]", null, 2);
expectError('print "ab"[-3]', null, 1);
expectError("let a = []\nprint a[-1]", null, 2);
expectError("let a = [1]\nprint a[0.5]", null);

// ------------------------------------------------------ A10 reserved words
feature("A10. Reserved words");
const reserved = ["print", "let", "if", "then", "else", "end", "while", "do", "repeat", "times", "for", "in", "by", "function", "return", "true", "false", "nothing", "and", "or", "not", "stop", "skip"];
for (const word of reserved) expectError("let " + word + " = 1", null);
// words that are no longer reserved
for (const word of ["each", "from", "to", "is", "greater", "less", "than", "least", "most", "contains"]) {
  expectOutput("let " + word + " = 7\nprint " + word, [7]);
}

// ------------------------------------------------------ Lune 0.5 match
feature("Lune 0.5. Match");
expectOutput('let color = "blue"\nmatch color\n  when "red" then\n    print "Stop"\n  when "green", "blue" then\n    print "Go"\n  else\n    print "Unknown color"\nend', ["Go"]);
expectOutput('match 4\n  when 1 then\n    print "one"\nend\nprint "done"', ["done"]);
expectOutput('let items = [1]\nmatch items\n  when [1] then\n    print "equal"\n  when [1] then\n    print "again"\nend', ["equal"]);
expectOutput('for count in 1..3\n  match count\n    when 2 then\n      skip\n    else\n      print count\n  end\nend', [1, 3]);
expectOutput('let match = 1\nlet when = 2\nprint match + when', [3]);
expectError('match 1\n  when 1\n    print 1\nend', /then/, 2);
expectError('when 1 then\n  print 1\nend', /when/, 1);
expectError('match 1\n  else\n  when 1 then\nend', /else/, 3);
expectError('match 1\n  print 1\n  when 1 then\nend', /when/, 2);
expectError('match 1\n  when 1 then\n    print 1', /end/, 1);

// ------------------------------------------------------------- run
let totalPassed = 0;
let totalFailed = 0;
const failedFeatures = [];

for (const f of features) {
  let passed = 0;
  const failures = [];
  for (const t of f.tests) {
    try {
      t.check();
      passed++;
    } catch (error) {
      failures.push(t.label + "\n      " + String(error.message).split("\n").join("\n      "));
    }
  }
  totalPassed += passed;
  totalFailed += failures.length;
  console.log((failures.length ? "FAIL" : "PASS") + "  " + f.name + "  (" + passed + "/" + f.tests.length + " passed)");
  for (const failure of failures) console.log("    - " + failure);
  if (failures.length) failedFeatures.push(f.name);
}

console.log("");
console.log(totalPassed + " passed, " + totalFailed + " failed, " + (totalPassed + totalFailed) + " tests in " + features.length + " feature groups.");
if (failedFeatures.length) {
  console.log("Feature groups with failures: " + failedFeatures.join("; "));
  process.exitCode = 1;
}
