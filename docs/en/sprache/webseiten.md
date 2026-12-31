# Web pages

Since version 0.6, a Lune program can build a simple web page. There are seven ready-made functions for this. The page appears in the playground in the **Page** panel as soon as the program has put something on it.

| Function | What it does |
| --- | --- |
| `heading(content)` | Adds a heading |
| `paragraph(content)` | Adds a paragraph |
| `button(label, action)` | Adds a button that calls the function `action` when clicked |
| `input(label)` | Adds a text field with a label and returns it |
| `checkbox(label)` | Adds a checkbox with a label and returns it |
| `value_of(field)` | Returns the text that is currently in the text field |
| `clear_page()` | Removes everything from the page |

## A simple page

```lune
heading("About Sam")
paragraph("Hi, I am Sam from Berlin.")
paragraph("My favourite hobby is drawing.")
```

The elements appear on the page in the order in which the program adds them. Numbers and other values are converted to text as with `print`:

```lune
heading("Points")
paragraph(42)
```

`heading`, `paragraph`, `button` and `clear_page` return `nothing`.

## Buttons

A button calls a function when clicked. Write the **name of the function without brackets**, so that Lune passes the function itself to the button:

```lune
function say_hello()
  paragraph("Hello!")
end

button("Say hello", say_hello)
```

With `say_hello()` Lune would call the function immediately and give its result to the button. That is an error.

The function of a button may not have required parameters. Parameters with a default value are allowed. The function must already exist when `button` is called.

## Text fields

`input` shows a text field and returns it. Store the field in a variable. Later, `value_of` reads what was typed. `value_of` always returns text.

```lune
heading("Greeting")
let name_field = input("Your name")

function greet()
  let visitor = value_of(name_field)
  if visitor == "" then
    paragraph("Please type your name.")
  else
    paragraph("Hello, {visitor}!")
  end
end

button("Greet", greet)
```

To try this in the playground: tap **▶ Run**, type a name into the field and tap **Greet**.

What you type into a text field stays when a button redraws the page and the field stays on it. A newly created text field is empty.

## Checkboxes

`checkbox` shows a checkbox and returns it. Store it in a variable. `value_of` returns `true` if it is ticked, otherwise `false`.

```lune
let news = checkbox("Send me news")

function show_choice()
  if value_of(news) then
    print "Great, we will send you news."
  else
    print "No news for you."
  end
end

button("Show my choice", show_choice)
```

The message appears in the **Output** panel after you have clicked the button.

## Redrawing the page

Often a click should change the page. Then the function of the button clears the page with `clear_page()` and builds it again:

```lune
let count = 0

function show_counter()
  clear_page()
  heading("Counter")
  paragraph("You clicked {count} times.")
  button("Add one", add_one)
end

function add_one()
  count += 1
  show_counter()
end

show_counter()
```

`clear_page()` removes only the visible elements. A text field that you stored in a variable can still be read with `value_of` afterwards. So you can first read the text and then build the page again.

Here `show_counter` calls `add_one` only when clicking, that is, after `add_one` has been created. That is why it works even though `add_one` is further down.

## Good to know

- The page is not saved. After a new start it begins empty again.
- A page can have at most 500 elements at the same time. After that Lune reports an error.
- Each click may calculate as long as a whole program start. A loop that never ends is also stopped in the function of a button.
- If an error occurs in the function of a button, the playground shows it below the page, just like other errors with a line number.
- `print` still writes to the output, not to the page.
- Images, colours or your own HTML do not exist for pages yet.

## Names

The names `heading`, `paragraph`, `button`, `input`, `checkbox`, `value_of` and `clear_page` are names of built-in functions. You therefore cannot use them for your own variables. Choose, for example, `page_title`, `description`, `start_button` or `answer`.

A text field is a kind of value of its own. `type(field)` returns `"input"` for it, and `print` shows it as `<input label>`. A checkbox returns `"checkbox"` from `type`, and `print` shows it as `<checkbox label>`.

[Functions](funktionen.md) · [Built-in functions](eingebaute-funktionen.md) · [Back to the overview](../README.md)
