/* Language implementation. Three stages:
 *
 *   source text --[lexer]--> tokens --[parser]--> AST --[interpreter]--> output
 *
 * No dependencies. Works in the browser and in Node.js.
 */
(function (root) {
  "use strict";

  // Change the language name and file extension here, then run: node build.js
  const LANGUAGE = { name: "Lune", extension: ".lune" };

  // Reserved words have a special meaning and cannot be used as variable names.
  const KEYWORDS = new Set([
    "print", "let", "if", "then", "else", "end", "while", "do",
    "repeat", "times", "for", "from", "to", "function", "return",
    "true", "false", "nothing", "and", "or", "not",
    "stop", "skip", "each", "in", "is", "greater", "less", "than", "least", "most", "contains", "by"
  ]);

  class LanguageError extends Error {
    constructor(message, line) {
      super("Line " + line + ": " + message);
      this.name = "LanguageError";
      this.line = line;
      this.detail = message;
    }
  }

  function fail(line, message) {
    throw new LanguageError(message, line);
  }

  // ---------------------------------------------------------------------------
  // 1. LEXER: split the source text into small pieces called tokens.
  //    Example: let x = 5   ->   let | x | = | 5
  // ---------------------------------------------------------------------------

  const isDigit = c => c !== undefined && c >= "0" && c <= "9";
  const isNameStart = c => c !== undefined && /[\p{L}_]/u.test(c);
  const isNamePart = c => c !== undefined && /[\p{L}\p{N}_]/u.test(c);

  function describe(token) {
    if (token.type === "EOF") return "the end of the program";
    if (token.type === "NEWLINE") return "the end of the line";
    if (token.type === "STRING") return "the text " + JSON.stringify(token.value);
    return "'" + token.text + "'";
  }

  function lex(source) {
    const tokens = [];
    const chars = Array.from(source); // Keep emoji and other Unicode characters whole.
    let i = 0;
    let line = 1;
    let column = 1;
    let open = 0; // Inside ( ) or [ ], line breaks do not end a statement.

    const peek = (offset = 0) => chars[i + offset];
    function advance() {
      const c = chars[i++];
      if (c === "\n") { line++; column = 1; } else { column++; }
      return c;
    }

    while (i < chars.length) {
      const c = peek();
      const startLine = line;
      const startColumn = column;
      const emit = (type, text, value) => tokens.push({ type, text, value, line: startLine, column: startColumn });

      if (c === " " || c === "\t" || c === "\r" || c === "\u00a0" || c === "\ufeff") {
        advance();
        continue;
      }
      if (c === "#") {
        while (i < chars.length && peek() !== "\n") advance();
        continue;
      }
      if (c === "\n" || c === ";") {
        advance();
        if (c === ";" && open > 0) fail(startLine, "I didn't expect ';' inside brackets. Use a comma to separate values.");
        if (open === 0) {
          const last = tokens[tokens.length - 1];
          if (last && last.type !== "NEWLINE") emit("NEWLINE", "\n", null);
        }
        continue;
      }

      // Numbers such as 42, 3.14 or .5
      if (isDigit(c) || (c === "." && isDigit(peek(1)))) {
        let text = "";
        while (isDigit(peek())) text += advance();
        if (peek() === ".") {
          text += advance();
          if (!isDigit(peek())) fail(startLine, "I expected some digits after the decimal point.");
          while (isDigit(peek())) text += advance();
        }
        if (isNameStart(peek())) fail(startLine, "A variable name cannot start with a number. Try a name like 'score1'.");
        const value = Number(text);
        if (!Number.isFinite(value)) fail(startLine, "This number is too big.");
        emit("NUMBER", text, value);
        continue;
      }

      // Names and keywords. Uppercase and lowercase letters are different.
      if (isNameStart(c)) {
        let text = "";
        while (isNamePart(peek())) text += advance();
        emit(KEYWORDS.has(text) ? "KEYWORD" : "NAME", text, text);
        continue;
      }

      // Text between quotes. Accept curly double quotes, which phone keyboards may insert.
      const quoteEnds = new Map([
        ['"', ['"']], ["'", ["'"]], ["“", ["”"]], ["„", ["“", "”"]]
      ]);
      if (quoteEnds.has(c)) {
        advance();
        const ends = quoteEnds.get(c);
        let value = "";
        let closed = false;
        while (i < chars.length) {
          const ch = peek();
          if (ch === "\n") break;
          advance();
          if (ends.includes(ch)) { closed = true; break; }
          if (ch === "\\") {
            if (i >= chars.length || peek() === "\n") break;
            const escaped = advance();
            const escapes = new Map([
              ["n", "\n"], ["t", "\t"], ["\\", "\\"], ['"', '"'], ["'", "'"]
            ]);
            if (!escapes.has(escaped)) {
              fail(startLine, "I don't understand the escape sequence '\\" + escaped + "' inside text. Use \\n for a new line.");
            }
            value += escapes.get(escaped);
          } else {
            value += ch;
          }
        }
        if (!closed) fail(startLine, "This text is missing its closing quote. Text must start and end on the same line.");
        emit("STRING", JSON.stringify(value), value);
        continue;
      }

      // Two-character operators must be checked before one-character operators.
      const pair = c + (peek(1) || "");
      const pairHints = new Map([
        ["**", "Multiplication uses '*'. For example: 3 * 3."],
        ["&&", "Use the word 'and' instead of '&&'."],
        ["||", "Use the word 'or' instead of '||'."],
        ["+=", "Change a variable by writing, for example, x = x + 1."],
        ["-=", "Change a variable by writing, for example, x = x - 1."],
        ["++", "Change a variable by writing, for example, x = x + 1."],
        ["--", "Use a single minus for subtraction, for example x = x - 1."]
      ]);
      if (pairHints.has(pair)) fail(startLine, pairHints.get(pair));
      if (["==", "!=", "<=", ">="].includes(pair)) {
        advance(); advance();
        emit("SYMBOL", pair, null);
        continue;
      }

      if ("+-*/%<>=()[],".includes(c)) {
        advance();
        if (c === "(" || c === "[") open++;
        if ((c === ")" || c === "]") && open > 0) open--;
        emit("SYMBOL", c, null);
        continue;
      }

      const hints = new Map([
        ["{", "Blocks don't use curly brackets. Finish a block with the word 'end'."],
        ["}", "Blocks don't use curly brackets. Finish a block with the word 'end'."],
        ["!", "Use the word 'not' to invert a condition, or '!=' to compare two values."],
        ["×", "Use '*' for multiplication."],
        ["÷", "Use '/' for division."],
        ["–", "Use a normal '-' for subtraction."],
        ["—", "Use a normal '-' for subtraction."],
        ["−", "Use a normal '-' for subtraction."]
      ]);
      fail(startLine, hints.get(c) || ("I don't understand the character '" + c + "'."));
    }

    tokens.push({ type: "EOF", text: "", value: null, line, column });
    return tokens;
  }

  // ---------------------------------------------------------------------------
  // 2. PARSER: turn tokens into a tree (AST = Abstract Syntax Tree).
  //    Example: 2 + 3 * 4 becomes an addition whose right side is 3 * 4.
  //    Each level handles one precedence level, from loosest to tightest.
  // ---------------------------------------------------------------------------

  class Parser {
    constructor(tokens) {
      this.tokens = tokens;
      this.current = 0;
      this.functionDepth = 0;
      this.loopDepth = 0;
      this.depth = 0;
    }

    peek() {
      return this.tokens[this.current];
    }

    at(text) {
      const t = this.peek();
      return (t.type === "KEYWORD" || t.type === "SYMBOL") && t.text === text;
    }

    advance() {
      const t = this.peek();
      if (t.type !== "EOF") this.current++;
      return t;
    }

    match(text) {
      if (!this.at(text)) return false;
      this.advance();
      return true;
    }

    expect(text, hint) {
      if (this.at(text)) return this.advance();
      const t = this.peek();
      fail(t.line, "I expected '" + text + "' but found " + describe(t) + "." + (hint ? " " + hint : ""));
    }

    skipNewlines() {
      while (this.peek().type === "NEWLINE") this.advance();
    }

    nested(fn) {
      this.depth++;
      try {
        if (this.depth > 100) fail(this.peek().line, "Too many parts of this program are nested inside each other. Try splitting it into smaller parts.");
        return fn();
      } finally {
        this.depth--;
      }
    }

    parseProgram() {
      const body = this.block([]);
      if (this.peek().type !== "EOF") {
        const t = this.peek();
        if (this.at("end")) fail(t.line, "This 'end' doesn't belong to any block. Check whether you wrote one 'end' too many.");
        if (this.at("else")) fail(t.line, "This 'else' needs an 'if' before it.");
        fail(t.line, "I didn't expect " + describe(t) + " here.");
      }
      return { type: "Program", body };
    }

    block(stopWords, opener) {
      const statements = [];
      while (true) {
        this.skipNewlines();
        const t = this.peek();
        if (t.type === "EOF") {
          if (opener) fail(opener.line, "This '" + opener.text + "' block is missing its closing 'end'.");
          break;
        }
        if (stopWords.some(word => this.at(word))) break;
        if (this.at("end") || this.at("else")) break;
        statements.push(this.statement());
      }
      return statements;
    }

    atEndOfInstruction() {
      const t = this.peek();
      return t.type === "NEWLINE" || t.type === "EOF" || this.at("end") || this.at("else");
    }

    finishStatement() {
      if (this.atEndOfInstruction()) {
        if (this.peek().type === "NEWLINE") this.advance();
        return;
      }
      const t = this.peek();
      if (this.at("=")) fail(t.line, "I can't assign a value here. Put a variable name or a list position on the left, like x = 5.");
      fail(t.line, "I didn't expect " + describe(t) + " here. Put each instruction on its own line, or check for a missing operator.");
    }

    // Parse the body of a loop. 'stop' and 'skip' are only allowed inside such a body.
    loopBlock(opener) {
      this.loopDepth++;
      try {
        return this.block(["end"], opener);
      } finally {
        this.loopDepth--;
      }
    }

    readName() {
      const t = this.peek();
      if (t.type === "NAME") return this.advance();
      if (t.type === "KEYWORD") fail(t.line, "'" + t.text + "' is a special word in " + LANGUAGE.name + ". Please choose another name.");
      fail(t.line, "I expected a name but found " + describe(t) + ".");
    }

    statement() {
      return this.nested(() => this.readStatement());
    }

    readStatement() {
      const t = this.peek();
      const line = t.line;

      if (this.match("let")) {
        const name = this.readName();
        this.expect("=", "Create a variable like this: let score = 0");
        this.skipNewlines();
        const value = this.expression();
        this.finishStatement();
        return { type: "Let", name: name.text, value, line };
      }

      if (this.match("print")) {
        const values = [];
        if (!this.atEndOfInstruction()) {
          do {
            values.push(this.expression());
            if (!this.match(",")) break;
            this.skipNewlines();
            if (this.atEndOfInstruction()) fail(this.peek().line, "I expected another value after the comma.");
          } while (true);
        }
        this.finishStatement();
        return { type: "Print", values, line };
      }

      if (this.match("if")) return this.ifStatement(t);

      if (this.match("while")) {
        const condition = this.expression();
        this.expect("do", "Write a loop like this: while count < 5 do");
        const body = this.loopBlock(t);
        this.expect("end");
        return { type: "While", condition, body, line };
      }

      if (this.match("repeat")) {
        const count = this.expression();
        this.expect("times", "Write a loop like this: repeat 5 times");
        const body = this.loopBlock(t);
        this.expect("end");
        return { type: "Repeat", count, body, line };
      }

      if (this.match("for")) {
        if (this.match("each")) {
          const name = this.readName();
          this.expect("in", "Write a loop like this: for each fruit in fruits");
          const items = this.expression();
          this.match("do"); // An optional 'do' after the header is allowed.
          const body = this.loopBlock(t);
          this.expect("end");
          return { type: "ForEach", name: name.text, items, body, line };
        }
        const name = this.readName();
        this.expect("from", "Write a counting loop like this: for i from 1 to 10");
        const start = this.expression();
        this.expect("to", "Write a counting loop like this: for i from 1 to 10");
        const stop = this.expression();
        let step = null;
        if (this.match("by")) {
          this.skipNewlines();
          step = this.expression();
        }
        const body = this.loopBlock(t);
        this.expect("end");
        return { type: "For", name: name.text, start, stop, step, body, line };
      }

      if (this.at("stop") || this.at("skip")) {
        const word = this.advance().text;
        if (this.loopDepth === 0) fail(line, "'" + word + "' can only be used inside a loop.");
        this.finishStatement();
        return { type: word === "stop" ? "Stop" : "Skip", line };
      }

      if (this.match("function")) {
        const name = this.readName();
        this.expect("(", "Start a function like this: function greet(name)");
        const params = [];
        while (!this.at(")")) {
          const param = this.readName();
          if (params.includes(param.text)) fail(param.line, "The parameter '" + param.text + "' is used twice.");
          params.push(param.text);
          if (!this.match(",")) break;
        }
        this.expect(")");
        this.functionDepth++;
        const outerLoops = this.loopDepth;
        this.loopDepth = 0; // A loop around the function definition does not count inside it.
        let body;
        try {
          body = this.block(["end"], t);
        } finally {
          this.functionDepth--;
          this.loopDepth = outerLoops;
        }
        this.expect("end");
        return { type: "Function", name: name.text, params, body, line };
      }

      if (this.match("return")) {
        if (this.functionDepth === 0) fail(line, "'return' only works inside a function.");
        let value = { type: "Literal", value: null, line };
        if (!this.atEndOfInstruction()) value = this.expression();
        this.finishStatement();
        return { type: "Return", value, line };
      }

      const expr = this.expression();
      if (this.match("=")) {
        if (expr.type !== "Variable" && expr.type !== "Index") {
          fail(line, "I can't assign a value to this. Put a variable name or a list position on the left, like x = 5.");
        }
        this.skipNewlines();
        const value = this.expression();
        this.finishStatement();
        return { type: "Assign", target: expr, value, line };
      }

      if (expr.type !== "Call") {
        fail(line, "This value doesn't do anything on its own. Try showing it with 'print', or save it with 'let'.");
      }
      this.finishStatement();
      return { type: "Expression", expression: expr, line };
    }

    ifStatement(opener) {
      const branches = [];
      let otherwise = null;
      let start = opener;
      while (true) {
        const condition = this.expression();
        this.expect("then", "Write a decision like this: if score > 10 then");
        const body = this.block(["else", "end"], start);
        branches.push({ condition, body });
        if (this.match("else")) {
          const elseToken = this.tokens[this.current - 1];
          // "else if" on the same line continues the chain. One final "end" closes it.
          if (this.match("if")) {
            start = elseToken;
            continue;
          }
          otherwise = this.block(["end"], elseToken);
        }
        break;
      }
      this.expect("end", "Finish the whole if / else if / else chain with one 'end'.");
      return { type: "If", branches, otherwise, line: opener.line };
    }

    expression() {
      return this.nested(() => this.orExpression());
    }

    binaryLevel(next, operators) {
      let left = next.call(this);
      while (operators.some(op => this.at(op))) {
        const op = this.advance();
        this.skipNewlines(); // A calculation may continue after an operator on the next line.
        const right = next.call(this);
        const logical = op.text === "and" || op.text === "or";
        left = { type: logical ? "Logical" : "Binary", operator: op.text, left, right, line: op.line };
      }
      return left;
    }

    orExpression() { return this.binaryLevel(this.andExpression, ["or"]); }
    andExpression() { return this.binaryLevel(this.notExpression, ["and"]); }

    notExpression() {
      if (this.at("not")) {
        const t = this.advance();
        this.skipNewlines();
        return this.nested(() => ({
          type: "Unary", operator: "not", operand: this.notExpression(), line: t.line
        }));
      }
      return this.equality();
    }

    // Look at a token further ahead without consuming anything.
    peekAhead(offset) {
      return this.tokens[Math.min(this.current + offset, this.tokens.length - 1)];
    }

    isWord(token, word) {
      return token.type === "KEYWORD" && token.text === word;
    }

    // Word comparisons with the same meaning as the symbol operators:
    //   is -> ==, is not -> !=, is greater than -> >, is less than -> <,
    //   is at least -> >=, is at most -> <=
    // 'ordering' selects the <, > family; otherwise the == / != family.
    wordComparison(ordering) {
      if (!this.at("is")) return null;
      const next = this.peekAhead(1);
      const after = this.peekAhead(2);
      if (this.isWord(next, "greater") || this.isWord(next, "less")) {
        if (!ordering) return null;
        const word = next.text;
        this.advance(); this.advance();
        this.expect("than", "Write a comparison like this: a is " + word + " than b");
        return { operator: word === "greater" ? ">" : "<", line: this.tokens[this.current - 3].line };
      }
      // 'at' is not a reserved word, so it can still be a variable name: "x is at" compares x with 'at'.
      if (next.type === "NAME" && next.text === "at" && (this.isWord(after, "least") || this.isWord(after, "most"))) {
        if (!this.isWord(after, "least") && !this.isWord(after, "most")) {
          fail(after.line, "I expected 'least' or 'most' after 'is at' but found " + describe(after) + ". Write a comparison like this: a is at least b");
        }
        this.advance(); this.advance(); this.advance();
        return { operator: after.text === "least" ? ">=" : "<=", line: this.tokens[this.current - 3].line };
      }
      if (ordering) return null;
      if (this.isWord(next, "not")) {
        this.advance(); this.advance();
        return { operator: "!=", line: next.line };
      }
      const t = this.advance();
      return { operator: "==", line: t.line };
    }

    wordLevel(next, symbols, ordering) {
      let left = next.call(this);
      while (true) {
        let op = null;
        if (symbols.some(symbol => this.at(symbol)) || (!ordering && this.at("contains"))) {
          const t = this.advance();
          op = { operator: t.text, line: t.line };
        } else {
          op = this.wordComparison(ordering);
        }
        if (!op) return left;
        this.skipNewlines(); // A comparison may continue on the next line.
        const right = next.call(this);
        left = { type: "Binary", operator: op.operator, left, right, line: op.line };
      }
    }

    equality() { return this.wordLevel(this.comparison, ["==", "!="], false); }
    comparison() { return this.wordLevel(this.addition, ["<", "<=", ">", ">="], true); }
    addition() { return this.binaryLevel(this.multiplication, ["+", "-"]); }
    multiplication() { return this.binaryLevel(this.unary, ["*", "/", "%"]); }

    unary() {
      if (this.at("-") || this.at("+")) {
        const t = this.advance();
        this.skipNewlines();
        return this.nested(() => ({
          type: "Unary", operator: t.text, operand: this.unary(), line: t.line
        }));
      }
      return this.postfix();
    }

    postfix() {
      let expr = this.primary();
      while (true) {
        if (this.at("(")) {
          const t = this.advance();
          expr = { type: "Call", callee: expr, args: this.items(")"), line: t.line };
        } else if (this.at("[")) {
          const t = this.advance();
          const index = this.expression();
          this.expect("]");
          expr = { type: "Index", object: expr, index, line: t.line };
        } else {
          return expr;
        }
      }
    }

    // Read comma-separated values up to a closing bracket. A final comma is allowed.
    items(close) {
      const values = [];
      while (!this.at(close)) {
        values.push(this.expression());
        if (!this.match(",")) break;
      }
      this.expect(close, "Separate values with commas.");
      return values;
    }

    primary() {
      const t = this.peek();
      const line = t.line;
      if (t.type === "NUMBER" || t.type === "STRING") {
        this.advance();
        return { type: "Literal", value: t.value, line };
      }
      if (this.match("true")) return { type: "Literal", value: true, line };
      if (this.match("false")) return { type: "Literal", value: false, line };
      if (this.match("nothing")) return { type: "Literal", value: null, line };
      if (t.type === "NAME") {
        this.advance();
        return { type: "Variable", name: t.text, line };
      }
      if (this.match("(")) {
        const expr = this.expression();
        this.expect(")");
        return expr;
      }
      if (this.match("[")) {
        return { type: "List", elements: this.items("]"), line };
      }
      if (this.at("=")) fail(line, "I expected a value. To compare two values, use '=='.");
      fail(line, "I expected a value but found " + describe(t) + ".");
    }
  }

  function parse(source) {
    try {
      const tree = new Parser(lex(source)).parseProgram();
      // Long chains such as 1 + 1 + 1 + ... can also create very deep trees.
      checkTreeDepth(tree);
      return tree;
    } catch (error) {
      if (error instanceof RangeError) fail(1, "This program is too complex to read. Try splitting it into smaller parts.");
      throw error;
    }
  }

  function checkTreeDepth(tree) {
    const pending = [{ node: tree, depth: 0, line: 1 }];
    while (pending.length) {
      const { node, depth, line } = pending.pop();
      if (!node || typeof node !== "object") continue;
      const here = node.line || line;
      const nextDepth = Array.isArray(node) ? depth : depth + 1;
      if (nextDepth > 300) fail(here, "This program is nested too deeply. Try splitting it into smaller parts.");
      if (Array.isArray(node)) {
        for (const child of node) pending.push({ node: child, depth: nextDepth, line: here });
      } else {
        for (const key of Object.keys(node)) {
          if (key !== "value" || node.type !== "Literal") {
            const child = node[key];
            if (child && typeof child === "object") pending.push({ node: child, depth: nextDepth, line: here });
          }
        }
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 3. INTERPRETER: walk through the tree and carry out each instruction.
  // ---------------------------------------------------------------------------

  // An environment stores variables. If a name isn't here, look in the outer one.
  class Environment {
    constructor(parent = null) {
      this.values = new Map();
      this.parent = parent;
    }
    find(name) {
      for (let env = this; env; env = env.parent) {
        if (env.values.has(name)) return env;
      }
      return null;
    }
    names() {
      const result = new Set();
      for (let env = this; env; env = env.parent) {
        for (const name of env.values.keys()) result.add(name);
      }
      return [...result];
    }
  }

  class UserFunction {
    constructor(node, closure) {
      this.node = node;
      this.closure = closure; // Remember where the function was created.
    }
  }

  class Builtin {
    constructor(name, min, max, fn) {
      this.name = name;
      this.min = min;
      this.max = max;
      this.fn = fn;
    }
  }

  // This signal immediately leaves a function and hands back its value.
  class ReturnSignal {
    constructor(value) { this.value = value; }
  }

  // These signals leave the innermost loop ('stop') or jump to its next round ('skip').
  class StopSignal {
    constructor(line) { this.line = line; }
  }
  class SkipSignal {
    constructor(line) { this.line = line; }
  }

  function typeName(value) {
    if (value === null) return "nothing";
    if (Array.isArray(value)) return "a list";
    if (value instanceof UserFunction || value instanceof Builtin) return "a function";
    if (typeof value === "string") return "text";
    if (typeof value === "number") return "a number";
    if (typeof value === "boolean") return "a true/false value";
    return "an unknown value";
  }

  const MAX_TEXT = 100000;
  const MAX_LIST = 100000;

  function format(value, nested = false, seen = new Set(), depth = 0) {
    if (value === null) return "nothing";
    if (typeof value === "string") {
      return nested ? JSON.stringify(value) : value;
    }
    if (typeof value === "number") return Object.is(value, -0) ? "0" : String(value);
    if (typeof value === "boolean") return String(value);
    if (value instanceof UserFunction) return "<function " + value.node.name + ">";
    if (value instanceof Builtin) return "<built-in " + value.name + ">";
    if (Array.isArray(value)) {
      if (seen.has(value)) return "[...]";
      if (depth > 50) throw new Error("This list is nested too deeply to display.");
      seen.add(value);
      const parts = [];
      let size = 2;
      for (const item of value) {
        const part = format(item, true, seen, depth + 1);
        size += part.length + 2;
        if (size > MAX_TEXT) throw new Error("This value is too large to display.");
        parts.push(part);
      }
      seen.delete(value);
      return "[" + parts.join(", ") + "]";
    }
    return String(value);
  }

  // Count the edits needed to turn one word into another, to suggest corrections.
  function distance(a, b) {
    a = Array.from(a);
    b = Array.from(b);
    let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(row[j - 1] + 1, previous[j] + 1,
          previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      previous = row;
    }
    return previous[b.length];
  }

  function suggest(name, candidates) {
    if (name.length > 40) return "";
    let best = null;
    let bestDistance = Infinity;
    for (const candidate of candidates) {
      if (candidate.length > 40) continue;
      const d = candidate.toLowerCase() === name.toLowerCase() ? 0 : distance(name.toLowerCase(), candidate.toLowerCase());
      if (d < bestDistance) { best = candidate; bestDistance = d; }
    }
    const allowed = name.length <= 3 ? 1 : 2;
    return best !== null && bestDistance <= allowed ? " Did you mean '" + best + "'?" : "";
  }

  class Interpreter {
    constructor(options = {}) {
      this.maxSteps = options.maxSteps ?? 200000;
      this.maxDepth = options.maxDepth ?? 100;
      this.timeLimit = options.timeLimit ?? 2000;
      this.started = Date.now();
      this.steps = 0;
      this.depth = 0;
      this.loopDepth = 0; // How many loops are running in the current function call.
      this.line = 1;
      this.output = [];
      this.outputSize = 0;
      this.random = options.random || Math.random;
      this.ask = options.ask || null;
      this.builtins = new Environment();
      this.globals = new Environment(this.builtins);
      this.addBuiltins();
    }

    tick(line) {
      this.line = line;
      this.steps++;
      if (this.steps > this.maxSteps) {
        fail(line, "I stopped the program because it took too many steps. Check for a loop that never ends.");
      }
      if ((this.steps & 1023) === 0 && this.timeLimit > 0 && Date.now() - this.started > this.timeLimit) {
        fail(line, "I stopped the program because it ran for too long. Check for a loop that never ends or a very large task.");
      }
    }

    show(value, line) {
      try {
        return format(value);
      } catch (error) {
        if (error instanceof RangeError) fail(line, "This value is nested too deeply to display.");
        fail(line, error.message);
      }
    }

    checkNumber(value, line) {
      if (!Number.isFinite(value)) fail(line, "The result is too big or is not a valid number.");
      return value;
    }

    needNumber(value, label, line) {
      if (typeof value !== "number") {
        fail(line, label + " needs a number, but got " + typeName(value) + ".");
      }
    }

    condition(value, line) {
      if (typeof value !== "boolean") {
        fail(line, "A condition must be true or false, but got " + typeName(value) + ". Try a comparison like x > 0.");
      }
      return value;
    }

    addBuiltins() {
      const define = (name, min, max, fn) => this.builtins.values.set(name, new Builtin(name, min, max, fn));

      define("length", 1, 1, ([value], line) => {
        if (Array.isArray(value)) return value.length;
        if (typeof value === "string") return Array.from(value).length;
        fail(line, "'length' needs a list or text, but got " + typeName(value) + ".");
      });

      define("push", 2, 2, ([list, value], line) => {
        if (!Array.isArray(list)) fail(line, "'push' needs a list as its first value, but got " + typeName(list) + ".");
        if (list.length >= MAX_LIST) fail(line, "This list is too big.");
        list.push(value);
        return null;
      });

      define("pop", 1, 1, ([list], line) => {
        if (!Array.isArray(list)) fail(line, "'pop' needs a list, but got " + typeName(list) + ".");
        if (list.length === 0) fail(line, "I can't remove an item because this list is empty.");
        return list.pop();
      });

      // The smallest and largest values are both possible: random(1, 6) rolls a die.
      define("random", 2, 2, ([min, max], line) => {
        if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max)) {
          fail(line, "'random' needs two whole numbers, for example random(1, 6).");
        }
        if (min > max) fail(line, "In 'random', the first number must not be bigger than the second.");
        const range = max - min + 1;
        if (!Number.isSafeInteger(range)) fail(line, "The range given to 'random' is too big.");
        return min + Math.floor(this.random() * range);
      });

      define("round", 1, 2, ([value, digits = 0], line) => {
        this.needNumber(value, "'round'", line);
        if (!Number.isInteger(digits) || digits < 0 || digits > 10) {
          fail(line, "The second value for 'round' must be a whole number from 0 to 10.");
        }
        const factor = 10 ** digits;
        if (!Number.isFinite(value * factor)) return value;
        // Round halves away from zero: round(-2.5) = -3.
        const rounded = Math.round(Math.abs(value) * factor) / factor;
        return rounded === 0 ? 0 : (value < 0 ? -rounded : rounded);
      });

      define("text", 1, 1, ([value], line) => this.show(value, line));

      define("number", 1, 1, ([value], line) => {
        if (typeof value === "number") return value;
        if (typeof value === "string") {
          const clean = value.trim();
          if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(clean)) {
            return this.checkNumber(Number(clean), line);
          }
          fail(line, "I can't turn " + JSON.stringify(value) + " into a number. Use digits and a decimal point, like \"3.5\".");
        }
        fail(line, "'number' needs text or a number, but got " + typeName(value) + ".");
      });

      const needText = (value, name, line) => {
        if (typeof value !== "string") fail(line, "'" + name + "' needs text, but got " + typeName(value) + ".");
      };
      const needListOrText = (value, name, line) => {
        if (!Array.isArray(value) && typeof value !== "string") {
          fail(line, "'" + name + "' needs a list or text, but got " + typeName(value) + ".");
        }
      };
      const letters = value => Array.from(value); // Keep emoji and other Unicode characters whole.

      define("uppercase", 1, 1, ([value], line) => {
        needText(value, "uppercase", line);
        const result = value.toUpperCase();
        if (result.length > MAX_TEXT) fail(line, "This text is too long.");
        return result;
      });

      define("lowercase", 1, 1, ([value], line) => {
        needText(value, "lowercase", line);
        return value.toLowerCase();
      });

      define("trim", 1, 1, ([value], line) => {
        needText(value, "trim", line);
        return value.trim();
      });

      // Without a separator, split on spaces (groups of spaces count as one).
      define("split", 1, 2, ([value, separator], line) => {
        needText(value, "split", line);
        let parts;
        if (separator === undefined) {
          const clean = value.trim();
          parts = clean === "" ? [] : clean.split(/\s+/u);
        } else {
          needText(separator, "split", line);
          parts = separator === "" ? letters(value) : value.split(separator);
        }
        if (parts.length > MAX_LIST) fail(line, "This list is too big.");
        return parts;
      });

      define("join", 1, 2, ([list, separator = ""], line) => {
        if (!Array.isArray(list)) fail(line, "'join' needs a list as its first value, but got " + typeName(list) + ".");
        needText(separator, "join", line);
        const parts = list.map(item => {
          if (Array.isArray(item) || item instanceof UserFunction || item instanceof Builtin) {
            fail(line, "'join' can only join numbers, text, true/false values and nothing, but the list contains " + typeName(item) + ".");
          }
          return this.show(item, line);
        });
        const size = parts.reduce((total, part) => total + part.length, 0) + separator.length * Math.max(0, parts.length - 1);
        if (size > MAX_TEXT) fail(line, "This text is too long.");
        return parts.join(separator);
      });

      define("replace", 3, 3, ([value, oldText, newText], line) => {
        needText(value, "replace", line);
        needText(oldText, "replace", line);
        needText(newText, "replace", line);
        if (oldText === "") fail(line, "'replace' needs some text to look for. The second value can't be empty text.");
        const count = value.split(oldText).length - 1;
        const size = value.length + count * (newText.length - oldText.length);
        if (size > MAX_TEXT) fail(line, "This text is too long.");
        return value.split(oldText).join(newText);
      });

      define("reverse", 1, 1, ([value], line) => {
        needListOrText(value, "reverse", line);
        if (typeof value === "string") return letters(value).reverse().join("");
        return value.slice().reverse();
      });

      define("sort", 1, 1, ([list], line) => {
        if (!Array.isArray(list)) fail(line, "'sort' needs a list, but got " + typeName(list) + ".");
        const allNumbers = list.every(item => typeof item === "number");
        const allText = list.every(item => typeof item === "string");
        if (!allNumbers && !allText) {
          fail(line, "'sort' can only sort a list of numbers or a list of text, but this list mixes different kinds of values.");
        }
        const copy = list.slice();
        if (allNumbers) copy.sort((a, b) => a - b);
        else copy.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
        return copy;
      });

      define("range", 2, 2, ([from, to], line) => {
        if (!Number.isSafeInteger(from) || !Number.isSafeInteger(to)) {
          fail(line, "'range' needs two whole numbers, for example range(1, 5).");
        }
        const size = Math.abs(to - from) + 1;
        if (size > MAX_LIST) fail(line, "This list is too big.");
        const step = from <= to ? 1 : -1;
        const result = [];
        for (let i = from; step > 0 ? i <= to : i >= to; i += step) result.push(i);
        return result;
      });

      const numbersIn = (list, name, line) => {
        if (!Array.isArray(list)) fail(line, "'" + name + "' needs a list, but got " + typeName(list) + ".");
        for (const item of list) {
          if (typeof item !== "number") {
            fail(line, "'" + name + "' needs a list of numbers, but the list contains " + typeName(item) + ".");
          }
        }
        return list;
      };

      define("sum", 1, 1, ([list], line) => {
        let total = 0;
        for (const item of numbersIn(list, "sum", line)) total += item;
        return this.checkNumber(total, line);
      });

      const extreme = (list, name, pick, line) => {
        if (!Array.isArray(list)) fail(line, "'" + name + "' needs a list, but got " + typeName(list) + ".");
        if (list.length === 0) fail(line, "'" + name + "' can't find a value because this list is empty.");
        const allNumbers = list.every(item => typeof item === "number");
        const allText = list.every(item => typeof item === "string");
        if (!allNumbers && !allText) {
          fail(line, "'" + name + "' needs a list of numbers or a list of text, but this list mixes different kinds of values.");
        }
        let best = list[0];
        for (const item of list) if (pick(item, best)) best = item;
        return best;
      };

      define("min", 1, 1, ([list], line) => extreme(list, "min", (item, best) => item < best, line));
      define("max", 1, 1, ([list], line) => extreme(list, "max", (item, best) => item > best, line));

      // slice(value, start, end): start is included, end is not. Positions start at 0.
      define("slice", 3, 3, ([value, start, end], line) => {
        needListOrText(value, "slice", line);
        if (!Number.isInteger(start) || !Number.isInteger(end)) {
          fail(line, "'slice' needs whole numbers for its start and end, for example slice(items, 0, 2).");
        }
        if (start < 0 || end < 0) fail(line, "'slice' needs positions that are 0 or bigger. The first position is 0.");
        const items = typeof value === "string" ? letters(value) : value;
        const from = Math.min(start, items.length);
        const to = Math.max(from, Math.min(end, items.length));
        const result = items.slice(from, to);
        return typeof value === "string" ? result.join("") : result;
      });


      define("ask", 0, 1, ([question = ""], line) => {
        if (!this.ask) fail(line, "'ask' needs an input method. Run this program in the playground to answer questions.");
        const q = this.show(question, line);
        const before = Date.now();
        let answer;
        try {
          answer = this.ask(q);
        } finally {
          // Time spent typing an answer does not count as running time.
          this.started += Date.now() - before;
        }
        return answer === null || answer === undefined ? null : String(answer);
      });
    }

    unknown(name, env, line, assignment = false) {
      const candidates = env.names();
      // Prefer close matches among the user's own variables and functions.
      const own = candidates.filter(candidate => !this.builtins.values.has(candidate));
      let hint = suggest(name, own);
      if (!hint && !assignment) {
        // When reading a name, a built-in function can also be suggested.
        hint = suggest(name, candidates.filter(candidate => this.builtins.values.has(candidate)));
      }
      fail(line, "I don't know the variable '" + name + "'." +
        (hint || " Create it first with 'let'."));
    }

    define(name, value, env, line) {
      if (this.builtins.values.has(name)) {
        fail(line, "'" + name + "' is a built-in function. Please choose another name.");
      }
      if (env.values.has(name)) {
        fail(line, "'" + name + "' already exists. To change it, write " + name + " = ... without 'let'.");
      }
      env.values.set(name, value);
    }

    executeBlock(body, env) {
      for (const node of body) this.execute(node, env);
    }

    // Run one round of a loop body. Returns false when 'stop' ends the loop.
    // 'skip' ends just this round. Both signals only affect the innermost loop.
    runLoopBody(body, env) {
      this.loopDepth++;
      try {
        this.executeBlock(body, env);
        return true;
      } catch (signal) {
        if (signal instanceof SkipSignal) return true;
        if (signal instanceof StopSignal) return false;
        throw signal;
      } finally {
        this.loopDepth--;
      }
    }

    execute(node, env) {
      this.tick(node.line);
      switch (node.type) {
        case "Let": {
          const value = this.evaluate(node.value, env);
          this.define(node.name, value, env, node.line);
          return;
        }
        case "Assign": {
          const value = this.evaluate(node.value, env);
          if (node.target.type === "Variable") {
            const name = node.target.name;
            const owner = env.find(name);
            if (!owner) this.unknown(name, env, node.line, true);
            if (owner === this.builtins) fail(node.line, "'" + name + "' is a built-in function and can't be changed.");
            owner.values.set(name, value);
          } else {
            const list = this.evaluate(node.target.object, env);
            const index = this.evaluate(node.target.index, env);
            if (typeof list === "string") fail(node.line, "Individual letters of text can't be changed. Create new text instead.");
            this.checkIndex(list, index, node.line);
            list[index] = value;
          }
          return;
        }
        case "Print": {
          const text = node.values.map(value => this.show(this.evaluate(value, env), node.line)).join(" ");
          this.outputSize += text.length + 1;
          if (this.output.length >= 2000 || this.outputSize > 200000) {
            fail(node.line, "I stopped the program because it printed too much output.");
          }
          this.output.push(text);
          return;
        }
        case "Expression":
          this.evaluate(node.expression, env);
          return;
        case "If":
          // Every block gets its own environment: variables created inside it
          // disappear at its end. This lets a loop create the same local variable each round.
          for (const branch of node.branches) {
            if (this.condition(this.evaluate(branch.condition, env), branch.condition.line)) {
              this.executeBlock(branch.body, new Environment(env));
              return;
            }
          }
          if (node.otherwise) this.executeBlock(node.otherwise, new Environment(env));
          return;
        case "While":
          while (this.condition(this.evaluate(node.condition, env), node.condition.line)) {
            this.tick(node.line);
            if (!this.runLoopBody(node.body, new Environment(env))) break;
          }
          return;
        case "Repeat": {
          const count = this.evaluate(node.count, env);
          if (!Number.isSafeInteger(count) || count < 0) {
            fail(node.line, "'repeat' needs a whole number that is 0 or bigger, like repeat 5 times.");
          }
          for (let i = 0; i < count; i++) {
            this.tick(node.line);
            if (!this.runLoopBody(node.body, new Environment(env))) break;
          }
          return;
        }
        case "For": {
          const start = this.evaluate(node.start, env);
          const stop = this.evaluate(node.stop, env);
          if (!Number.isSafeInteger(start) || !Number.isSafeInteger(stop)) {
            fail(node.line, "'for' needs whole numbers for its start and end, for example for i from 1 to 10.");
          }
          let step;
          if (node.step) {
            step = this.evaluate(node.step, env);
            if (!Number.isSafeInteger(step)) {
              fail(node.step.line, "'for' needs a whole number after 'by', for example for i from 0 to 10 by 2.");
            }
            if (step === 0) fail(node.step.line, "The step after 'by' can't be 0, because the loop would never move forward.");
          } else {
            // Without 'by', count up or down by 1, depending on the start and end.
            step = start <= stop ? 1 : -1;
          }
          // Both the starting number and the ending number are included.
          // If the step points away from the end, the loop does not run at all.
          for (let i = start; step > 0 ? i <= stop : i >= stop; i += step) {
            this.tick(node.line);
            const loopEnv = new Environment(env);
            loopEnv.values.set(node.name, i);
            if (!this.runLoopBody(node.body, loopEnv)) break;
          }
          return;
        }
        case "ForEach": {
          const items = this.evaluate(node.items, env);
          if (!Array.isArray(items) && typeof items !== "string") {
            fail(node.line, "'for each' needs a list or text, but got " + typeName(items) + ".");
          }
          // Go through a snapshot, so changing the list inside the loop doesn't confuse it.
          const values = typeof items === "string" ? Array.from(items) : items.slice();
          for (const value of values) {
            this.tick(node.line);
            const loopEnv = new Environment(env);
            loopEnv.values.set(node.name, value);
            if (!this.runLoopBody(node.body, loopEnv)) break;
          }
          return;
        }
        case "Stop":
        case "Skip": {
          const word = node.type === "Stop" ? "stop" : "skip";
          if (this.loopDepth === 0) fail(node.line, "'" + word + "' can only be used inside a loop.");
          throw node.type === "Stop" ? new StopSignal(node.line) : new SkipSignal(node.line);
        }
        case "Function":
          this.define(node.name, new UserFunction(node, env), env, node.line);
          return;
        case "Return":
          throw new ReturnSignal(this.evaluate(node.value, env));
        default:
          fail(node.line, "I don't know how to run this instruction.");
      }
    }

    checkIndex(object, index, line) {
      const isText = typeof object === "string";
      if (!Array.isArray(object) && !isText) {
        fail(line, "I can only use [ ] to get an item from a list or text, but got " + typeName(object) + ".");
      }
      if (!Number.isInteger(index)) {
        fail(line, "A position must be a whole number, but got " + this.show(index, line) + ".");
      }
      const chars = isText ? Array.from(object) : object;
      const kind = isText ? "text" : "list";
      if (chars.length === 0) fail(line, "This " + kind + " is empty, so there is no position " + index + ".");
      if (index < 0 || index >= chars.length) {
        fail(line, "There is no position " + index + " in this " + kind + ". The first position is 0 and the last is " + (chars.length - 1) + ".");
      }
      return chars;
    }

    contains(container, value, line) {
      if (typeof container === "string") {
        if (typeof value !== "string") {
          fail(line, "'contains' can only look for text inside text, but got " + typeName(value) + ".");
        }
        return container.includes(value);
      }
      if (Array.isArray(container)) {
        for (const item of container) {
          if (this.equal(item, value, line)) return true;
        }
        return false;
      }
      fail(line, "'contains' needs a list or text on its left, but got " + typeName(container) + ".");
    }

    equal(a, b, line, seen = new Map()) {
      this.tick(line);
      if (a === b) return true;
      if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
      // A list can contain itself; remember pairs already compared.
      if (seen.has(a) && seen.get(a).has(b)) return true;
      if (!seen.has(a)) seen.set(a, new Set());
      seen.get(a).add(b);
      for (let i = 0; i < a.length; i++) {
        if (!this.equal(a[i], b[i], line, seen)) return false;
      }
      return true;
    }

    evaluate(node, env) {
      this.tick(node.line);
      const line = node.line;
      switch (node.type) {
        case "Literal":
          return node.value;
        case "Variable": {
          const owner = env.find(node.name);
          if (!owner) this.unknown(node.name, env, line);
          return owner.values.get(node.name);
        }
        case "List":
          return node.elements.map(element => this.evaluate(element, env));
        case "Index": {
          const object = this.evaluate(node.object, env);
          const index = this.evaluate(node.index, env);
          return this.checkIndex(object, index, line)[index];
        }
        case "Unary": {
          const value = this.evaluate(node.operand, env);
          if (node.operator === "not") return !this.condition(value, line);
          this.needNumber(value, "The '" + node.operator + "' sign", line);
          return node.operator === "-" ? -value : value;
        }
        case "Logical": {
          const left = this.condition(this.evaluate(node.left, env), line);
          // Stop early when the answer is already known.
          if (node.operator === "and" && !left) return false;
          if (node.operator === "or" && left) return true;
          return this.condition(this.evaluate(node.right, env), line);
        }
        case "Binary": {
          const left = this.evaluate(node.left, env);
          const right = this.evaluate(node.right, env);
          return this.binary(node.operator, left, right, line);
        }
        case "Call": {
          const fn = this.evaluate(node.callee, env);
          const args = node.args.map(arg => this.evaluate(arg, env));
          return this.call(fn, args, line);
        }
        default:
          fail(line, "I don't know how to calculate this expression.");
      }
    }

    binary(op, left, right, line) {
      if (op === "==") return this.equal(left, right, line);
      if (op === "!=") return !this.equal(left, right, line);
      if (op === "contains") return this.contains(left, right, line);

      if (op === "+") {
        if (typeof left === "number" && typeof right === "number") {
          return this.checkNumber(left + right, line);
        }
        if (typeof left === "string" || typeof right === "string") {
          const joinable = v => v === null || ["string", "number", "boolean"].includes(typeof v);
          if (joinable(left) && joinable(right)) {
            const a = this.show(left, line);
            const b = this.show(right, line);
            if (a.length + b.length > MAX_TEXT) fail(line, "This text is too long.");
            return a + b;
          }
          fail(line, "I can't join " + typeName(left) + " and " + typeName(right) + ". Use text(...) to turn a value into text first.");
        }
        if (Array.isArray(left) && Array.isArray(right)) {
          if (left.length + right.length > MAX_LIST) fail(line, "This list is too big.");
          return left.concat(right);
        }
        fail(line, "I can't add " + typeName(left) + " and " + typeName(right) + ". Use two numbers, or add a value to text.");
      }

      if (["-", "*", "/", "%"].includes(op)) {
        if (typeof left !== "number" || typeof right !== "number") {
          fail(line, "'" + op + "' needs two numbers, but got " + typeName(left) + " and " + typeName(right) + ". Use number(...) to turn text into a number.");
        }
        if ((op === "/" || op === "%") && right === 0) {
          fail(line, op === "/" ? "I can't divide by zero." : "I can't calculate a remainder when dividing by zero.");
        }
        if (op === "-") return this.checkNumber(left - right, line);
        if (op === "*") return this.checkNumber(left * right, line);
        if (op === "/") return this.checkNumber(left / right, line);
        return this.checkNumber(left % right, line);
      }

      if (["<", "<=", ">", ">="].includes(op)) {
        const comparable = (typeof left === "number" && typeof right === "number") ||
          (typeof left === "string" && typeof right === "string");
        if (!comparable) {
          fail(line, "I can't compare " + typeName(left) + " and " + typeName(right) + " with '" + op + "'. Compare two numbers or two pieces of text.");
        }
        if (op === "<") return left < right;
        if (op === "<=") return left <= right;
        if (op === ">") return left > right;
        return left >= right;
      }
      fail(line, "I don't know the operator '" + op + "'.");
    }

    call(fn, args, line) {
      if (!(fn instanceof UserFunction) && !(fn instanceof Builtin)) {
        fail(line, "I can only call a function, but this is " + typeName(fn) + ".");
      }
      const name = fn instanceof UserFunction ? fn.node.name : fn.name;
      const min = fn instanceof UserFunction ? fn.node.params.length : fn.min;
      const max = fn instanceof UserFunction ? min : fn.max;
      if (args.length < min || args.length > max) {
        const expected = min === max ? String(min) : min + " to " + max;
        fail(line, "'" + name + "' needs " + expected + (max === 1 ? " value" : " values") + ", but got " + args.length + ".");
      }
      if (fn instanceof Builtin) return fn.fn(args, line);

      if (this.depth >= this.maxDepth) {
        fail(line, "Too many function calls are nested inside each other. Check that '" + name + "' eventually stops calling itself.");
      }
      const local = new Environment(fn.closure);
      fn.node.params.forEach((param, index) => local.values.set(param, args[index]));
      this.depth++;
      const outerLoops = this.loopDepth;
      this.loopDepth = 0; // 'stop' and 'skip' never jump out of a function.
      try {
        this.executeBlock(fn.node.body, local);
        return null; // A function without a return gives back nothing.
      } catch (signal) {
        if (signal instanceof ReturnSignal) return signal.value;
        throw signal;
      } finally {
        this.depth--;
        this.loopDepth = outerLoops;
      }
    }
  }

  // Public entry point. Language errors are returned as data, together with
  // any output that was printed before the error happened.
  function run(source, options = {}) {
    const interpreter = new Interpreter(options);
    try {
      // Read the entire program first, so typing mistakes are found before anything runs.
      const program = parse(source);
      interpreter.executeBlock(program.body, interpreter.globals);
      return { ok: true, output: interpreter.output, error: null, steps: interpreter.steps };
    } catch (error) {
      let known = error;
      if (error instanceof RangeError) {
        known = new LanguageError("This program is too complex or nested too deeply. Try splitting it into smaller parts.", interpreter.line);
      }
      if (!(known instanceof LanguageError)) throw error;
      return {
        ok: false,
        output: interpreter.output,
        error: { message: known.message, line: known.line, detail: known.detail },
        steps: interpreter.steps
      };
    }
  }

  const api = { LANGUAGE, lex, parse, run, LanguageError };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ProgrammingLanguage = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
