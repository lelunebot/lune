/* Builds the playground pages and the guide.
 * To rename the language: edit LANGUAGE in interpreter.js, then run: node build.js
 */
const fs = require("fs");
const path = require("path");
const { LANGUAGE } = require("./interpreter.js");

const read = file => fs.readFileSync(path.join(__dirname, file), "utf8");
const write = (file, content) => fs.writeFileSync(path.join(__dirname, file), content);

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function render(template, escape) {
  return template
    .split("{{NAME}}").join(escape ? escapeHtml(LANGUAGE.name) : LANGUAGE.name)
    .split("{{EXT}}").join(escape ? escapeHtml(LANGUAGE.extension) : LANGUAGE.extension);
}

function build() {
  const template = render(read("src/playground.html"), true);
  const files = {
    "<!-- INTERPRETER -->": "interpreter.js",
    "<!-- EXAMPLES -->": "examples.js",
    "<!-- LESSONS -->": "lessons.js"
  };
  let linked = template;
  let standalone = template;
  for (const [marker, file] of Object.entries(files)) {
    if (!template.includes(marker)) throw new Error("Missing template marker: " + marker);
    linked = linked.replace(marker, () => '<script src="' + file + '"></script>');
    // Prevent source text from accidentally ending the HTML script element.
    const inline = read(file).replace(/<\/script/gi, "<\\/script");
    standalone = standalone.replace(marker, () => "<script>\n" + inline + "\n</script>");
  }
  const outputs = {
    "index.html": linked,
    "playground.html": standalone,
    "GUIDE.md": render(read("src/GUIDE.md"), false)
  };
  if (fs.existsSync(path.join(__dirname, "src/README.md"))) {
    outputs["README.md"] = render(read("src/README.md"), false);
  }
  return outputs;
}

if (require.main === module) {
  for (const [file, content] of Object.entries(build())) {
    write(file, content);
    console.log("Created " + file);
  }
}
module.exports = { build };
