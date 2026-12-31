/* Example programs shown in the playground. */
(function (root) {
  "use strict";
  const examples = [
    {
      name: "1. Hallo Welt",
      code: [
        '# Dein erstes Programm',
        'let name = "__LANGUAGE_NAME__"',
        'print "Hello, world!"',
        'print "My language is called " + name'
      ]
    },
    {
      name: "2. Zählen und Würfeln",
      code: [
        'let count = 0',
        '',
        'while count < 3 do',
        '  count = count + 1',
        '  print "Count:", count',
        'end',
        '',
        'repeat 2 times',
        '  let dice = random(1, 6)',
        '  print "You rolled", dice',
        'end',
        '',
        'let number_to_round = 3.7',
        'print "Rounded:", round(number_to_round)'
      ]
    },
    {
      name: "3. FizzBuzz",
      code: [
        '# % ist der Rest einer Division',
        'for current in 1..15',
        '  if current % 15 == 0 then',
        '    print "FizzBuzz"',
        '  else if current % 3 == 0 then',
        '    print "Fizz"',
        '  else if current % 5 == 0 then',
        '    print "Buzz"',
        '  else',
        '    print current',
        '  end',
        'end'
      ]
    },
    {
      name: "4. Funktionen",
      code: [
        'function greet(name)',
        '  return "Hello, " + name + "!"',
        'end',
        '',
        'function factorial(value)',
        '  if value <= 1 then',
        '    return 1',
        '  end',
        '  return value * factorial(value - 1)',
        'end',
        '',
        'print greet("Alex")',
        'print "5 factorial =", factorial(5)'
      ]
    },
    {
      name: "5. Einkaufsliste",
      code: [
        'let shopping = ["Apples", "Bread", "Milk"]',
        'push(shopping, "Chocolate")',
        '',
        'for position in 0..length(shopping) - 1',
        '  print position + 1, shopping[position]',
        'end',
        '',
        'shopping[1] = "Rolls"',
        'let removed = pop(shopping)',
        'print "Removed:", removed',
        'print shopping'
      ]
    },
    {
      name: "6. Zahlen raten",
      code: [
        'let secret = random(1, 10)',
        'let found = false',
        'let tries = 0',
        '',
        'while not found and tries < 3 do',
        '  let answer = ask("Guess a number from 1 to 10:")',
        '  if answer == nothing then',
        '    tries = 3',
        '  else',
        '    tries = tries + 1',
        '    let guess = number(answer)',
        '    if guess == secret then',
        '      print "Correct!"',
        '      found = true',
        '    else if guess < secret then',
        '      print "Too small!"',
        '    else',
        '      print "Too big!"',
        '    end',
        '  end',
        'end',
        '',
        'if not found then',
        '  print "The number was", secret',
        'end'
      ]
    },
    {
      name: "7. Ausgaben zusammenrechnen",
      code: [
        'let prices = [2.50, 4.25, 3.10]',
        'let total = 0',
        '',
        'for price in prices',
        '  total += price',
        'end',
        '',
        'let budget = 10',
        'print "Total:", text(round(total, 2)) + " EUR"',
        '',
        'if total <= budget then',
        '  print "You have", round(budget - total, 2), "EUR left"',
        'else',
        '  print "Over budget!"',
        'end'
      ]
    },
    {
      name: "8. Countdown und Überspringen",
      code: [
        '# "stop" leaves a loop, "skip" jumps to the next round',
        'for count in 5..1',
        '  print count',
        'end',
        'print "Go!"',
        '',
        'for count in 0..10 by 2',
        '  if count == 4 then skip end',
        '  if count == 8 then stop end',
        '  print count',
        'end'
      ]
    },
    {
      name: "9. Für jedes Element",
      code: [
        'let fruits = ["apple", "pear", "plum"]',
        '',
        'for fruit in fruits do',
        '  if fruit in fruits and fruit != "pear" then',
        '    print uppercase(fruit), "has", length(fruit), "letters"',
        '  end',
        'end',
        '',
        'for letter in "Lune"',
        '  print letter',
        'end'
      ]
    },
    {
      name: "10. Vergleiche",
      code: [
        'let age = 12',
        'let name = "Sam"',
        '',
        'if age >= 12 and name != "" then',
        '  print name, "is old enough"',
        'end',
        '',
        'if age < 18 then',
        '  print "But still younger than 18"',
        'end',
        '',
        'let guests = ["Sam", "Alex"]',
        'if "Alex" in guests then',
        '  print "Alex is on the list"',
        'end'
      ]
    },
    {
      name: "11. Text und Listen",
      code: [
        'let sentence = "  lune is fun to learn  "',
        'let words = split(trim(sentence), " ")',
        'print words',
        'print join(words, "-"), join(reverse(words), " ")',
        'print replace(sentence, "fun", "easy")',
        '',
        'let numbers = [4, 1, 7, 3]',
        'print sort(numbers), reverse(numbers)',
        'print "Sum:", sum(numbers), "Smallest:", min(numbers), "Biggest:", max(numbers)',
        'print range(1, 5), slice(numbers, 1, 3)'
      ]
    },
    {
      name: "12. Datensätze",
      code: [
        'let player = { name: "Sam", score: 0, "high score": 25 }',
        '',
        'player.score += 10',
        'player.level = 2',
        'print player',
        'print player.name, player["high score"]',
        '',
        'for field in player',
        '  print field, "=", player[field]',
        'end',
        '',
        'if "level" in player then',
        '  print "Level is set"',
        'end',
        'print keys(player), length(player)'
      ]
    },
    {
      name: "13. Text mit Werten",
      code: [
        'let name = "Alex"',
        'let points = 7',
        'let items = ["apple", "pear", "plum"]',
        '',
        'print "Hi {name}, you have {points} points."',
        'print "Next time you will have {points + 1} points."',
        'print "The last item is {items[-1]}."',
        'print "Curly brackets look like this: {{ }}"'
      ]
    },
    {
      name: "14. Quiz und Würfel",
      code: [
        "function show_answer(question, answer = \"not sure\")",
        "  print \"Answer type:\", type(answer)",
        "  print question.question, \"->\", answer",
        "end",
        "",
        "let questions = [",
        "  { question: \"What is the capital of France?\", answer: \"Paris\" },",
        "  { question: \"How many legs does a spider have?\", answer: 8 },",
        "  { question: \"Is the moon a planet?\", answer: false }",
        "]",
        "insert(questions, 0, { question: \"What is the square root of 81?\", answer: sqrt(81) })",
        "",
        "print \"Shuffled questions:\"",
        "for item in shuffle(questions)",
        "  print item.question",
        "end",
        "",
        "let chosen = pick(questions)",
        "show_answer(chosen)",
        "show_answer(chosen, chosen.answer)",
        "",
        "let rolls = []",
        "repeat 3 times",
        "  push(rolls, pick(1..6))",
        "end",
        "print \"Dice:\", rolls",
        "print \"Average rounded down:\", floor(sum(rolls) / length(rolls))",
      ]
    },
    {
      name: "15. Ampel mit match",
      code: [
        '# "match" looks at a value and "when" chooses a case',
        'let colors = ["red", "green", "yellow", "blue", "purple"]',
        '',
        'for color in colors',
        '  match color',
        '    when "red" then',
        '      print "{color}: Stop"',
        '    when "green", "blue" then',
        '      print "{color}: Go"',
        '    when "yellow" then',
        '      print "{color}: Wait"',
        '    else',
        '      print "{color}: Unknown color"',
        '  end',
        'end'
      ]
    },
    {
      name: "16. Profilseite",
      code: [
        '# A simple page with a heading and paragraphs',
        'let profile = { name: "Sam", hobby: "drawing", city: "Berlin" }',
        '',
        'heading("About {profile.name}")',
        'paragraph("Hi, I am {profile.name} from {profile.city}.")',
        'paragraph("My favourite hobby is {profile.hobby}.")',
        '',
        'heading("My favourite numbers")',
        'for lucky_number in [3, 7, 21]',
        '  paragraph(lucky_number)',
        'end'
      ]
    },
    {
      name: "17. Zähler mit Knöpfen",
      code: [
        '# An interactive page: the buttons change the page',
        'let count = 0',
        '',
        'function show_counter()',
        '  clear_page()',
        '  heading("Counter")',
        '  paragraph("You clicked {count} times.")',
        '  button("Add one", add_one)',
        '  button("Start again", start_again)',
        'end',
        '',
        'function add_one()',
        '  count += 1',
        '  show_counter()',
        'end',
        '',
        'function start_again()',
        '  count = 0',
        '  show_counter()',
        'end',
        '',
        'show_counter()'
      ]
    },
    {
      name: "18. Einen Fehler entdecken",
      code: [
        '# Ändere scor in score und starte erneut',
        'let score = 10',
        'print "You have points!"',
        'print scor'
      ]
    },
    {
      name: "19. Potenzen",
      code: [
        '# ^ raises a number to a power',
        'let side = 3',
        'print side ^ 2',
        'print 2 ^ 10',
        'print 2 ^ 3 ^ 2',
        'print -2 ^ 2'
      ]
    },
    {
      name: "20. Ein Zähler, der sich merkt",
      code: [
        '# remember saves a value, recall reads it back',
        'let visits = recall("visits")',
        'if visits == nothing then',
        '  visits = 0',
        'end',
        'visits += 1',
        'remember("visits", visits)',
        'print "This is visit number", visits'
      ]
    },
    {
      name: "21. Kontrollkästchen",
      code: [
        '# A checkbox on the page; value_of tells if it is ticked',
        'let news = checkbox("Send me news")',
        '',
        'function show_choice()',
        '  if value_of(news) then',
        '    print "Great, we will send you news."',
        '  else',
        '    print "No news for you."',
        '  end',
        'end',
        '',
        'button("Show my choice", show_choice)'
      ]
    },
    {
      name: "22. Quiz mit gemerktem Bestwert",
      code: [
        '# Drei Fragen. Das beste Ergebnis wird gemerkt, auch nach einem neuen Start.',
        'let best = recall("quiz best")',
        'if best == nothing then',
        '  best = 0',
        'end',
        '',
        'heading("Quiz")',
        'let capital_field = input("Hauptstadt von Frankreich?")',
        'let spider_field = input("Wie viele Beine hat eine Spinne?")',
        'let moon_box = checkbox("Der Mond ist ein Planet")',
        '',
        'function check_quiz()',
        '  let score = 0',
        '  if lowercase(trim(value_of(capital_field))) == "paris" then',
        '    score += 1',
        '  end',
        '  if trim(value_of(spider_field)) == "8" then',
        '    score += 1',
        '  end',
        '  if value_of(moon_box) == false then',
        '    score += 1',
        '  end',
        '  if score > best then',
        '    best = score',
        '    remember("quiz best", best)',
        '  end',
        '  print "Du hast {score} von 3 richtig. Dein bester Stand: {best}"',
        'end',
        '',
        'button("Auswerten", check_quiz)'
      ]
    },
    {
      name: "23. Zinsrechner",
      code: [
        '# Zinseszins: Das Geld wächst jedes Jahr um einen Prozentsatz',
        'let amount_field = input("Startbetrag in Euro")',
        'let years_field = input("Anzahl der Jahre")',
        '',
        'function calculate()',
        '  if value_of(amount_field) == "" or value_of(years_field) == "" then',
        '    print "Bitte fülle beide Felder aus."',
        '  else',
        '    let amount = number(value_of(amount_field))',
        '    let years = number(value_of(years_field))',
        '    let end_amount = amount * 1.05 ^ years',
        '    print "Nach {years} Jahren mit 5 Prozent: {round(end_amount, 2)} Euro"',
        '  end',
        'end',
        '',
        'button("Berechnen", calculate)'
      ]
    },
    {
      name: "24. Einkaufsliste",
      code: [
        '# Eine Liste, die auch nach einem neuen Start erhalten bleibt',
        'let items = recall("shopping list")',
        'if items == nothing then',
        '  items = []',
        'end',
        '',
        'let item_field = input("Was brauchst du?")',
        '',
        'function add_item()',
        '  let item = trim(value_of(item_field))',
        '  if item == "" then',
        '    print "Bitte schreibe etwas auf."',
        '  else',
        '    push(items, item)',
        '    remember("shopping list", items)',
        '    print "Auf die Liste gesetzt:", item',
        '  end',
        'end',
        '',
        'function show_list()',
        '  print "Einkaufsliste mit {length(items)} Einträgen:"',
        '  for item in items',
        '    print "- " + item',
        '  end',
        'end',
        '',
        'function clear_list()',
        '  items = []',
        '  forget("shopping list")',
        '  print "Die Liste ist leer."',
        'end',
        '',
        'button("Hinzufügen", add_item)',
        'button("Liste zeigen", show_list)',
        'button("Liste leeren", clear_list)'
      ]
    },
    {
      name: "25. Zahlen raten",
      code: [
        '# Das Programm denkt sich eine Zahl von 1 bis 20 aus',
        'let secret = random(1, 20)',
        'let tries = 0',
        'let guess_field = input("Deine Zahl von 1 bis 20")',
        '',
        'function guess()',
        '  if value_of(guess_field) == "" then',
        '    print "Schreibe zuerst eine Zahl."',
        '    return',
        '  end',
        '  let guess_number = number(value_of(guess_field))',
        '  tries += 1',
        '  if guess_number < secret then',
        '    print "Zu klein!"',
        '  else if guess_number > secret then',
        '    print "Zu groß!"',
        '  else',
        '    print "Richtig! Du hast {tries} Versuche gebraucht."',
        '  end',
        'end',
        '',
        'function new_number()',
        '  secret = random(1, 20)',
        '  tries = 0',
        '  print "Neue Zahl ausgedacht. Viel Glück!"',
        'end',
        '',
        'button("Raten", guess)',
        'button("Neue Zahl", new_number)'
      ]
    },
    {
      name: "26. Zufällige Karte",
      code: [
        '# Karten mischen. Die jetzige Karte bleibt angezeigt, bis du eine neue ziehst.',
        'let cards = shuffle(["Apfel", "Birne", "Kirsche", "Banane"])',
        'let current_card = pick(cards)',
        '',
        'function show_page()',
        '  clear_page()',
        '  heading("Karten")',
        '  paragraph("Deine jetzige Karte: {current_card}")',
        '  button("Neue Karte ziehen", draw_card)',
        'end',
        '',
        'function draw_card()',
        '  current_card = pick(cards)',
        '  show_page()',
        'end',
        '',
        'show_page()'
      ]
    },
    {
      name: "27. Packliste",
      code: [
        '# Eine Checkliste: Jeder Haken zählt, und das Ergebnis wird gemerkt',
        'let passport_box = checkbox("Reisepass")',
        'let charger_box = checkbox("Ladekabel")',
        'let water_box = checkbox("Wasserflasche")',
        '',
        'function save_list()',
        '  let packed = 0',
        '  if value_of(passport_box) then',
        '    packed += 1',
        '  end',
        '  if value_of(charger_box) then',
        '    packed += 1',
        '  end',
        '  if value_of(water_box) then',
        '    packed += 1',
        '  end',
        '  remember("packed count", packed)',
        '  print "{packed} von 3 Dingen sind eingepackt."',
        '  if packed == 3 then',
        '    print "Alles dabei, gute Reise!"',
        '  end',
        'end',
        '',
        'button("Speichern", save_list)'
      ]
    }
  ].map(example => ({ name: example.name, code: example.code.join("\n") }));

  if (typeof module !== "undefined" && module.exports) module.exports = examples;
  else root.LanguageExamples = examples;
})(typeof globalThis !== "undefined" ? globalThis : this);
