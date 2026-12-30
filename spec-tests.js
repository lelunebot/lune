/* Independent specification tests for Lune v0.2.
 *
 * These tests are written from the v0.2 specification, not from the current
 * behaviour of interpreter.js. They load ./interpreter.js without changing it.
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

// Output lines are compared as strings.
function expectOutput(source, expected, options) {
  current.tests.push({
    label: source.replace(/\n/g, " | "),
    check() {
      const result = run(source, options);
      assert.strictEqual(result.ok, true, "Program failed: " + (result.error && result.error.message));
      assert.deepStrictEqual(result.output, expected.map(String));
    }
  });
}

// The program must fail. If a pattern is given, the message must match it.
// If a line is given, the error must point to that line.
function expectError(source, pattern, line, options) {
  current.tests.push({
    label: "error: " + source.replace(/\n/g, " | "),
    check() {
      const result = run(source, options);
      assert.strictEqual(result.ok, false, "Expected an error, but the program succeeded. Output: " + JSON.stringify(result.output));
      assert.ok(result.error && typeof result.error.message === "string", "Error has no message.");
      assert.strictEqual(typeof result.error.line, "number", "Error has no line number.");
      assert.ok(result.error.message.startsWith("Line " + result.error.line + ": "), "Message does not start with 'Line N: ': " + result.error.message);
      if (pattern) assert.match(result.error.message, pattern, "Unexpected message: " + result.error.message);
      if (line !== undefined) assert.strictEqual(result.error.line, line, "Wrong line in: " + result.error.message);
    }
  });
}

// ---------------------------------------------------------------- v0.1 basics
feature("Old v0.1 programs still work");
expectOutput('print "Hello"', ["Hello"]);
expectOutput("let x = 2\nprint x + 3 * 4", [14]);
expectOutput("if 3 > 2 then\n  print \"yes\"\nelse\n  print \"no\"\nend", ["yes"]);
expectOutput("repeat 2 times\n  print \"hi\"\nend", ["hi", "hi"]);
expectOutput("for i from 1 to 3\n  print i\nend", [1, 2, 3]);
expectOutput("let n = 2\nwhile n > 0 do\n  print n\n  n = n - 1\nend", [2, 1]);
expectOutput("function double(x)\n  return x * 2\nend\nprint double(4)", [8]);
expectOutput('let l = [1, 2]\npush(l, 3)\nprint l, length(l), l[0]', ["[1, 2, 3] 3 1"]);
expectOutput('print "a" == "a", 1 != 2, 2 <= 2, "a" < "b"', ["true true true true"]);
expectOutput("print true and false, true or false, not true", ["false true false"]);
expectOutput('print ask("Name?")', ["Sam"], { ask: () => "Sam" });

// ------------------------------------------------------------- 1. stop / skip
feature("1. Loop control: stop and skip");
expectOutput("for i from 1 to 10\n  if i == 4 then\n    stop\n  end\n  print i\nend\nprint \"after\"", [1, 2, 3, "after"]);
expectOutput("for i from 1 to 6\n  if i % 2 == 0 then\n    skip\n  end\n  print i\nend\nprint \"after\"", [1, 3, 5, "after"]);
expectOutput("let n = 0\nrepeat 5 times\n  n = n + 1\n  if n == 3 then\n    stop\n  end\n  print n\nend", [1, 2]);
expectOutput("let n = 0\nrepeat 4 times\n  n = n + 1\n  if n == 2 then\n    skip\n  end\n  print n\nend", [1, 3, 4]);
expectOutput("let n = 0\nwhile n < 10 do\n  n = n + 1\n  if n == 3 then\n    stop\n  end\nend\nprint n", [3]);
expectOutput("let n = 0\nlet s = 0\nwhile n < 5 do\n  n = n + 1\n  if n % 2 == 0 then\n    skip\n  end\n  s = s + n\nend\nprint s", [9]);
expectOutput('for each x in [1, 2, 3, 4]\n  if x == 2 then\n    skip\n  end\n  if x == 4 then\n    stop\n  end\n  print x\nend', [1, 3]);
// Innermost loop only.
expectOutput("for a from 1 to 2\n  for b from 1 to 3\n    if b == 2 then\n      stop\n    end\n    print a, b\n  end\nend", ["1 1", "2 1"]);
expectOutput("for a from 1 to 2\n  for b from 1 to 3\n    if b == 2 then\n      skip\n    end\n    print a, b\n  end\nend", ["1 1", "1 3", "2 1", "2 3"]);
expectOutput("let i = 0\nwhile i < 3 do\n  i = i + 1\n  repeat 3 times\n    stop\n  end\n  print i\nend", [1, 2, 3]);
// Counting continues correctly after skip in a for loop.
expectOutput("for i from 1 to 5\n  if i == 2 then\n    skip\n  end\n  print i\nend", [1, 3, 4, 5]);
// stop / skip work inside if and inside nested blocks of the loop.
expectOutput("for i from 1 to 3\n  if true then\n    if i == 2 then\n      stop\n    end\n  end\n  print i\nend", [1]);
// Outside a loop.
expectError("stop", /^Line 1: 'stop' can only be used inside a loop\.$/, 1);
expectError('print "a"\nstop', /^Line 2: 'stop' can only be used inside a loop\.$/, 2);
expectError("skip", /'skip' can only be used inside a loop\./, 1);
expectError('print "a"\nprint "b"\nskip', /'skip' can only be used inside a loop\./, 3);
expectError("if true then\n  stop\nend", /'stop' can only be used inside a loop\./, 2);
expectError("for i from 1 to 2\n  print i\nend\nstop", /'stop' can only be used inside a loop\./, 4);
// Reserved words.
expectError("let stop = 1", null);
expectError("let skip = 1", null);

// ------------------------------------------------------------- 2. for each
feature("2. For each loop");
expectOutput('let fruits = ["Apple", "Banana", "Cherry"]\nfor each fruit in fruits\n  print fruit\nend', ["Apple", "Banana", "Cherry"]);
expectOutput('for each fruit in ["Apple", "Banana"] do\n  print fruit\nend', ["Apple", "Banana"]);
expectOutput('for each letter in "Moon"\n  print letter\nend', ["M", "o", "o", "n"]);
expectOutput('for each letter in "Hi" do\n  print letter\nend', ["H", "i"]);
expectOutput("for each x in []\n  print x\nend\nprint \"empty done\"", ["empty done"]);
expectOutput('for each x in ""\n  print x\nend\nprint "empty done"', ["empty done"]);
expectOutput("let total = 0\nfor each n in [4, 8, 15]\n  total = total + n\nend\nprint total", [27]);
expectOutput('for each x in [1, [2, 3], "a"]\n  print x\nend', [1, "[2, 3]", "a"]);
// Nested for each.
expectOutput('for each a in [1, 2]\n  for each b in "xy"\n    print a, b\n  end\nend', ["1 x", "1 y", "2 x", "2 y"]);
// Errors.
expectError("for each x in 5\n  print x\nend", null, 1);
expectError("for each x in true\n  print x\nend", null, 1);
expectError('for each x [1]\n  print x\nend', null, 1);
expectError("for each x in [1]\n  print x", null);
expectError("let each = 1", null);
expectError("let in = 1", null);

// ---------------------------------------------------- 3. word comparisons
feature("3. Word comparisons");
expectOutput("print 5 is 5, 5 is 6", ["true false"]);
expectOutput("print 5 is not 3, 5 is not 5", ["true false"]);
expectOutput("print 5 is greater than 3, 3 is greater than 5, 3 is greater than 3", ["true false false"]);
expectOutput("print 5 is less than 3, 3 is less than 5, 3 is less than 3", ["false true false"]);
expectOutput("print 5 is at least 5, 4 is at least 5, 6 is at least 5", ["true false true"]);
expectOutput("print 5 is at most 5, 4 is at most 5, 6 is at most 5", ["true true false"]);
// Same rules as the symbol versions.
expectOutput('print "Sam" is "Sam", "Sam" is "sam", 5 is "5"', ["true false false"]);
expectOutput("print [1, 2] is [1, 2], [1] is not [2]", ["true true"]);
expectOutput("print true is true, nothing is nothing, nothing is not false", ["true true true"]);
expectOutput('print "apple" is less than "banana", "b" is at least "b"', ["true true"]);
expectOutput("print 1 is greater than 2 == false", ["true"]);
// Usable anywhere a comparison is.
expectOutput('let age = 20\nif age is at least 18 then\n  print "adult"\nend', ["adult"]);
expectOutput('let t = 30\nif t is greater than 25 then\n  print "hot"\nelse if t is greater than 15 then\n  print "nice"\nelse\n  print "cold"\nend', ["hot"]);
expectOutput("let c = 3\nwhile c is greater than 0 do\n  print c\n  c = c - 1\nend", [3, 2, 1]);
expectOutput("print 3 is less than 5 and 5 is at most 5", ["true"]);
expectOutput("print not (3 is 4)", ["true"]);
expectOutput("let ok = 2 is not 3\nprint ok", ["true"]);
expectOutput("function big(x)\n  return x is greater than 10\nend\nprint big(11), big(1)", ["true false"]);
expectOutput("print [1 is 1, 2 is 3]", ["[true, false]"]);
// Arithmetic binds tighter than comparisons.
expectOutput("print 1 + 2 is 3, 2 * 3 is greater than 5", ["true true"]);
// Symbols keep working.
expectOutput("print 5 == 5, 5 != 3, 5 < 3, 5 <= 5, 5 > 3, 5 >= 5", ["true true false true true true"]);
// Type rules of the symbol versions apply.
expectError('print 1 is less than "a"', null, 1);
expectError('print "a" is at least 1', null, 1);
expectError("print true is greater than false", null, 1);
// Reserved words.
for (const word of ["is", "greater", "less", "than", "least", "most"]) {
  expectError("let " + word + " = 1", null);
}

// ------------------------------------------------------------- 4. contains
feature("4. contains operator");
expectOutput('print ["Apple", "Banana"] contains "Banana"', ["true"]);
expectOutput('print ["Apple", "Banana"] contains "Pear"', ["false"]);
expectOutput("print [1, 2, 3] contains 2, [1, 2, 3] contains 4", ["true false"]);
expectOutput("print [] contains 1", ["false"]);
expectOutput('print "Moonlight" contains "light", "Moonlight" contains "sun"', ["true false"]);
expectOutput('print "Moonlight" contains "Light"', ["false"]);
expectOutput('print "abc" contains "abc", "abc" contains "abcd"', ["true false"]);
expectOutput("print [[1], [2]] contains [2]", ["true"]);
// Equality like ==: different types are not equal.
expectOutput('print [1, 2] contains "1"', ["false"]);
// Usable in conditions and combined with logic.
expectOutput('if [1, 2] contains 2 then\n  print "yes"\nend', ["yes"]);
expectOutput('print [1] contains 1 and "ab" contains "b"', ["true"]);
expectOutput('print not ([1] contains 2)', ["true"]);
// Same precedence as comparisons: arithmetic first.
expectOutput('print "a" + "b" contains "ab"', ["true"]);
expectOutput("print [3] contains 1 + 2", ["true"]);
expectError("let contains = 1", null);

// --------------------------------------------------------- 5. new built-ins
feature("5. New built-in functions");
// uppercase / lowercase / trim
expectOutput('print uppercase("Hello, world!")', ["HELLO, WORLD!"]);
expectOutput('print lowercase("Hello, WORLD!")', ["hello, world!"]);
expectOutput('print "[" + trim("  Moon  ") + "]"', ["[Moon]"]);
expectOutput('print "[" + trim("a b") + "]"', ["[a b]"]);
expectOutput('print uppercase(""), lowercase(""), "[" + trim("") + "]"', ["  []"]);
expectError("print uppercase(5)", null, 1);
expectError('print lowercase("a", "b")', null, 1);
expectError("print trim()", null, 1);
// split
expectOutput('print split("red green blue")', ['["red", "green", "blue"]']);
expectOutput('print split("a,b,c", ",")', ['["a", "b", "c"]']);
expectOutput('print split("one::two::three", "::")', ['["one", "two", "three"]']);
expectOutput('print split("abc", "")', ['["a", "b", "c"]']);
expectError("print split(5)", null, 1);
// join
expectOutput('print join(["a", "b", "c"], "-")', ["a-b-c"]);
expectOutput('print join(["a", "b", "c"])', ["abc"]);
expectOutput('print "[" + join([]) + "]"', ["[]"]);
expectOutput('print join([1, 2, 3], " + ")', ["1 + 2 + 3"]);
expectError('print join("abc")', null, 1);
// replace (all occurrences)
expectOutput('print replace("banana", "a", "o")', ["bonono"]);
expectOutput('print replace("good morning", "morning", "evening")', ["good evening"]);
expectOutput('print replace("a b c", " ", "")', ["abc"]);
expectOutput('print replace("abc", "x", "y")', ["abc"]);
expectError('print replace("abc", "a")', null, 1);
// reverse returns new
expectOutput('print reverse("Moon")', ["nooM"]);
expectOutput("print reverse([1, 2, 3])", ["[3, 2, 1]"]);
expectOutput("let l = [1, 2, 3]\nlet r = reverse(l)\nprint l, r", ["[1, 2, 3] [3, 2, 1]"]);
expectOutput('let t = "abc"\nprint reverse(t), t', ["cba abc"]);
expectOutput("print reverse([]), \"[\" + reverse(\"\") + \"]\"", ["[] []"]);
expectError("print reverse(5)", null, 1);
// sort returns new sorted copy
expectOutput("print sort([3, 1, 2])", ["[1, 2, 3]"]);
expectOutput("print sort([10, 9, 100, -1])", ["[-1, 9, 10, 100]"]);
expectOutput('print sort(["pear", "apple", "fig"])', ['["apple", "fig", "pear"]']);
expectOutput("let l = [3, 1, 2]\nprint sort(l), l", ["[1, 2, 3] [3, 1, 2]"]);
expectOutput("print sort([]), sort([1])", ["[] [1]"]);
expectError('print sort([1, "a"])', null, 1);
expectError('print sort("abc")', null, 1);
// range inclusive
expectOutput("print range(1, 5)", ["[1, 2, 3, 4, 5]"]);
expectOutput("print range(3, 3)", ["[3]"]);
expectOutput("print range(-2, 1)", ["[-2, -1, 0, 1]"]);
// sum / min / max
expectOutput("print sum([4, 8, 15])", [27]);
expectOutput("print min([4, 8, 15]), max([4, 8, 15])", ["4 15"]);
expectOutput("print sum([-1, 1.5]), min([-1, 1.5]), max([-1, 1.5])", ["0.5 -1 1.5"]);
expectOutput("print sum([]), sum([7]), min([7]), max([7])", ["0 7 7 7"]);
expectError("print min([])", null, 1);
expectError("print max([])", null, 1);
expectError('print sum([1, "a"])', null, 1);
expectError("print sum(5)", null, 1);
// slice: start inclusive, end exclusive, 0-indexed
expectOutput("print slice([10, 20, 30, 40], 1, 3)", ["[20, 30]"]);
expectOutput("print slice([10, 20, 30, 40], 0, 4)", ["[10, 20, 30, 40]"]);
expectOutput("print slice([10, 20, 30], 1, 1)", ["[]"]);
expectOutput('print slice("Moonlight", 0, 4), slice("Moonlight", 4, 9)', ["Moon light"]);
expectOutput("let l = [1, 2, 3]\nprint slice(l, 0, 2), l", ["[1, 2] [1, 2, 3]"]);
expectError("print slice(5, 0, 1)", null, 1);
expectError("print slice([1, 2], 0)", null, 1);

// -------------------------------------------------- 6. for down and by
feature("6. for counting down and by");
expectOutput("for i from 10 to 1\n  print i\nend", [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
expectOutput("for i from 1 to -2\n  print i\nend", [1, 0, -1, -2]);
expectOutput("for i from 3 to 3\n  print i\nend", [3]);
expectOutput("for i from 0 to 10 by 2\n  print i\nend", [0, 2, 4, 6, 8, 10]);
expectOutput("for i from 0 to 5 by 2\n  print i\nend", [0, 2, 4]);
expectOutput("for i from 10 to 0 by -3\n  print i\nend", [10, 7, 4, 1]);
expectOutput("for i from 1 to 5 by 1\n  print i\nend", [1, 2, 3, 4, 5]);
expectOutput("for i from 5 to 1 by -2\n  print i\nend", [5, 3, 1]);
expectOutput("let s = 2\nfor i from 0 to 6 by s\n  print i\nend", [0, 2, 4, 6]);
// Old behaviour: counting up still works.
expectOutput("for i from 1 to 5\n  print i\nend", [1, 2, 3, 4, 5]);
// step 0 is an error
expectError("for i from 1 to 5 by 0\n  print i\nend", null);
// start/end must still be integers
expectError("for i from 1.5 to 5\n  print i\nend", null, 1);
// by is reserved
expectError("let by = 1", null);
// stop/skip in a counting-down loop
expectOutput("for i from 5 to 1\n  if i == 3 then\n    stop\n  end\n  print i\nend", [5, 4]);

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
  const status = failures.length ? "FAIL" : "PASS";
  console.log(status + "  " + f.name + "  (" + passed + "/" + f.tests.length + " passed)");
  for (const failure of failures) console.log("    - " + failure);
  if (failures.length) failedFeatures.push(f.name);
}

console.log("");
console.log(totalPassed + " passed, " + totalFailed + " failed, " + (totalPassed + totalFailed) + " tests in " + features.length + " feature groups.");
if (failedFeatures.length) {
  console.log("Feature groups with failures: " + failedFeatures.join("; "));
  process.exitCode = 1;
}
