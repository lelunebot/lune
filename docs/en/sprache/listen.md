# Lists

A list stores several values in a particular order. The values are written in square brackets and separated by commas.

## Creating and reading a list

```lune
let fruits = ["Apple", "Banana", "Cherry"]
print fruits[0]
print fruits[1]
print fruits
print length(fruits)
```

Output:

```text
Apple
Banana
["Apple", "Banana", "Cherry"]
3
```

**Note:** The first element has the position **0**, not 1. With three elements the last position is 2. In general the last position is `length(list) - 1`.

The position must be a whole number. Since version 0.3, negative positions count from the end: `-1` is the last element, `-2` the second to last. Positions after the end or before the start cause an error.

```lune
let fruits = ["Apple", "Banana", "Cherry"]
print fruits[-1]
print fruits[-2]
fruits[-1] = "Cherry pie"
print fruits
```

Output:

```text
Cherry
Banana
["Apple", "Banana", "Cherry pie"]
```

A list can be empty or contain different kinds of values. A comma after the last element is allowed.

```lune
let empty = []
let mixed = [1, "Two", true, nothing,]
print empty
print length(empty)
print mixed
```

Output:

```text
[]
0
[1, "Two", true, nothing]
```

## Changing, adding and removing elements

```lune
let fruits = ["Apple", "Banana", "Cherry"]

fruits[1] = "Pear"
push(fruits, "Mango")
print fruits

let removed = pop(fruits)
print removed
print fruits
```

Output:

```text
["Apple", "Pear", "Cherry", "Mango"]
Mango
["Apple", "Pear", "Cherry"]
```

- With `fruits[1] = ...` you replace an existing element.
- `push(list, value)` adds a value to the end and itself returns `nothing`.
- `pop(list)` removes the last element and returns it. For an empty list this is an error.

## Inserting an element at a position: insert

`insert` inserts a value **before** the given position. The list itself is changed.

```lune
let fruits = ["Apple", "Cherry"]
insert(fruits, 1, "Banana")
insert(fruits, -1, "Plum")
print fruits
```

Output:

```text
["Apple", "Banana", "Plum", "Cherry"]
```

-1 means: before the last element. The position must be a whole number. With `length(list)` you can also insert at the end; however, `push` is the usual way for that. All other positions outside the list are an error.

## Going through all elements

With `for` … `in` you go through all elements of a list one after the other. This loop also works with an empty list:

```lune
let numbers = [4, 8, 15]
let total = 0

for value in numbers
  total = total + value
end

print "Total:", total
```

Output:

```text
Total: 27
```

More is under [Loops](schleifen.md).

If you need the position, you can count through the positions:

```lune
let numbers = [4, 8, 15]
let total = 0

for position in 0..length(numbers) - 1
  print position, numbers[position]
  total = total + numbers[position]
end

print "Total:", total
```

Output:

```text
0 4
1 8
2 15
Total: 27
```

For an empty list the end `length(numbers) - 1` equals `-1`. The start `0` is then greater than the end, so the loop counts backwards and prints unexpected values. For lists that may be empty, therefore use `for value in numbers`.

## Checking whether a value is contained: in

```lune
let fruits = ["Apple", "Banana", "Cherry"]
print "Banana" in fruits
print "Pear" in fruits
print "Pear" not in fruits

if "Apple" in fruits then
  print "Found an apple"
end
```

Output:

```text
true
false
true
Found an apple
```

The value you search for comes before `in`. `in` compares the values the same way as `==`.

## Reversing and sorting lists

`reverse` and `sort` return a **new** list. The original list stays unchanged.

```lune
let numbers = [3, 1, 2]
print reverse(numbers)
print sort(numbers)
print numbers

print sort(["pear", "apple", "fig"])
print reverse(["a", "b", "c"])
```

Output:

```text
[2, 1, 3]
[1, 2, 3]
[3, 1, 2]
["apple", "fig", "pear"]
["c", "b", "a"]
```

`sort` sorts numbers by size and text alphabetically. A list that mixes numbers and text causes an error.

## Searching, shuffling and choosing at random

`index_of` returns the first position of a value. If the value is not in the list, you get -1. `shuffle` returns a randomly shuffled copy, and `pick` chooses a random element. For an empty list `pick` is an error.

```lune
let colors = ["red", "green", "blue"]
print index_of(colors, "green")
print index_of(colors, "yellow")

let mixed = shuffle(colors)
print colors
print mixed
print pick(colors)
```

Output:

```text
1
-1
["red", "green", "blue"]
["red", "blue", "green"]
green
```

## Sum, smallest and largest value

```lune
let points = [4, 8, 15]
print sum(points)
print min(points)
print max(points)
```

Output:

```text
27
4
15
```

For an empty list, `sum([])` gives the value 0. `min([])` and `max([])` cause an error, because without elements there is no smallest or largest value.

## Creating a list of numbers: ranges

```lune
print 1..5
print 0..10
print 3..1
```

Output:

```text
[1, 2, 3, 4, 5]
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
[3, 2, 1]
```

`start..end` contains all whole numbers from `start` to `end`, including both limits. If the start is greater than the end, the list counts backwards.

## Taking a section: slice

```lune
let numbers = [10, 20, 30, 40, 50]
print slice(numbers, 1, 4)
print slice(numbers, 0, 2)
print slice(numbers, 3, 5)
print numbers
```

Output:

```text
[20, 30, 40]
[10, 20]
[40, 50]
[10, 20, 30, 40, 50]
```

`slice(list, start, end)` returns the elements from position `start` up to **before** position `end` as a new list. Positions begin at 0 as always.

Start and end must be whole numbers. Negative positions count from the end as with indexes: `-1` is the position of the last element or character, `-2` that of the second to last. The end itself still does not belong to the section. If a position is after the end, the end is used. If a negative position is before the start, the start is used. If the start equals the end or lies after it, the result is empty.

```lune
print slice([10, 20, 30], 1, 99)
```

Output:

```text
[20, 30]
```

```lune
let numbers = [10, 20, 30, 40]
print slice(numbers, -3, -1)
print slice(numbers, -2, length(numbers))
```

Output:

```text
[20, 30]
[30, 40]
```

## Joining parts into text: join

```lune
print join(["red", "green", "blue"], ", ")
print join([1, 2, 3], "-")
```

Output:

```text
red, green, blue
1-2-3
```

## Joining and comparing lists

You can join two lists with `+` into a new list:

```lune
let first = [1, 2]
let second = [3, 4]
let combined = first + second

print combined
print combined == [1, 2, 3, 4]
print first
```

Output:

```text
[1, 2, 3, 4]
true
[1, 2]
```

## Two names for the same list

If you write `let other = fruits`, both names point to the **same** list. A change through one name is then also visible through the other. The same applies when you pass a list to a function.

```lune
let fruits = ["Apple"]
let other = fruits
push(other, "Banana")

print fruits
print other

let copy = fruits + []
push(copy, "Cherry")
print fruits
print copy
```

Output:

```text
["Apple", "Banana"]
["Apple", "Banana"]
["Apple", "Banana"]
["Apple", "Banana", "Cherry"]
```

With `fruits + []` you create a simple copy. If the list contains further lists, these inner lists are still shared.

## Lists inside lists

```lune
let board = [
  ["A", "B"],
  ["C", "D"]
]

print board[0][1]
print board[1][0]
board[1][1] = "Z"
print board
```

Output:

```text
B
C
[["A", "B"], ["C", "Z"]]
```

[Back to the overview](../README.md)
