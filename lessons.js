/* The interactive course of the playground.
 * Every check really runs the learner's program; page lessons also press buttons.
 * check(source, run) returns true when the task is solved. run is the Lune interpreter.
 */
(function (root) {
  "use strict";

  // The source without texts and comments, so that a word inside them does not count.
  function bare(source) {
    return source.replace(/"(\\.|[^"\\\n])*"|'(\\.|[^'\\\n])*'|#[^\n]*/g, " ");
  }
  function memory() {
    const values = new Map();
    return {
      getItem: function (key) { return values.has(key) ? values.get(key) : null; },
      setItem: function (key, value) { values.set(key, String(value)); },
      removeItem: function (key) { values.delete(key); }
    };
  }
  function execute(run, source, storage) {
    return run(source, { maxSteps: 200000, timeLimit: 2000, storage: storage || memory(), ask: function () { return null; } });
  }
  function clean(line) { return String(line).trim().toLowerCase().replace(/[!.]+$/, ""); }
  function printed(result, expected) {
    return result.ok && result.output.length === expected.length &&
      expected.every(function (options, i) { return [].concat(options).indexOf(clean(result.output[i])) !== -1; });
  }
  // Runs the program with another value for a variable that the task has given.
  function withValue(run, source, name, value) {
    const pattern = new RegExp("let\\s+" + name + "\\s*=[^\\n#]*");
    if (!pattern.test(source)) return null;
    return execute(run, source.replace(pattern, function () { return "let " + name + " = " + value; }));
  }
  function elements(result, kind) {
    return result.page.elements.filter(function (element) { return element.kind === kind; });
  }
  // Everything a person can see, used to tell two situations apart.
  function visible(result) {
    return JSON.stringify([result.output, result.page.elements.map(function (element) {
      return [element.kind, element.text, element.label];
    })]);
  }
  // Fills the first field of a kind (if given), presses the first button and returns the result.
  function use(run, source, kind, value) {
    const start = execute(run, source);
    const button = start.ok && elements(start, "button")[0];
    if (!button) return null;
    if (kind) {
      const field = elements(start, kind)[0];
      if (!field) return null;
      start.setInput(field.id, value);
    }
    const after = start.click(button.id);
    return after.error ? null : after;
  }

  const lessons = [
    {
      id: "print",
      de: {
        title: "Etwas ausgeben",
        text: "Mit print zeigt dein Programm etwas an. Text steht immer in Anführungszeichen.",
        example: "print \"Guten Morgen!\"",
        task: "Gib genau diesen Satz aus: Hallo, Lune!",
        hint: "Schreibe print und dahinter den Satz in Anführungszeichen.",
        starter: "# Schreibe deine Zeile unter diesen Kommentar\n",
        solution: "print \"Hallo, Lune!\""
      },
      en: {
        title: "Printing something",
        text: "With print your program shows something. Text is always written in quotation marks.",
        example: "print \"Good morning!\"",
        task: "Print exactly this sentence: Hello, Lune!",
        hint: "Write print, followed by the sentence in quotation marks.",
        starter: "# Write your line below this comment\n",
        solution: "print \"Hello, Lune!\""
      },
      check: function (source, run) {
        return printed(execute(run, source), [["hello, lune", "hallo, lune"]]);
      }
    },
    {
      id: "variables",
      de: {
        title: "Variablen",
        text: "Eine Variable merkt sich einen Wert. let erstellt sie, += addiert etwas dazu.",
        example: "let coins = 3\ncoins += 2\nprint coins",
        task: "Erstelle die Variable points mit dem Wert 10, addiere 5 und gib points aus.",
        hint: "Drei Zeilen: let points = 10, dann points += 5, dann print points.",
        starter: "let points = 10\n# addiere 5 und gib points aus\n",
        solution: "let points = 10\npoints += 5\nprint points"
      },
      en: {
        title: "Variables",
        text: "A variable remembers a value. let creates it, += adds something to it.",
        example: "let coins = 3\ncoins += 2\nprint coins",
        task: "Create the variable points with the value 10, add 5 and print points.",
        hint: "Three lines: let points = 10, then points += 5, then print points.",
        starter: "let points = 10\n# add 5 and print points\n",
        solution: "let points = 10\npoints += 5\nprint points"
      },
      check: function (source, run) {
        return /\bprint\s+points\b/.test(bare(source)) && printed(execute(run, source), ["15"]);
      }
    },
    {
      id: "math",
      de: {
        title: "Rechnen",
        text: "Lune rechnet mit + - * / und %. Mit ^ rechnest du Potenzen: 2 ^ 3 ist 2 hoch 3.",
        example: "print 2 ^ 3\nprint (4 + 1) * 2",
        task: "Gib 2 hoch 10 aus. Benutze dafür ^.",
        hint: "Eine Zeile mit print, der Zahl 2, dem Zeichen ^ und der Zahl 10.",
        starter: "",
        solution: "print 2 ^ 10"
      },
      en: {
        title: "Calculating",
        text: "Lune calculates with + - * / and %. With ^ you calculate powers: 2 ^ 3 is 2 to the power of 3.",
        example: "print 2 ^ 3\nprint (4 + 1) * 2",
        task: "Print 2 to the power of 10. Use ^.",
        hint: "One line with print, the number 2, the symbol ^ and the number 10.",
        starter: "",
        solution: "print 2 ^ 10"
      },
      check: function (source, run) {
        return bare(source).indexOf("^") !== -1 && printed(execute(run, source), ["1024"]);
      }
    },
    {
      id: "insert",
      de: {
        title: "Werte im Text",
        text: "In geschweiften Klammern setzt du einen Wert mitten in einen Text ein.",
        example: "let pet = \"Momo\"\nprint \"Meine Katze heißt {pet}\"",
        task: "Gib aus: Sam ist 12 Jahre alt. Setze name und age mit { } ein.",
        hint: "print \"{name} ist ...\" und für das Alter {age}.",
        starter: "let name = \"Sam\"\nlet age = 12\n",
        solution: "let name = \"Sam\"\nlet age = 12\nprint \"{name} ist {age} Jahre alt\""
      },
      en: {
        title: "Values inside text",
        text: "Curly brackets insert a value into the middle of a text.",
        example: "let pet = \"Momo\"\nprint \"My cat is called {pet}\"",
        task: "Print: Sam is 12 years old. Insert name and age with { }.",
        hint: "print \"{name} is ...\" and {age} for the age.",
        starter: "let name = \"Sam\"\nlet age = 12\n",
        solution: "let name = \"Sam\"\nlet age = 12\nprint \"{name} is {age} years old\""
      },
      check: function (source, run) {
        return source.indexOf("{name}") !== -1 && source.indexOf("{age}") !== -1 &&
          printed(execute(run, source), [["sam is 12 years old", "sam ist 12 jahre alt"]]);
      }
    },
    {
      id: "if",
      de: {
        title: "Entscheiden",
        text: "Mit if läuft Code nur, wenn etwas stimmt. Mit else sagst du, was sonst passiert. Am Ende steht end.",
        example: "let age = 8\nif age >= 10 then\n  print \"groß\"\nelse\n  print \"klein\"\nend",
        task: "Gib warm aus, wenn temperature größer als 20 ist, sonst kalt.",
        hint: "if temperature > 20 then ... else ... end",
        starter: "let temperature = 25\n",
        solution: "let temperature = 25\nif temperature > 20 then\n  print \"warm\"\nelse\n  print \"kalt\"\nend"
      },
      en: {
        title: "Deciding",
        text: "With if, code only runs when something is true. With else you say what happens otherwise. It ends with end.",
        example: "let age = 8\nif age >= 10 then\n  print \"big\"\nelse\n  print \"small\"\nend",
        task: "Print warm when temperature is greater than 20, otherwise cold.",
        hint: "if temperature > 20 then ... else ... end",
        starter: "let temperature = 25\n",
        solution: "let temperature = 25\nif temperature > 20 then\n  print \"warm\"\nelse\n  print \"cold\"\nend"
      },
      check: function (source, run) {
        const hot = withValue(run, source, "temperature", 30);
        const cold = withValue(run, source, "temperature", 5);
        return !!hot && printed(hot, ["warm"]) && printed(cold, [["kalt", "cold"]]);
      }
    },
    {
      id: "loop",
      de: {
        title: "Wiederholen",
        text: "Eine for-Schleife zählt durch einen Bereich. 1..3 bedeutet 1, 2, 3.",
        example: "for number_of_day in 1..3\n  print \"Tag {number_of_day}\"\nend",
        task: "Gib mit einer for-Schleife die Zahlen 1 bis 5 aus, jede in einer Zeile.",
        hint: "for count in 1..5, darin print count, danach end.",
        starter: "",
        solution: "for count in 1..5\n  print count\nend"
      },
      en: {
        title: "Repeating",
        text: "A for loop counts through a range. 1..3 means 1, 2, 3.",
        example: "for day in 1..3\n  print \"Day {day}\"\nend",
        task: "Use a for loop to print the numbers 1 to 5, one per line.",
        hint: "for count in 1..5, inside it print count, then end.",
        starter: "",
        solution: "for count in 1..5\n  print count\nend"
      },
      check: function (source, run) {
        return /\bfor\b/.test(bare(source)) && printed(execute(run, source), ["1", "2", "3", "4", "5"]);
      }
    },
    {
      id: "list",
      de: {
        title: "Listen",
        text: "Eine Liste enthält mehrere Werte. push hängt etwas an, length zählt die Werte.",
        example: "let colors = [\"rot\", \"blau\"]\npush(colors, \"gelb\")\nprint colors",
        task: "Hänge mit push eine Kiwi an die Liste an und gib danach die Anzahl der Früchte aus.",
        hint: "push(fruits, \"Kiwi\") und danach print length(fruits).",
        starter: "let fruits = [\"Apfel\", \"Birne\", \"Banane\"]\n",
        solution: "let fruits = [\"Apfel\", \"Birne\", \"Banane\"]\npush(fruits, \"Kiwi\")\nprint length(fruits)"
      },
      en: {
        title: "Lists",
        text: "A list holds several values. push appends something, length counts the values.",
        example: "let colors = [\"red\", \"blue\"]\npush(colors, \"yellow\")\nprint colors",
        task: "Append a kiwi to the list with push, then print the number of fruits.",
        hint: "push(fruits, \"Kiwi\") and then print length(fruits).",
        starter: "let fruits = [\"Apple\", \"Pear\", \"Banana\"]\n",
        solution: "let fruits = [\"Apple\", \"Pear\", \"Banana\"]\npush(fruits, \"Kiwi\")\nprint length(fruits)"
      },
      check: function (source, run) {
        return /\bpush\s*\(/.test(bare(source)) && /\blength\s*\(/.test(bare(source)) && printed(execute(run, source), ["4"]);
      }
    },
    {
      id: "function",
      de: {
        title: "Eigene Funktionen",
        text: "Eine Funktion ist ein Befehl, den du selbst erfindest. return gibt das Ergebnis zurück.",
        example: "function add(first, second)\n  return first + second\nend\nprint add(2, 3)",
        task: "Schreibe die Funktion double, die eine Zahl verdoppelt. Gib double(21) aus.",
        hint: "function double(value), darin return value * 2, dann end.",
        starter: "function double(value)\n  # gib das Doppelte zurück\nend\n",
        solution: "function double(value)\n  return value * 2\nend\nprint double(21)"
      },
      en: {
        title: "Your own functions",
        text: "A function is a command that you invent yourself. return gives the result back.",
        example: "function add(first, second)\n  return first + second\nend\nprint add(2, 3)",
        task: "Write the function double, which doubles a number. Print double(21).",
        hint: "function double(value), inside it return value * 2, then end.",
        starter: "function double(value)\n  # return twice the value\nend\n",
        solution: "function double(value)\n  return value * 2\nend\nprint double(21)"
      },
      check: function (source, run) {
        if (!printed(execute(run, source), ["42"])) return false;
        const other = execute(run, source + "\nprint double(7)");
        return other.ok && other.output[other.output.length - 1] === "14";
      }
    },
    {
      id: "match",
      de: {
        title: "Auswählen mit match",
        text: "match vergleicht einen Wert mit mehreren Möglichkeiten. Jede beginnt mit when.",
        example: "let animal = \"Hund\"\nmatch animal\n  when \"Hund\" then\n    print \"wuff\"\n  when \"Katze\" then\n    print \"miau\"\nend",
        task: "Bei color gleich green gib los aus, bei red gib stopp aus.",
        hint: "match color, dann when \"green\" then und when \"red\" then, am Ende end.",
        starter: "let color = \"green\"\n",
        solution: "let color = \"green\"\nmatch color\n  when \"green\" then\n    print \"los\"\n  when \"red\" then\n    print \"stopp\"\nend"
      },
      en: {
        title: "Choosing with match",
        text: "match compares one value with several possibilities. Each one begins with when.",
        example: "let animal = \"dog\"\nmatch animal\n  when \"dog\" then\n    print \"woof\"\n  when \"cat\" then\n    print \"meow\"\nend",
        task: "When color is green print go, when it is red print stop.",
        hint: "match color, then when \"green\" then and when \"red\" then, and end at the end.",
        starter: "let color = \"green\"\n",
        solution: "let color = \"green\"\nmatch color\n  when \"green\" then\n    print \"go\"\n  when \"red\" then\n    print \"stop\"\nend"
      },
      check: function (source, run) {
        const green = withValue(run, source, "color", "\"green\"");
        const red = withValue(run, source, "color", "\"red\"");
        return /\bmatch\b/.test(bare(source)) && !!green && printed(green, [["los", "go"]]) && printed(red, [["stopp", "stop"]]);
      }
    },
    {
      id: "button",
      de: {
        title: "Deine erste Seite",
        text: "heading macht eine Überschrift. button macht einen Knopf, der beim Klicken eine Funktion ausführt.",
        example: "function wave()\n  paragraph(\"Winke, winke!\")\nend\nheading(\"Hallo\")\nbutton(\"Winken\", wave)",
        task: "Baue eine Seite mit Überschrift und Knopf. Ein Klick auf den Knopf soll einen Absatz hinzufügen.",
        hint: "Erst die Funktion mit paragraph(...), dann heading(...) und button(\"...\", name_der_funktion).",
        starter: "function show_message()\n  # füge hier einen Absatz hinzu\nend\n",
        solution: "function show_message()\n  paragraph(\"Geschafft!\")\nend\nheading(\"Meine Seite\")\nbutton(\"Klick mich\", show_message)"
      },
      en: {
        title: "Your first page",
        text: "heading makes a headline. button makes a button that runs a function when clicked.",
        example: "function wave()\n  paragraph(\"Wave, wave!\")\nend\nheading(\"Hello\")\nbutton(\"Wave\", wave)",
        task: "Build a page with a heading and a button. Clicking the button should add a paragraph.",
        hint: "First the function with paragraph(...), then heading(...) and button(\"...\", name_of_function).",
        starter: "function show_message()\n  # add a paragraph here\nend\n",
        solution: "function show_message()\n  paragraph(\"You did it!\")\nend\nheading(\"My page\")\nbutton(\"Click me\", show_message)"
      },
      check: function (source, run) {
        const start = execute(run, source);
        if (!start.ok || !elements(start, "heading").length) return false;
        const before = elements(start, "paragraph").length;
        const after = use(run, source);
        return !!after && elements(after, "paragraph").length > before;
      }
    },
    {
      id: "input",
      de: {
        title: "Textfelder",
        text: "input zeigt ein Textfeld. value_of liest, was darin steht.",
        example: "let city = input(\"Stadt\")\nfunction show_city()\n  paragraph(value_of(city))\nend\nbutton(\"Zeigen\", show_city)",
        task: "Frage nach dem Namen und begrüße die Person mit ihrem Namen, wenn sie den Knopf drückt.",
        hint: "In der Funktion: paragraph(\"Hallo, {value_of(name_field)}!\")",
        starter: "let name_field = input(\"Dein Name\")\n",
        solution: "let name_field = input(\"Dein Name\")\nfunction greet()\n  paragraph(\"Hallo, {value_of(name_field)}!\")\nend\nbutton(\"Begrüßen\", greet)"
      },
      en: {
        title: "Text fields",
        text: "input shows a text field. value_of reads what is in it.",
        example: "let city = input(\"City\")\nfunction show_city()\n  paragraph(value_of(city))\nend\nbutton(\"Show\", show_city)",
        task: "Ask for the name and greet the person by name when they press the button.",
        hint: "In the function: paragraph(\"Hello, {value_of(name_field)}!\")",
        starter: "let name_field = input(\"Your name\")\n",
        solution: "let name_field = input(\"Your name\")\nfunction greet()\n  paragraph(\"Hello, {value_of(name_field)}!\")\nend\nbutton(\"Greet\", greet)"
      },
      check: function (source, run) {
        return ["Mia", "Tom"].every(function (person) {
          const after = use(run, source, "input", person);
          return !!after && visible(after).indexOf(person) !== -1;
        });
      }
    },
    {
      id: "checkbox",
      de: {
        title: "Kontrollkästchen",
        text: "checkbox zeigt ein Kästchen zum Anhaken. value_of gibt dann true oder false zurück.",
        example: "let dark = checkbox(\"Dunkel\")\nfunction show_choice()\n  print value_of(dark)\nend\nbutton(\"Prüfen\", show_choice)",
        task: "Drückt man den Knopf, soll mit Haken etwas anderes erscheinen als ohne Haken.",
        hint: "In der Funktion: if value_of(agree) then ... else ... end",
        starter: "let agree = checkbox(\"Ich mag Programmieren\")\n",
        solution: "let agree = checkbox(\"Ich mag Programmieren\")\nfunction answer()\n  if value_of(agree) then\n    paragraph(\"Super!\")\n  else\n    paragraph(\"Vielleicht bald.\")\n  end\nend\nbutton(\"Fertig\", answer)"
      },
      en: {
        title: "Checkboxes",
        text: "checkbox shows a box to tick. value_of then returns true or false.",
        example: "let dark = checkbox(\"Dark\")\nfunction show_choice()\n  print value_of(dark)\nend\nbutton(\"Check\", show_choice)",
        task: "When the button is pressed, something different should appear with and without the tick.",
        hint: "In the function: if value_of(agree) then ... else ... end",
        starter: "let agree = checkbox(\"I like programming\")\n",
        solution: "let agree = checkbox(\"I like programming\")\nfunction answer()\n  if value_of(agree) then\n    paragraph(\"Great!\")\n  else\n    paragraph(\"Maybe soon.\")\n  end\nend\nbutton(\"Done\", answer)"
      },
      check: function (source, run) {
        const ticked = use(run, source, "checkbox", true);
        const empty = use(run, source, "checkbox", false);
        return !!ticked && !!empty && visible(ticked) !== visible(empty);
      }
    },
    {
      id: "remember",
      de: {
        title: "Werte merken",
        text: "remember speichert einen Wert, recall holt ihn beim nächsten Start wieder. Ist noch nichts da, kommt nothing.",
        example: "remember(\"color\", \"blau\")\nprint recall(\"color\")",
        task: "Zähle die Starts: Beim ersten Start gib 1 aus, beim zweiten 2, und so weiter.",
        hint: "let visits = recall(\"visits\"), bei nothing auf 0 setzen, 1 addieren, mit remember speichern, ausgeben.",
        starter: "let visits = recall(\"visits\")\nif visits == nothing then\n  visits = 0\nend\n",
        solution: "let visits = recall(\"visits\")\nif visits == nothing then\n  visits = 0\nend\nvisits += 1\nremember(\"visits\", visits)\nprint visits"
      },
      en: {
        title: "Remembering values",
        text: "remember saves a value, recall brings it back at the next start. If there is nothing yet, you get nothing.",
        example: "remember(\"color\", \"blue\")\nprint recall(\"color\")",
        task: "Count the starts: print 1 at the first start, 2 at the second, and so on.",
        hint: "let visits = recall(\"visits\"), set 0 if it is nothing, add 1, save with remember, print.",
        starter: "let visits = recall(\"visits\")\nif visits == nothing then\n  visits = 0\nend\n",
        solution: "let visits = recall(\"visits\")\nif visits == nothing then\n  visits = 0\nend\nvisits += 1\nremember(\"visits\", visits)\nprint visits"
      },
      check: function (source, run) {
        const store = memory();
        return ["1", "2", "3"].every(function (expected) {
          return printed(execute(run, source, store), [expected]);
        });
      }
    },
    {
      id: "project",
      de: {
        title: "Abschluss: dein Quiz",
        text: "Jetzt setzt du alles zusammen: Textfeld, Knopf und Entscheidung.",
        example: "",
        task: "Frage „Was ist 6 * 7?“ in einem Textfeld. Bei 42 soll der Knopf etwas anderes zeigen als bei einer falschen Antwort.",
        hint: "value_of gibt Text zurück. Vergleiche also mit \"42\" in Anführungszeichen.",
        starter: "heading(\"Quiz\")\n",
        solution: "heading(\"Quiz\")\nlet answer = input(\"Was ist 6 * 7?\")\nfunction check_answer()\n  if value_of(answer) == \"42\" then\n    paragraph(\"Richtig!\")\n  else\n    paragraph(\"Versuche es noch einmal.\")\n  end\nend\nbutton(\"Prüfen\", check_answer)"
      },
      en: {
        title: "Finale: your quiz",
        text: "Now you put it all together: text field, button and decision.",
        example: "",
        task: "Ask \"What is 6 * 7?\" in a text field. For 42 the button should show something different than for a wrong answer.",
        hint: "value_of returns text. So compare with \"42\" in quotation marks.",
        starter: "heading(\"Quiz\")\n",
        solution: "heading(\"Quiz\")\nlet answer = input(\"What is 6 * 7?\")\nfunction check_answer()\n  if value_of(answer) == \"42\" then\n    paragraph(\"Correct!\")\n  else\n    paragraph(\"Try again.\")\n  end\nend\nbutton(\"Check\", check_answer)"
      },
      check: function (source, run) {
        const right = use(run, source, "input", "42");
        const wrong = use(run, source, "input", "7");
        const other = use(run, source, "input", "41");
        return !!right && !!wrong && !!other && visible(right) !== visible(wrong) && visible(wrong) === visible(other);
      }
    }
  ];

  if (typeof module !== "undefined" && module.exports) module.exports = lessons;
  else root.LanguageLessons = lessons;
})(typeof globalThis !== "undefined" ? globalThis : this);
