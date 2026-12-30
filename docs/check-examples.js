/* Runs every Lune code block in README.md and docs/ and checks shown output.
 * Usage: node docs/check-examples.js
 */
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const { run } = require(path.join(root, "interpreter.js"));

function markdownFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return markdownFiles(full);
    return entry.name.endsWith(".md") ? [full] : [];
  });
}

const files = [path.join(root, "README.md"), ...markdownFiles(path.join(root, "docs"))];
const fill = process.argv.includes("--fill");
let checked = 0;
let failed = 0;

for (const file of files) {
  let content = fs.readFileSync(file, "utf8");
  const pattern = /```(lune|lune-error)\n([\s\S]*?)```(?:\n\n?(Ausgabe|Output|Fehlermeldung|Error):\n\n(?:```text\n([\s\S]*?)```|(@@AUTO(?:_PRINT)?@@)))?/g;
  content = content.replace(pattern, (whole, kind, code, label, expected, placeholder, offset) => {
    checked++;
    const result = run(code, { random: () => 0.5, ask: () => "20" });
    const where = path.relative(root, file) + ":" + content.slice(0, offset).split("\n").length;
    const fail = message => {
      failed++;
      console.error("FAIL " + where + ": " + message + "\n" + code);
    };
    if (kind === "lune" && !result.ok) fail(result.error.message);
    if (kind === "lune-error" && result.ok) fail("Expected an error, but the program succeeded.");

    const isError = label === "Fehlermeldung" || label === "Error";
    const lines = isError ? (result.error ? [result.error.message] : []) : result.output.slice();
    if (!isError && !result.ok && kind === "lune-error" && result.error) lines.push(result.error.message);
    const actual = lines.join("\n") + "\n";

    if (placeholder) {
      if (!fill) {
        fail("Output placeholder is not filled.");
        return whole;
      }
      let rendered = "```text\n" + actual + "```";
      if (placeholder === "@@AUTO_PRINT@@") rendered += "\n\nDie vierte Ausgabe ist eine leere Zeile.";
      return whole.replace(placeholder, () => rendered);
    }
    if (label && expected !== actual) {
      fail("Shown " + label + " does not match.\nExpected:\n" + expected + "Actual:\n" + actual);
    }
    return whole;
  });
  if (fill) fs.writeFileSync(file, content);
}

// Check relative links between files.
for (const file of files) {
  const content = fs.readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");
  const links = [...content.matchAll(/\[[^\]]*\]\(([^)\s]+)\)|(?:src|href)="([^"]+)"/g)];
  for (const link of links) {
    const target = link[1] || link[2];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const local = path.resolve(path.dirname(file), decodeURIComponent(target.split("#")[0]));
    if (!fs.existsSync(local)) {
      failed++;
      console.error("FAIL " + path.relative(root, file) + ": broken link " + target);
    }
  }
}

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  for (const match of content.matchAll(/^```([^\n]*)/gm)) {
    if (!["", "lune", "lune-error", "text", "sh", "js"].includes(match[1])) {
      failed++;
      console.error("FAIL " + path.relative(root, file) + ": unknown code block type " + match[1]);
    }
  }
  if (/@@AUTO/.test(content)) {
    failed++;
    console.error("FAIL " + path.relative(root, file) + ": unfilled placeholder");
  }
}

console.log(checked + " documentation examples checked, " + failed + " failed.");
if (failed) process.exitCode = 1;
