# Calculating and comparing

## Calculating

| Symbol | Meaning |
| --- | --- |
| `+` | Add (or join [text](variablen-und-werte.md) or [lists](listen.md)) |
| `-` | Subtract, or write a negative number |
| `*` | Multiply |
| `/` | Divide |
| `%` | Remainder when dividing |
| `^` | Power: `2 ^ 3` is 8 |

```lune
print 8 + 2
print 8 - 2
print 8 * 2
print 7 / 2
print 8 % 3
print 2 + 3 * 4
print (2 + 3) * 4
print -7 % 3
```

Output:

```text
10
6
16
3.5
2
14
20
-1
```

Multiplication comes before addition and subtraction. With brackets you decide yourself what is calculated first.

`-`, `*`, `/` and `%` only work with numbers. You cannot divide by 0, not even with `%`. Calculate powers with `^`, see below.

Some decimal numbers are not stored exactly internally. This is the case in many programming languages. You can round the result with `round`:

```lune
print 0.1 + 0.2
print round(0.1 + 0.2, 2)
```

Output:

```text
0.30000000000000004
0.3
```

## Powers

`^` calculates a power: `2 ^ 10` is 2 to the power of 10, so 1024.

```lune
print 2 ^ 10
print 3 ^ 2 ^ 2
print -2 ^ 2
print 2 ^ -1
```

Output:

```text
1024
81
-4
0.5
```

- `^` binds more strongly than a minus sign in front of it. So `-2 ^ 2` is `-(2 ^ 2)`, which is `-4`. With brackets, `(-2) ^ 2` gives 4.
- Several `^` are calculated from right to left: `3 ^ 2 ^ 2` is `3 ^ 4`, which is 81.
- `^` only works with numbers. `0 ^ -1` is an error, because it would divide by 0.

## Changing values directly

With `+=`, `-=`, `*=` and `/=` you change a variable, starting from its previous value:

```lune
let score = 10
score += 5
print score
score -= 3
print score
score *= 2
print score
score /= 4
print score
```

Output:

```text
15
12
24
6
```

`score += 5` means the same as `score = score + 5`. This also works for list elements such as `items[0] += 1` and for fields of a record such as `person.score += 1`. For text, `+=` appends more text.

## Comparing

A comparison always gives `true` or `false`.

```lune
print 5 == 5
print 5 != 3
print 5 < 3
print 5 <= 5
print 5 > 3
print 5 >= 5
```

Output:

```text
true
true
false
true
true
true
```

| Way of writing | Meaning |
| --- | --- |
| `==` | equal |
| `!=` | not equal |
| `<` | less than |
| `<=` | less than or equal |
| `>` | greater than |
| `>=` | greater than or equal |

**One** equals sign `=` stores a value. **Two** equals signs `==` compare two values.

With `==` and `!=` you can compare any values. Two lists or two [records](records.md) are equal if they have the same content. Values of different kinds are not equal. The symbols `<`, `<=`, `>` and `>=` only compare two numbers or two texts.

```lune
print "Sam" == "Sam"
print "Sam" == "sam"
print 5 == "5"
print [1, 2] == [1, 2]
print "apple" < "banana"
```

Output:

```text
true
false
false
true
true
```

### Contained: in and not in

With `in` you check whether a value occurs in a list, whether a text contains a part of text, or whether a [record](records.md) has a key. `not in` is the opposite. The result is `true` or `false`.

```lune
let fruits = ["Apple", "Banana"]
print "Banana" in fruits
print "Pear" in fruits
print "Pear" not in fruits

print "light" in "Moonlight"
print "sun" in "Moonlight"

let person = { name: "Sam" }
print "name" in person
print "age" in person
```

Output:

```text
true
false
true
true
false
true
false
```

The value you search for comes **before** `in`. For lists, Lune compares the values the same way as with `==`. For text, `in` pays attention to upper and lower case.

Do not write comparisons as a chain such as `1 < value < 5`. Instead, join two separate comparisons with `and`.

## Combining conditions

- `and`: true if **both** sides are true.
- `or`: true if **at least one** side is true.
- `not`: turns true into false and false into true.

```lune
let age = 20
print age >= 18 and age < 30
print age < 10 or age > 18
print not (age == 20)
```

Output:

```text
true
true
false
```

These operators need real truth values. `1 and true` is therefore an error.

Lune does not check the right side any more if the result is already certain: with `and` this happens when the left side is `false`, with `or` when the left side is `true`.

```lune
let items = []
print length(items) > 0 and items[0] == "Apple"
```

Output:

```text
false
```

## Ranges

With `..` you create a range of whole numbers. Both limits are included:

```lune
print 1..5
print 5..1
```

Output:

```text
[1, 2, 3, 4, 5]
[5, 4, 3, 2, 1]
```

Ranges are mainly used in [loops](schleifen.md).

## Order

Lune calculates from first to last in this order:

1. Values in brackets, function calls, access with `[ ]` and fields with `.`
2. `^` (power)
3. Signs `-` and `+` in front of a single value
4. `*`, `/`, `%`
5. `+`, `-`
6. `..`
7. `<`, `<=`, `>`, `>=`, `in`, `not in`
8. `==`, `!=`
9. `not`
10. `and`
11. `or`

The complete table with associativity is in the [reference](../referenz.md#6-operators-precedence-and-associativity). If you are unsure, use brackets.

[Back to the overview](../README.md)
