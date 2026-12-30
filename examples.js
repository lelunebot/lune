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
        'for i from 1 to 15',
        '  if i % 15 == 0 then',
        '    print "FizzBuzz"',
        '  else if i % 3 == 0 then',
        '    print "Fizz"',
        '  else if i % 5 == 0 then',
        '    print "Buzz"',
        '  else',
        '    print i',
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
        'function factorial(n)',
        '  if n <= 1 then',
        '    return 1',
        '  end',
        '  return n * factorial(n - 1)',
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
        'for i from 0 to length(shopping) - 1',
        '  print i + 1, shopping[i]',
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
        'for i from 0 to length(prices) - 1',
        '  total = total + prices[i]',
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
        'for i from 5 to 1',
        '  print i',
        'end',
        'print "Go!"',
        '',
        'for i from 0 to 10 by 2',
        '  if i is 4 then skip end',
        '  if i is 8 then stop end',
        '  print i',
        'end'
      ]
    },
    {
      name: "9. Für jedes Element",
      code: [
        'let fruits = ["apple", "pear", "plum"]',
        '',
        'for each fruit in fruits do',
        '  if fruits contains fruit and fruit is not "pear" then',
        '    print uppercase(fruit), "has", length(fruit), "letters"',
        '  end',
        'end',
        '',
        'for each letter in "Lune"',
        '  print letter',
        'end'
      ]
    },
    {
      name: "10. Wörter vergleichen",
      code: [
        'let age = 12',
        'let name = "Sam"',
        '',
        'if age is at least 12 and name is not "" then',
        '  print name, "is old enough"',
        'end',
        '',
        'if age is less than 18 then',
        '  print "But still younger than 18"',
        'end',
        '',
        'let guests = ["Sam", "Alex"]',
        'if guests contains "Alex" then',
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
      name: "12. Einen Fehler entdecken",
      code: [
        '# Ändere scor in score und starte erneut',
        'let score = 10',
        'print "You have points!"',
        'print scor'
      ]
    }
  ].map(example => ({ name: example.name, code: example.code.join("\n") }));

  if (typeof module !== "undefined" && module.exports) module.exports = examples;
  else root.LanguageExamples = examples;
})(typeof globalThis !== "undefined" ? globalThis : this);
