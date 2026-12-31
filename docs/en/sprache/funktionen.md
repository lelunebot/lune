# Functions

With a function you give several commands a name and can use them several times.

## Creating and calling a function

```lune
function greet(name)
  return "Hello, " + name
end

print greet("Sam")
print greet("Alex")
```

Output:

```text
Hello, Sam
Hello, Alex
```

- `function` creates the function. It is followed by its name and the parameters in round brackets.
- `name` is a **parameter**: a placeholder for the value you give the function.
- `greet("Sam")` calls the function.
- `return` gives back a result and ends the function immediately.
- `end` closes the function.

The function must have been created before Lune calls it. Therefore it is best to write a function before you call it.

## No parameters or several parameters

Separate several parameters with commas. Each parameter needs its own name. When calling, you must pass exactly as many values as the function has parameters.

```lune
function hello()
  print "Hello!"
end

function add(first, second)
  return first + second
end

hello()
print add(2, 3)
```

Output:

```text
Hello!
5
```

If a function does not need a value, you still write the brackets.

## Default values for parameters

A parameter can get a default value. For this, write `=` and a value after the name of the parameter. If you give no value for it when calling, Lune uses the default value.

```lune
function greet(name = "friend")
  return "Hello, " + name + "!"
end

print greet()
print greet("Sam")
```

Output:

```text
Hello, friend!
Hello, Sam!
```

Parameters without a default value always come first. The default value is calculated again at each call, and only when it is needed. It can use earlier parameters:

```lune
function add_bonus(score, bonus = 10, total = score + bonus)
  print score, bonus, total
end

add_bonus(5)
add_bonus(5, 20)
```

Output:

```text
5 10 15
5 20 25
```

If a parameter without a default value comes after a parameter with a default value, Lune reports an error:

```lune-error
function greet(greeting = "Hello", name)
  print greeting, name
end
```

Error:

```text
Line 1: The parameter 'name' needs a default value too. Parameters without default values must come first, like function greet(name, greeting = 'Hi').
```

A missing value that is needed when calling also gives an error:

```lune-error
function greet(name, greeting = "Hello")
  print greeting, name
end

greet()
```

Error:

```text
Line 5: 'greet' needs 1 to 2 values, but got 0.
```

## Functions without a return value

A function without `return`, or with a `return` without a value, gives back `nothing`. `return` may only stand inside a function.

```lune
function check(age)
  if age < 0 then
    print "Invalid age"
    return
  end
  print "Age:", age
end

check(20)
check(-1)
let result = check(30)
print result
```

Output:

```text
Age: 20
Invalid age
Age: 30
nothing
```

## Functions and outer variables

A function can read and change variables that exist where the function was created. Variables created with `let` inside the function, and its parameters, are visible only inside the function.

```lune
let visits = 0

function visit()
  let step = 1
  visits = visits + step
end

visit()
visit()
print visits
```

Output:

```text
2
```

## Recursion

A function may also call itself. This is called **recursion**:

```lune
function countdown(start)
  if start == 0 then
    print "Go!"
    return
  end
  print start
  countdown(start - 1)
end

countdown(3)
```

Output:

```text
3
2
1
Go!
```

It is important that the function eventually stops calling itself. At most 100 calls of your own functions can be nested inside each other at the same time.

## Functions as values

You can store a function in a variable, pass it to another function or return it.

```lune
function double(value)
  return value * 2
end

function apply(action, value)
  return action(value)
end

print apply(double, 6)
print double
```

Output:

```text
12
<function double>
```

For advanced users: a function remembers the variables of the scope in which it was created.

```lune
function make_counter()
  let count = 0
  function next()
    count = count + 1
    return count
  end
  return next
end

let counter = make_counter()
print counter()
print counter()
```

Output:

```text
1
2
```

[Back to the overview](../README.md)
