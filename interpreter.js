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
    "repeat", "times", "for", "in", "by", "function", "return",
    "true", "false", "nothing", "and", "or", "not",
    "stop", "skip"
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

  function lex(source, firstLine = 1) {
    const tokens = [];
    const chars = Array.from(source); // Keep emoji and other Unicode characters whole.
    let i = 0;
    let line = firstLine;
    let column = 1;
    let open = 0; // Inside ( ), [ ] or { }, line breaks do not end a statement.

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
        if (peek() === "." && peek(1) !== ".") { // "1..3" is a range, not a decimal number.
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
      // Inside text, {expression} inserts the value of an expression (string interpolation).
      // {{ and }} stand for a single literal brace.
      const quoteEnds = new Map([
        ['"', ['"']], ["'", ["'"]], ["“", ["”"]], ["„", ["“", "”"]]
      ]);
      if (quoteEnds.has(c)) {
        advance();
        const ends = quoteEnds.get(c);
        let value = "";
        let closed = false;
        let parts = null; // Set as soon as the text contains an interpolation.
        const addText = text => {
          value += text;
          if (parts) {
            const last = parts[parts.length - 1];
            if (last && last.kind === "text") last.value += text;
            else parts.push({ kind: "text", value: text });
          }
        };
        while (i < chars.length) {
          const ch = peek();
          if (ch === "\n") break;
          if (ch === "{") {
            advance();
            if (peek() === "{") { advance(); addText("{"); continue; }
            // Read the expression up to the matching }, keeping nested { } and text together.
            const exprLine = line;
            let expr = "";
            let depth = 0;
            let done = false;
            while (i < chars.length && peek() !== "\n") {
              const e = peek();
              if (e === "}" && depth === 0) { advance(); done = true; break; }
              if (quoteEnds.has(e)) {
                const innerEnds = quoteEnds.get(e);
                expr += advance();
                while (i < chars.length && peek() !== "\n") {
                  const s = advance();
                  expr += s;
                  if (s === "\\" && i < chars.length && peek() !== "\n") { expr += advance(); continue; }
                  if (innerEnds.includes(s)) break;
                }
                continue;
              }
              if (e === "{") depth++;
              if (e === "}") depth--;
              expr += advance();
            }
            if (!done) {
              if (peek() === "\n" || i >= chars.length) {
                // Maybe the text simply forgot its closing quote.
                let j = i;
                while (j < chars.length && chars[j] !== "\n") j++;
                const rest = chars.slice(i, j);
                if (!rest.some(x => ends.includes(x))) break;
              }
              fail(exprLine, "This { in text is missing its closing '}'. To show a single '{', write '{{'.");
            }
            if (expr.trim() === "") fail(exprLine, "The { } in this text is empty. Put a value or a calculation inside, like \"Hi {name}\".");
            if (!parts) {
              parts = [];
              if (value !== "") parts.push({ kind: "text", value });
            }
            parts.push({ kind: "expr", source: expr, line: exprLine });
            continue;
          }
          advance();
          if (ends.includes(ch)) { closed = true; break; }
          if (ch === "}") {
            if (peek() === "}") { advance(); addText("}"); continue; }
            addText("}");
            continue;
          }
          if (ch === "\\") {
            if (i >= chars.length || peek() === "\n") break;
            const escaped = advance();
            const escapes = new Map([
              ["n", "\n"], ["t", "\t"], ["\\", "\\"], ['"', '"'], ["'", "'"]
            ]);
            if (!escapes.has(escaped)) {
              fail(startLine, "I don't understand the escape sequence '\\" + escaped + "' inside text. Use \\n for a new line.");
            }
            addText(escapes.get(escaped));
          } else {
            addText(ch);
          }
        }
        if (!closed) fail(startLine, "This text is missing its closing quote. Text must start and end on the same line.");
        emit("STRING", JSON.stringify(value), value);
        if (parts) tokens[tokens.length - 1].parts = parts;
        continue;
      }

      // Two-character operators must be checked before one-character operators.
      const pair = c + (peek(1) || "");
      const pairHints = new Map([
        ["**", "Multiplication uses '*'. For example: 3 * 3."],
        ["&&", "Use the word 'and' instead of '&&'."],
        ["||", "Use the word 'or' instead of '||'."],
        ["++", "Change a variable by writing, for example, score = score + 1."],
        ["--", "Use a single minus for subtraction, for example score = score - 1."]
      ]);
      if (pairHints.has(pair)) fail(startLine, pairHints.get(pair));
      if (["==", "!=", "<=", ">=", "+=", "-=", "*=", "/=", ".."].includes(pair)) {
        advance(); advance();
        emit("SYMBOL", pair, null);
        continue;
      }

      if ("+-*/%^<>=()[],{}.:".includes(c)) {
        advance();
        if (c === "(" || c === "[" || c === "{") open++;
        if ((c === ")" || c === "]" || c === "}") && open > 0) open--;
        emit("SYMBOL", c, null);
        continue;
      }

      const hints = new Map([
        ["}", "I didn't expect '}'. Records are written like { name: 'Sam' }."],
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
      this.directMatch = null;
      this.enclosingMatch = null;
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
        if (this.at("else")) fail(t.line, "This 'else' needs an 'if' or 'match' before it.");
        fail(t.line, "I didn't expect " + describe(t) + " here.");
      }
      return { type: "Program", body };
    }

    block(stopWords, opener, directMatch = null) {
      const previous = this.directMatch;
      this.directMatch = directMatch;
      try {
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
          if (directMatch && this.atMatchCase()) break;
          statements.push(this.statement());
        }
        return statements;
      } finally {
        this.directMatch = previous;
      }
    }

    atEndOfInstruction() {
      const t = this.peek();
      return t.type === "NEWLINE" || t.type === "EOF" || this.at("end") || this.at("else") ||
        (this.directMatch !== null && this.atMatchCase());
    }

    // 'match' and 'when' are special only at the start of a statement.
    // Existing variables and functions with these names keep working.
    isContextual(word) {
      const t = this.peek();
      if (t.type !== "NAME" || t.text !== word) return false;
      const next = this.peekAhead(1);
      const assignments = ["=", "+=", "-=", "*=", "/=", "."];
      if (next.type === "SYMBOL" && assignments.includes(next.text)) return false;
      if (next.type === "SYMBOL" && (next.text === "(" || next.text === "[")) {
        const saved = this.current;
        try {
          const expr = this.expression();
          if (["=", "+=", "-=", "*=", "/="].some(op => this.at(op)) &&
              (expr.type === "Variable" || expr.type === "Index" || expr.type === "Field")) {
            return false;
          }
          if (expr.type === "Call") {
            const after = this.peek();
            if (after.type === "NEWLINE" || after.type === "EOF" || this.at("end") || this.at("else")) {
              // match (1 + 1) can also be a selection if a case follows it.
              if (word === "match" && after.type === "NEWLINE") {
                while (this.peek().type === "NEWLINE") this.advance();
                if (this.isName(this.peek(), "when") && this.isContextual("when")) return true;
              }
              return false;
            }
            if (this.directMatch && this.isName(after, "when")) {
              const following = this.peekAhead(1);
              const followingAssign = following.type === "SYMBOL" && assignments.includes(following.text);
              if (!followingAssign) return false;
            }
          }
        } catch (error) {
          if (!(error instanceof LanguageError)) throw error;
        } finally {
          this.current = saved;
        }
      }
      return true;
    }

    atMatchCase() {
      return this.isContextual("when");
    }

    // At the beginning of print or return, 'when' is a value if it is a variable.
    atNoValue() {
      if (this.directMatch !== null && this.isName(this.peek(), "when")) {
        const t = this.peek();
        return t.type === "NEWLINE" || t.type === "EOF";
      }
      return this.atEndOfInstruction();
    }

    finishStatement() {
      if (this.atEndOfInstruction()) {
        if (this.peek().type === "NEWLINE") this.advance();
        return;
      }
      const t = this.peek();
      if (this.at("=")) fail(t.line, "I can't assign a value here. Put a variable name or a list position on the left, like score = 5.");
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
        if (!this.atNoValue()) {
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

      if (this.isContextual("match")) {
        this.advance();
        return this.matchStatement(t);
      }

      if (this.isContextual("when")) {
        if (this.enclosingMatch) {
          fail(line, "'when' can only start a case directly inside 'match'. Close the inner block with 'end' before starting another case.");
        }
        fail(line, "'when' can only be used inside 'match'. Start with a line like 'match color', then write 'when \"red\" then'.");
      }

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
        const first = this.peek();
        // v0.2 wrote "for each item in list". Now it is simply "for item in list".
        if (first.type === "NAME" && first.text === "each" && this.peekAhead(1).type === "NAME" &&
            this.peekAhead(2).type === "KEYWORD" && this.peekAhead(2).text === "in") {
          const item = this.peekAhead(1).text;
          fail(line, "'for each' was removed in Lune 0.3. Use: for " + item + " in ...");
        }
        const name = this.readName();
        if (this.peek().type === "NAME" && this.peek().text === "from") {
          const suggested = name.text; // repeat the name the user wrote, as in the spec hint "Use: for i in 1..10"
          fail(this.peek().line, "'for ... from ... to ...' was removed in Lune 0.3. Use: for " + suggested + " in 1..10");
        }
        this.expect("in", "Write a loop like this: for item in items");
        const iterable = this.expression();
        let step = null;
        if (this.match("by")) {
          this.skipNewlines();
          step = this.expression();
        }
        this.match("do"); // An optional 'do' after the header is allowed.
        const body = this.loopBlock(t);
        this.expect("end");
        return { type: "ForIn", name: name.text, iterable, step, body, line };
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
        const defaults = [];
        while (!this.at(")")) {
          const param = this.readName();
          if (params.includes(param.text)) fail(param.line, "The parameter '" + param.text + "' is used twice.");
          if (this.match("=")) {
            defaults.push(this.expression());
          } else {
            if (defaults.some(value => value !== null)) {
              fail(param.line, "The parameter '" + param.text + "' needs a default value too. Parameters without default values must come first, like function greet(name, greeting = 'Hi').");
            }
            defaults.push(null);
          }
          params.push(param.text);
          if (!this.match(",")) break;
        }
        this.expect(")");
        this.functionDepth++;
        const outerLoops = this.loopDepth;
        const outerMatch = this.enclosingMatch;
        this.loopDepth = 0; // A loop around the function definition does not count inside it.
        this.enclosingMatch = null;
        let body;
        try {
          body = this.block(["end"], t);
        } finally {
          this.functionDepth--;
          this.loopDepth = outerLoops;
          this.enclosingMatch = outerMatch;
        }
        this.expect("end");
        const fn = { type: "Function", name: name.text, params, body, line };
        if (defaults.some(value => value !== null)) fn.defaults = defaults;
        return fn;
      }

      if (this.match("return")) {
        if (this.functionDepth === 0) fail(line, "'return' only works inside a function.");
        let value = { type: "Literal", value: null, line };
        if (!this.atNoValue()) value = this.expression();
        this.finishStatement();
        return { type: "Return", value, line };
      }

      const expr = this.expression();
      const assignOps = ["=", "+=", "-=", "*=", "/="];
      const assignOp = assignOps.find(op => this.at(op));
      if (assignOp) {
        this.advance();
        if (expr.type !== "Variable" && expr.type !== "Index" && expr.type !== "Field") {
          fail(line, "I can't assign a value to this. Put a variable name, a list position or a record field on the left, like score = 5.");
        }
        this.skipNewlines();
        const value = this.expression();
        this.finishStatement();
        return { type: "Assign", target: expr, value, op: assignOp, line };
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

    matchStatement(opener) {
      const previousEnclosing = this.enclosingMatch;
      this.enclosingMatch = opener;
      try {
        return this.matchBody(opener);
      } finally {
        this.enclosingMatch = previousEnclosing;
      }
    }

    matchBody(opener) {
      const start = this.peek();
      if (start.type === "NEWLINE" || start.type === "EOF" || this.at("end") || this.at("else") || this.atMatchCase()) {
        fail(opener.line, "'match' needs a value to look at. Write it like this: match color");
      }
      // The header is not inside a branch yet.
      const previousDirect = this.directMatch;
      let subject;
      try {
        this.directMatch = null;
        subject = this.expression();
      } finally {
        this.directMatch = previousDirect;
      }

      const beforeFirst = token => fail(token.line,
        "Every instruction inside 'match' must belong to a case. Put this code after the first 'when ... then'.");
      const afterHeader = this.peek();
      if (this.at("then")) {
        fail(afterHeader.line, "'match' doesn't use 'then'. Write the value after 'match', like 'match color', and put 'then' after each 'when' case.");
      }
      if (!(afterHeader.type === "NEWLINE" || afterHeader.type === "EOF" || this.at("end") ||
            this.at("else") || this.atMatchCase())) {
        beforeFirst(afterHeader);
      }

      const cases = [];
      let otherwise = null;
      while (true) {
        this.skipNewlines();
        const t = this.peek();
        if (t.type === "EOF") {
          fail(opener.line, "This 'match' block is missing its closing 'end'.");
        }
        if (this.match("end")) break;

        if (this.atMatchCase()) {
          const whenToken = this.advance();
          const values = [];
          while (true) {
            const valueToken = this.peek();
            if (this.at("then") || valueToken.type === "NEWLINE" || valueToken.type === "EOF" ||
                this.at("end") || this.at("else") || this.at(",")) {
              fail(valueToken.line, values.length === 0
                ? "'when' needs at least one value. Write a case like this: when \"red\" then"
                : "'when' needs another value after the comma. Write several values like this: when \"green\", \"blue\" then");
            }
            values.push(this.expression());
            if (!this.match(",")) break;
            this.skipNewlines();
            // A trailing comma before 'then' is still missing a value.
          }
          if (!this.match("then")) {
            const found = this.peek();
            fail(found.line, "Every 'when' needs 'then' after its values, but I found " + describe(found) +
              ". Write a case like this: when \"red\", \"blue\" then");
          }
          const body = this.block(["else", "end"], opener, opener);
          cases.push({ values, body, line: whenToken.line });
          continue;
        }

        if (this.match("else")) {
          if (this.at("if")) {
            fail(t.line, "'else if' doesn't work inside 'match'. Add more 'when' cases before 'else'; 'else' must be last.");
          }
          otherwise = this.block(["else", "end"], opener, opener);
          const found = this.peek();
          if (this.at("else") || this.atMatchCase()) {
            fail(found.line, "'else' must be the last branch of a 'match'. Move every 'when' before 'else' and use only one 'else'.");
          }
          if (this.match("end")) break;
          fail(found.line, "I expected 'end' after the 'else' branch of 'match' but found " + describe(found) + ".");
        }

        if (cases.length === 0) beforeFirst(t);
        fail(t.line, "I didn't expect " + describe(t) + " here. Finish the 'match' with 'end'.");
      }
      return { type: "Match", subject, cases, otherwise, line: opener.line };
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

    isName(token, word) {
      return token.type === "NAME" && token.text === word;
    }

    // v0.2 word comparisons were removed. At operator position, give a migration hint.
    checkRemovedOperator() {
      const t = this.peek();
      if (this.isName(t, "contains")) {
        fail(t.line, "'contains' was removed in Lune 0.3. Use: value in list");
      }
      if (!this.isName(t, "is")) return;
      const next = this.peekAhead(1);
      const after = this.peekAhead(2);
      let phrase = "is";
      let symbol = "==";
      if (this.isWord(next, "not")) { phrase = "is not"; symbol = "!="; }
      else if (this.isName(next, "greater") && this.isName(after, "than")) { phrase = "is greater than"; symbol = ">"; }
      else if (this.isName(next, "less") && this.isName(after, "than")) { phrase = "is less than"; symbol = "<"; }
      else if (next.type === "NAME" && next.text === "at" && this.isName(after, "least")) { phrase = "is at least"; symbol = ">="; }
      else if (next.type === "NAME" && next.text === "at" && this.isName(after, "most")) { phrase = "is at most"; symbol = "<="; }
      fail(t.line, "'" + phrase + "' was removed in Lune 0.3. Use '" + symbol + "' instead.");
    }

    // ==, !=, in and not in share one precedence level.
    equality() {
      let left = this.comparison();
      while (true) {
        let op = null;
        if (this.at("==") || this.at("!=") || this.at("in")) {
          op = this.advance().text;
        } else if (this.at("not") && this.peekAhead(1).type === "KEYWORD" && this.peekAhead(1).text === "in") {
          this.advance();
          this.advance();
          op = "not in";
        } else {
          this.checkRemovedOperator();
          return left;
        }
        this.skipNewlines(); // A comparison may continue on the next line.
        const right = this.comparison();
        left = { type: "Binary", operator: op, left, right, line: left.line };
      }
    }

    comparison() {
      let left = this.range();
      while (["<", "<=", ">", ">="].some(op => this.at(op))) {
        const op = this.advance();
        this.skipNewlines();
        const right = this.range();
        left = { type: "Binary", operator: op.text, left, right, line: op.line };
      }
      if (!["==", "!=", "in"].some(op => this.at(op)) && !(this.at("not") && this.peekAhead(1).text === "in")) {
        this.checkRemovedOperator();
      }
      return left;
    }

    // a..b is an inclusive range of whole numbers.
    range() {
      const left = this.addition();
      if (!this.at("..")) return left;
      const op = this.advance();
      this.skipNewlines();
      const right = this.addition();
      if (this.at("..")) fail(this.peek().line, "A range can only have one '..'. Write it like this: 1..10");
      return { type: "Range", start: left, end: right, line: op.line };
    }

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
      return this.power();
    }

    // a ^ b raises a to the power b. It binds tighter than a minus sign in front
    // (-2 ^ 2 is -(2 ^ 2)) and groups to the right (2 ^ 3 ^ 2 is 2 ^ (3 ^ 2)).
    power() {
      const base = this.postfix();
      if (!this.at("^")) return base;
      const t = this.advance();
      this.skipNewlines();
      const exponent = this.nested(() => this.unary());
      return { type: "Binary", operator: "^", left: base, right: exponent, line: t.line };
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
        } else if (this.at(".")) {
          const t = this.advance();
          const field = this.peek();
          if (field.type !== "NAME" && field.type !== "KEYWORD") {
            fail(field.line, "I expected a field name after '.' but found " + describe(field) + ". Read a field like this: person.name");
          }
          this.advance();
          expr = { type: "Field", object: expr, name: field.text, line: t.line };
        } else {
          return expr;
        }
      }
    }

    // A record literal: { name: "Sam", "full name": "Sam Lee" }. Line breaks and a trailing comma are allowed.
    record(line) {
      const entries = [];
      const seenKeys = new Set();
      this.skipNewlines();
      while (!this.at("}")) {
        const keyToken = this.peek();
        let key;
        if (keyToken.type === "NAME" || keyToken.type === "KEYWORD") {
          key = { kind: "text", value: keyToken.text };
          this.advance();
        } else if (keyToken.type === "STRING") {
          this.advance();
          if (keyToken.parts) fail(keyToken.line, "A record key in quotes can't contain { }. Use plain text as the key.");
          key = { kind: "text", value: keyToken.value };
        } else {
          fail(keyToken.line, "I expected a field name but found " + describe(keyToken) + ". Write a record like this: { name: \"Sam\" }");
        }
        this.expect(":", "Write a record like this: { name: \"Sam\" }");
        this.skipNewlines();
        const value = this.expression();
        if (seenKeys.has(key.value)) fail(keyToken.line, "the record has the key '" + key.value + "' twice.");
        seenKeys.add(key.value);
        entries.push({ key: key.value, value });
        this.skipNewlines();
        if (!this.match(",")) break;
        this.skipNewlines();
      }
      this.expect("}", "Separate fields with commas.");
      return { type: "Record", entries, line };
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
      if (t.type === "NUMBER") {
        this.advance();
        return { type: "Literal", value: t.value, line };
      }
      if (t.type === "STRING") {
        this.advance();
        if (!t.parts) return { type: "Literal", value: t.value, line };
        // Text with {expressions}: parse each expression on its own.
        const parts = t.parts.map(part => {
          if (part.kind === "text") return { kind: "text", value: part.value };
          let tokens;
          try {
            tokens = lex(part.source, part.line);
          } catch (error) {
            if (error instanceof LanguageError) fail(line, "Inside the { } in this text: " + error.detail);
            throw error;
          }
          const inner = new Parser(tokens);
          inner.functionDepth = this.functionDepth;
          let expr;
          try {
            expr = inner.expression();
            if (inner.peek().type !== "EOF") {
              fail(line, "Inside the { } in this text: I didn't expect " + describe(inner.peek()) + " after the value.");
            }
          } catch (error) {
            if (error instanceof LanguageError) fail(line, "Inside the { } in this text: " + error.detail);
            throw error;
          }
          return { kind: "expr", expr };
        });
        return { type: "Interpolation", parts, line };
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
      if (this.match("{")) return this.record(line);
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

  // A record stores named fields, in the order they were added.
  class Record {
    constructor() {
      this.fields = new Map();
    }
  }

  // A handle for a field on the page: a text field from input(label),
  // or a checkbox from checkbox(label).
  class PageInput {
    constructor(id, label, kind = "text") {
      this.id = id;
      this.label = label;
      this.kind = kind;
      this.value = kind === "checkbox" ? false : "";
    }
  }

  // The default store for remember(), recall() and forget(). It lives only as
  // long as one run, so nothing is kept between runs unless the host passes its own.
  function memoryStorage() {
    const items = new Map();
    return {
      getItem: key => (items.has(key) ? items.get(key) : null),
      setItem: (key, text) => { items.set(key, text); },
      removeItem: key => { items.delete(key); }
    };
  }

  const MAX_SAVED = 100000; // characters for one saved value, after encoding

  // Turns a value into plain JSON data. Lists and records get a tag, so they can
  // be told apart when they are read back.
  function toSaved(value, line) {
    if (value === null || typeof value === "number" || typeof value === "string" || typeof value === "boolean") return value;
    if (Array.isArray(value)) return { list: value.map(item => toSaved(item, line)) };
    if (value instanceof Record) {
      const fields = [];
      for (const [key, item] of value.fields) fields.push([key, toSaved(item, line)]);
      return { record: fields };
    }
    fail(line, "'remember' can't save " + typeName(value) + ". Save only numbers, text, true or false, nothing, lists and records.");
  }

  function fromSaved(data, key, line) {
    if (data === null || typeof data !== "object") return data;
    const broken = () => fail(line, "The saved value '" + key + "' can't be read any more. Use forget(\"" + key + "\") to delete it.");
    if (Array.isArray(data.list)) return data.list.map(item => fromSaved(item, key, line));
    if (Array.isArray(data.record)) {
      const record = new Record();
      for (const entry of data.record) {
        if (!Array.isArray(entry) || typeof entry[0] !== "string") broken();
        record.fields.set(entry[0], fromSaved(entry[1], key, line));
      }
      return record;
    }
    return broken();
  }

  function typeName(value) {
    if (value === null) return "nothing";
    if (value instanceof PageInput) return value.kind === "checkbox" ? "a checkbox" : "an input field";
    if (Array.isArray(value)) return "a list";
    if (value instanceof Record) return "a record";
    if (value instanceof UserFunction || value instanceof Builtin) return "a function";
    if (typeof value === "string") return "text";
    if (typeof value === "number") return "a number";
    if (typeof value === "boolean") return "a true/false value";
    return "an unknown value";
  }

  const MAX_PAGE_ELEMENTS = 500;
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
    if (value instanceof PageInput) {
      const tag = value.kind === "checkbox" ? "checkbox" : "input";
      return nested ? "<" + tag + " " + JSON.stringify(value.label) + ">" : "<" + tag + " " + value.label + ">";
    }
    if (value instanceof Record) {
      if (seen.has(value)) return "{...}";
      if (depth > 50) throw new Error("This record is nested too deeply to display.");
      seen.add(value);
      const parts = [];
      let size = 2;
      for (const [key, item] of value.fields) {
        const shownKey = /^[\p{L}_][\p{L}\p{N}_]*$/u.test(key) ? key : JSON.stringify(key);
        const part = shownKey + ": " + format(item, true, seen, depth + 1);
        size += part.length + 2;
        if (size > MAX_TEXT) throw new Error("This value is too large to display.");
        parts.push(part);
      }
      seen.delete(value);
      return parts.length ? "{ " + parts.join(", ") + " }" : "{}";
    }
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
      this.storage = options.storage || memoryStorage();
      // The page is a plain list of elements, so it works in Node.js and can be tested.
      this.page = [];
      this.pageUsed = false;
      this.pageInputs = new Map(); // id -> PageInput, kept after clear_page so handles still work
      this.nextPageId = 1;
      this.maxPageElements = options.maxPageElements ?? MAX_PAGE_ELEMENTS;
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
        fail(line, "A condition must be true or false, but got " + typeName(value) + ". Try a comparison like score > 0.");
      }
      return value;
    }

    addBuiltins() {
      const define = (name, min, max, fn) => this.builtins.values.set(name, new Builtin(name, min, max, fn));

      define("length", 1, 1, ([value], line) => {
        if (Array.isArray(value)) return value.length;
        if (typeof value === "string") return Array.from(value).length;
        if (value instanceof Record) return value.fields.size;
        fail(line, "'length' needs a list, text or record, but got " + typeName(value) + ".");
      });

      const needRecord = (value, name, line) => {
        if (!(value instanceof Record)) fail(line, "'" + name + "' needs a record, but got " + typeName(value) + ".");
      };

      define("keys", 1, 1, ([value], line) => {
        needRecord(value, "keys", line);
        return [...value.fields.keys()];
      });

      define("values", 1, 1, ([value], line) => {
        needRecord(value, "values", line);
        return [...value.fields.values()];
      });

      define("remove", 2, 2, ([value, key], line) => {
        needRecord(value, "remove", line);
        if (typeof key !== "string") fail(line, "A field name must be text, but got " + typeName(key) + ".");
        if (!value.fields.has(key)) this.missingField(value, key, line);
        const removed = value.fields.get(key);
        value.fields.delete(key);
        return removed;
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
        const items = typeof value === "string" ? letters(value) : value;
        const boundary = position => {
          const counted = position < 0 ? items.length + position : position;
          return Math.max(0, Math.min(counted, items.length));
        };
        const from = boundary(start);
        const to = Math.max(from, boundary(end));
        const result = items.slice(from, to);
        return typeof value === "string" ? result.join("") : result;
      });


      const mathFunctions = { sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil };
      for (const name of Object.keys(mathFunctions)) {
        define(name, 1, 1, ([value], line) => {
          if (typeof value !== "number") {
            fail(line, "'" + name + "' needs a number, but got " + typeName(value) + ". Use number(...) to turn text into a number first.");
          }
          if (name === "sqrt" && value < 0) {
            fail(line, "'sqrt' can't calculate the square root of a negative number like " + value + ". Use 0 or a positive number.");
          }
          const result = mathFunctions[name](value);
          return result === 0 ? 0 : result;
        });
      }

      define("index_of", 2, 2, ([value, wanted], line) => {
        needListOrText(value, "index_of", line);
        if (Array.isArray(value)) {
          for (let position = 0; position < value.length; position++) {
            if (this.equal(value[position], wanted, line)) return position;
          }
          return -1;
        }
        if (typeof wanted !== "string") {
          fail(line, "'index_of' can only look for text inside text, but got " + typeName(wanted) + ".");
        }
        const found = value.indexOf(wanted);
        if (found === -1) return -1;
        return Array.from(value.slice(0, found)).length;
      });

      define("insert", 3, 3, ([list, position, value], line) => {
        if (!Array.isArray(list)) fail(line, "'insert' needs a list as its first value, but got " + typeName(list) + ". Text can't be changed this way.");
        if (!Number.isInteger(position)) {
          fail(line, "'insert' needs a whole number as the position, but got " + this.show(position, line) + ".");
        }
        const target = position < 0 ? list.length + position : position;
        if (target < 0 || target > list.length) {
          if (list.length === 0) fail(line, "'insert' can't use position " + position + " because this list is empty. Use position 0 or push(...).");
          fail(line, "'insert' can't use position " + position + ". This list has " + list.length + " items, so use a position from 0 to " + list.length + ", or from -1 to -" + list.length + " counting from the end.");
        }
        if (list.length >= MAX_LIST) fail(line, "This list is too big.");
        list.splice(target, 0, value);
        return null;
      });

      const needList = (list, name, line) => {
        if (!Array.isArray(list)) fail(line, "'" + name + "' needs a list, but got " + typeName(list) + ".");
      };

      define("shuffle", 1, 1, ([list], line) => {
        needList(list, "shuffle", line);
        const copy = list.slice();
        for (let position = copy.length - 1; position > 0; position--) {
          const other = Math.floor(this.random() * (position + 1));
          const saved = copy[position];
          copy[position] = copy[other];
          copy[other] = saved;
        }
        return copy;
      });

      define("pick", 1, 1, ([list], line) => {
        needList(list, "pick", line);
        if (list.length === 0) fail(line, "'pick' can't choose an item because this list is empty. Add an item with push(...) first.");
        return list[Math.floor(this.random() * list.length)];
      });

      define("type", 1, 1, ([value]) => {
        if (value === null) return "nothing";
        if (Array.isArray(value)) return "list";
        if (value instanceof Record) return "record";
        if (value instanceof UserFunction || value instanceof Builtin) return "function";
        if (value instanceof PageInput) return value.kind === "checkbox" ? "checkbox" : "input";
        if (typeof value === "string") return "text";
        if (typeof value === "number") return "number";
        if (typeof value === "boolean") return "boolean";
        return "unknown";
      });

      // Web pages: heading, paragraph, button, input, value_of, clear_page.
      const pageText = (value, line) => {
        const shown = this.show(value, line);
        if (shown.length > MAX_TEXT) fail(line, "This text is too long.");
        return shown;
      };
      const addElement = (element, line) => {
        if (this.page.length >= this.maxPageElements) {
          fail(line, "This page has too many elements. A page can have at most " + this.maxPageElements + " elements. Use clear_page() to start again.");
        }
        element.id = this.nextPageId++;
        this.page.push(element);
        this.pageUsed = true;
        return element;
      };

      define("heading", 1, 1, ([content], line) => {
        addElement({ kind: "heading", text: pageText(content, line) }, line);
        return null;
      });

      define("paragraph", 1, 1, ([content], line) => {
        addElement({ kind: "paragraph", text: pageText(content, line) }, line);
        return null;
      });

      define("button", 2, 2, ([label, action], line) => {
        if (!(action instanceof UserFunction) && !(action instanceof Builtin)) {
          fail(line, "'button' needs a function as its second value, but got " + typeName(action) + ". Write the name of a function without brackets, like button('Start', start_game).");
        }
        const required = action instanceof UserFunction
          ? (action.node.defaults ? action.node.defaults.filter(value => value === null).length : action.node.params.length)
          : action.min;
        if (required > 0) {
          const name = action instanceof UserFunction ? action.node.name : action.name;
          fail(line, "The function '" + name + "' for this button needs a value, but a click can't give it one. Use a function without required parameters.");
        }
        const element = addElement({ kind: "button", text: pageText(label, line), action, line }, line);
        return null;
      });

      define("input", 1, 1, ([label], line) => {
        const field = new PageInput(0, pageText(label, line));
        const element = addElement({ kind: "input", field }, line);
        field.id = element.id;
        this.pageInputs.set(field.id, field);
        return field;
      });

      define("checkbox", 1, 1, ([label], line) => {
        const field = new PageInput(0, pageText(label, line), "checkbox");
        const element = addElement({ kind: "checkbox", field }, line);
        field.id = element.id;
        this.pageInputs.set(field.id, field);
        return field;
      });

      // Saved values: remember(name, value), recall(name), forget(name).
      const savedName = (name, command, line) => {
        if (typeof name !== "string") {
          fail(line, "'" + command + "' needs a text name, like " + command + "('score'), but got " + typeName(name) + ".");
        }
        if (name === "") fail(line, "The name for '" + command + "' can't be empty.");
        return name;
      };
      const readStore = (name, line) => {
        let text;
        try {
          text = this.storage.getItem(name);
        } catch (error) {
          fail(line, "I couldn't read the saved values. The storage may not be available in this place.");
        }
        return text === null || text === undefined ? null : text;
      };

      define("remember", 2, 2, ([name, value], line) => {
        const key = savedName(name, "remember", line);
        const text = JSON.stringify(toSaved(value, line));
        if (text.length > MAX_SAVED) fail(line, "This value is too big to remember. Save a smaller value.");
        try {
          this.storage.setItem(key, text);
        } catch (error) {
          fail(line, "I couldn't save this value. The storage may be full. Use forget(...) to delete a value you no longer need.");
        }
        return null;
      });

      define("recall", 1, 1, ([name], line) => {
        const key = savedName(name, "recall", line);
        const text = readStore(key, line);
        if (text === null) return null;
        let data;
        try {
          data = JSON.parse(text);
        } catch (error) {
          fail(line, "The saved value '" + key + "' can't be read any more. Use forget(\"" + key + "\") to delete it.");
        }
        return fromSaved(data, key, line);
      });

      define("forget", 1, 1, ([name], line) => {
        const key = savedName(name, "forget", line);
        try {
          this.storage.removeItem(key);
        } catch (error) {
          fail(line, "I couldn't delete the saved value. The storage may not be available in this place.");
        }
        return null;
      });

      define("value_of", 1, 1, ([field], line) => {
        if (!(field instanceof PageInput)) {
          fail(line, "'value_of' needs an input field from input(...), but got " + typeName(field) + ". Save the field first, like let name_field = input('Your name').");
        }
        return field.value;
      });

      define("clear_page", 0, 0, ([], line) => {
        this.page = [];
        this.pageUsed = true;
        return null;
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
          const line = node.line;
          const target = node.target;
          const compound = node.op && node.op !== "=" ? node.op[0] : null;
          const combine = (old) => {
            const value = this.evaluate(node.value, env);
            return compound ? this.binary(compound, old, value, line) : value;
          };
          if (target.type === "Variable") {
            const name = target.name;
            const owner = env.find(name);
            if (!owner) this.unknown(name, env, line, true);
            if (owner === this.builtins) fail(line, "'" + name + "' is a built-in function and can't be changed.");
            owner.values.set(name, combine(owner.values.get(name)));
            return;
          }
          const object = this.evaluate(target.object, env);
          if (target.type === "Field") {
            if (!(object instanceof Record)) {
              fail(line, "I can only use '.' with a record, but this is " + typeName(object) + ".");
            }
            if (compound && !object.fields.has(target.name)) this.missingField(object, target.name, line);
            object.fields.set(target.name, combine(object.fields.get(target.name)));
            return;
          }
          const index = this.evaluate(target.index, env);
          if (typeof object === "string") fail(line, "Individual letters of text can't be changed. Create new text instead.");
          if (object instanceof Record) {
            if (typeof index !== "string") fail(line, "A field name must be text, but got " + typeName(index) + ".");
            if (compound && !object.fields.has(index)) this.missingField(object, index, line);
            object.fields.set(index, combine(object.fields.get(index)));
            return;
          }
          const position = this.checkIndex(object, index, line);
          object[position] = combine(object[position]);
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
        case "Match": {
          // Evaluate the subject once. Only the first matching branch runs.
          const subject = this.evaluate(node.subject, env);
          for (const branch of node.cases) {
            for (const value of branch.values) {
              if (this.equal(subject, this.evaluate(value, env), branch.line)) {
                this.executeBlock(branch.body, new Environment(env));
                return;
              }
            }
          }
          if (node.otherwise) this.executeBlock(node.otherwise, new Environment(env));
          return;
        }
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
        case "ForIn": {
          this.runForIn(node, env);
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

    // Run "for name in values", optionally with "by step".
    runForIn(node, env) {
      let step = null;
      if (node.step) {
        step = this.evaluate(node.step, env);
        if (!Number.isSafeInteger(step)) {
          fail(node.step.line, "'for' needs a whole number after 'by', for example for count in 0..10 by 2.");
        }
        if (step === 0) fail(node.step.line, "The step after 'by' can't be 0, because the loop would never move forward.");
      }
      const runValue = value => {
        this.tick(node.line);
        const loopEnv = new Environment(env);
        loopEnv.values.set(node.name, value);
        return this.runLoopBody(node.body, loopEnv);
      };

      // A range written directly in the loop is counted lazily, so huge ranges don't fill memory.
      if (node.iterable.type === "Range") {
        const start = this.evaluate(node.iterable.start, env);
        const stop = this.evaluate(node.iterable.end, env);
        if (!Number.isSafeInteger(start) || !Number.isSafeInteger(stop)) {
          fail(node.line, "A range needs whole numbers on both sides of '..', for example for count in 1..10.");
        }
        if (step === null) step = start <= stop ? 1 : -1;
        for (let value = start; step > 0 ? value <= stop : value >= stop; value += step) {
          if (!runValue(value)) break;
        }
        return;
      }

      const items = this.evaluate(node.iterable, env);
      let values;
      if (Array.isArray(items)) values = items.slice();
      else if (typeof items === "string") values = Array.from(items);
      else if (items instanceof Record) values = [...items.fields.keys()];
      else fail(node.line, "'for ... in' needs a list, text, record or range, but got " + typeName(items) + ".");
      // Go through a snapshot, so changing the list inside the loop doesn't confuse it.
      if (step === null) step = 1;
      if (step > 0) {
        for (let index = 0; index < values.length; index += step) {
          if (!runValue(values[index])) break;
        }
      } else {
        for (let index = values.length - 1; index >= 0; index += step) {
          if (!runValue(values[index])) break;
        }
      }
    }

    missingField(record, key, line) {
      const names = [...record.fields.keys()];
      const hint = suggest(key, names);
      fail(line, "This record has no field '" + key + "'." + (hint || (names.length ? " Its fields are: " + names.join(", ") + "." : " It has no fields yet.")));
    }

    // Returns the real position in the list or text. Negative positions count from the end: -1 is the last item.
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
      const position = index < 0 ? chars.length + index : index;
      if (position < 0 || position >= chars.length) {
        fail(line, "There is no position " + index + " in this " + kind + ". The first position is 0 and the last is " + (chars.length - 1) + " (or -1, counting from the end).");
      }
      return position;
    }

    // value in container: list membership, substring of text, or field name of a record.
    isIn(value, container, line) {
      if (typeof container === "string") {
        if (typeof value !== "string") {
          fail(line, "'in' can only look for text inside text, but got " + typeName(value) + ".");
        }
        return container.includes(value);
      }
      if (Array.isArray(container)) {
        for (const item of container) {
          if (this.equal(item, value, line)) return true;
        }
        return false;
      }
      if (container instanceof Record) {
        if (typeof value !== "string") {
          fail(line, "'in' can only look for a field name (text) in a record, but got " + typeName(value) + ".");
        }
        return container.fields.has(value);
      }
      fail(line, "'in' needs a list, text or record on its right, but got " + typeName(container) + ".");
    }

    equal(a, b, line, seen = new Map()) {
      this.tick(line);
      if (a === b) return true;
      if (a instanceof Record && b instanceof Record) {
        if (a.fields.size !== b.fields.size) return false;
        if (seen.has(a) && seen.get(a).has(b)) return true;
        if (!seen.has(a)) seen.set(a, new Set());
        seen.get(a).add(b);
        for (const [key, item] of a.fields) {
          if (!b.fields.has(key) || !this.equal(item, b.fields.get(key), line, seen)) return false;
        }
        return true;
      }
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
        case "Record": {
          const record = new Record();
          for (const entry of node.entries) record.fields.set(entry.key, this.evaluate(entry.value, env));
          return record;
        }
        case "Field": {
          const object = this.evaluate(node.object, env);
          if (!(object instanceof Record)) {
            fail(line, "I can only use '.' to read a field of a record, but this is " + typeName(object) + ".");
          }
          if (!object.fields.has(node.name)) this.missingField(object, node.name, line);
          return object.fields.get(node.name);
        }
        case "Range": {
          const start = this.evaluate(node.start, env);
          const stop = this.evaluate(node.end, env);
          if (!Number.isSafeInteger(start) || !Number.isSafeInteger(stop)) {
            fail(line, "A range needs whole numbers on both sides of '..', for example 1..10.");
          }
          const size = Math.abs(stop - start) + 1;
          if (size > MAX_LIST) fail(line, "This list is too big.");
          const step = start <= stop ? 1 : -1;
          const result = [];
          for (let value = start; step > 0 ? value <= stop : value >= stop; value += step) result.push(value);
          return result;
        }
        case "Interpolation": {
          let result = "";
          for (const part of node.parts) {
            const piece = part.kind === "text" ? part.value : this.show(this.evaluate(part.expr, env), line);
            if (result.length + piece.length > MAX_TEXT) fail(line, "This text is too long.");
            result += piece;
          }
          return result;
        }
        case "Index": {
          const object = this.evaluate(node.object, env);
          const index = this.evaluate(node.index, env);
          if (object instanceof Record) {
            if (typeof index !== "string") fail(line, "A field name must be text, but got " + typeName(index) + ".");
            if (!object.fields.has(index)) this.missingField(object, index, line);
            return object.fields.get(index);
          }
          return object instanceof Record ? null : (typeof object === "string" ? Array.from(object) : object)[this.checkIndex(object, index, line)];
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
      if (op === "in" || op === "not in") {
        const found = this.isIn(left, right, line);
        return op === "in" ? found : !found;
      }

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

      if (op === "^") {
        if (typeof left !== "number" || typeof right !== "number") {
          fail(line, "'^' needs two numbers, but got " + typeName(left) + " and " + typeName(right) + ". Use number(...) to turn text into a number.");
        }
        if (left === 0 && right < 0) fail(line, "I can't raise 0 to a negative power, because that would divide by zero.");
        return this.checkNumber(Math.pow(left, right), line);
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
      const required = fn instanceof UserFunction
        ? (fn.node.defaults ? fn.node.defaults.filter(value => value === null).length : fn.node.params.length)
        : fn.min;
      const min = required;
      const max = fn instanceof UserFunction ? fn.node.params.length : fn.max;
      if (args.length < min || args.length > max) {
        const expected = min === max ? String(min) : min + " to " + max;
        fail(line, "'" + name + "' needs " + expected + (max === 1 && min === max ? " value" : " values") + ", but got " + args.length + ".");
      }
      if (fn instanceof Builtin) return fn.fn(args, line);

      if (this.depth >= this.maxDepth) {
        fail(line, "Too many function calls are nested inside each other. Check that '" + name + "' eventually stops calling itself.");
      }
      const local = new Environment(fn.closure);
      this.depth++;
      const outerLoops = this.loopDepth;
      this.loopDepth = 0; // 'stop' and 'skip' never jump out of a function.
      try {
        fn.node.params.forEach((param, index) => {
          const value = index < args.length ? args[index] : this.evaluate(fn.node.defaults[index], local);
          local.values.set(param, value);
        });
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
  function pageSnapshot(interpreter) {
    return {
      used: interpreter.pageUsed,
      elements: interpreter.page.map(element => {
        if (element.kind === "input" || element.kind === "checkbox") {
          return { id: element.id, kind: element.kind, label: element.field.label, value: element.field.value };
        }
        return { id: element.id, kind: element.kind, text: element.text };
      })
    };
  }

  function errorData(error, interpreter) {
    let known = error;
    if (error instanceof RangeError) {
      known = new LanguageError("This program is too complex or nested too deeply. Try splitting it into smaller parts.", interpreter.line);
    }
    if (!(known instanceof LanguageError)) throw error;
    return { message: known.message, line: known.line, detail: known.detail };
  }

  // Runs a button's function with a fresh step and time budget.
  // Output printed by the handler is appended to the program's output.
  function clickButton(interpreter, id) {
    const element = interpreter.page.find(item => item.kind === "button" && item.id === id);
    const before = interpreter.output.length;
    let error = null;
    if (!element) {
      error = { message: "This button is not on the page any more.", line: null, detail: "This button is not on the page any more." };
    } else {
      interpreter.steps = 0;
      interpreter.started = Date.now();
      interpreter.depth = 0;
      try {
        interpreter.call(element.action, [], element.line);
      } catch (caught) {
        error = errorData(caught, interpreter);
      }
    }
    return {
      ok: error === null,
      output: interpreter.output.slice(before),
      error,
      steps: interpreter.steps,
      page: pageSnapshot(interpreter)
    };
  }

  function setInputValue(interpreter, id, value) {
    const field = interpreter.pageInputs.get(id);
    if (!field) return false;
    if (field.kind === "checkbox") {
      field.value = value === true || value === "true";
    } else {
      field.value = value === null || value === undefined ? "" : String(value);
    }
    return true;
  }

  function run(source, options = {}) {
    const interpreter = new Interpreter(options);
    const finish = (ok, error) => ({
      ok,
      output: interpreter.output,
      error,
      steps: interpreter.steps,
      page: pageSnapshot(interpreter),
      // Call a button on the page by its id. Returns { ok, output, error, steps, page },
      // where output holds only the lines printed by this click.
      click: id => clickButton(interpreter, id),
      // Store what the user typed into an input field, so value_of can read it.
      setInput: (id, value) => setInputValue(interpreter, id, value)
    });
    try {
      // Read the entire program first, so typing mistakes are found before anything runs.
      const program = parse(source);
      interpreter.executeBlock(program.body, interpreter.globals);
      return finish(true, null);
    } catch (error) {
      return finish(false, errorData(error, interpreter));
    }
  }

  const api = { LANGUAGE, lex, parse, run, LanguageError };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ProgrammingLanguage = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
