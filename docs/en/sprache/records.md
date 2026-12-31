# Records

A **record** stores values under their own names, the **keys**. Unlike a [list](listen.md), you do not access it by a position, but by the key.

## Creating a record

A record is written in curly brackets. After each key comes a colon and the value. The entries are separated by commas.

```lune
let person = { name: "Sam", score: 0 }
print person
print person.name
print person.score
```

Output:

```text
{ name: "Sam", score: 0 }
Sam
0
```

A record may be empty: `{}`.

Keys are normally names. If a key contains spaces or other characters, you write it as text. Then you read it with square brackets:

```lune
let person = { "full name": "Sam Lee", age: 12 }
print person["full name"]
print person["age"]
print person.age
```

Output:

```text
Sam Lee
12
12
```

A record may span several lines. A comma after the last entry is allowed:

```lune
let person = {
  name: "Sam",
  score: 0,
}
print person
```

Output:

```text
{ name: "Sam", score: 0 }
```

## Order and duplicate keys

The keys of a record keep the order in which they were added. This applies to the output with `print`, to `keys()`, `values()` and `for ... in`, also for keys that look like numbers. A new field is appended at the end. If an existing field is changed, it stays in its place. If a field is removed with `remove` and created again later, it stands at the end.

The same key may appear only once in a record literal. `name` and `"name"` are the same key. A duplicate key is an error that Lune finds before the program starts: `Line N: the record has the key 'name' twice.` Here `N` is the line in which the key appears for the second time. After that, an existing field may be changed by an assignment such as `person.name = "Alex"`.

```lune
let person = { name: "Sam", age: 12 }
person.city = "Berlin"
print keys(person)
for field in person
  print field
end
```

Output:

```text
["name", "age", "city"]
name
age
city
```

```lune-error
let person = { name: "Sam", name: "Alex" }
```

Error:

```text
Line 1: the record has the key 'name' twice.
```

## Changing and adding fields

```lune
let person = { name: "Sam", score: 0 }
person.score = 5
person.age = 12
person["full name"] = "Sam Lee"
print person
```

Output:

```text
{ name: "Sam", score: 5, age: 12, "full name": "Sam Lee" }
```

- `person.score = 5` changes an existing field.
- `person.age = 12` adds a new field if the key does not exist yet.

With `+=`, `-=`, `*=` and `/=` you change a field directly:

```lune
let person = { name: "Sam", score: 3 }
person.score += 2
print person.score
```

Output:

```text
5
```

## When a field does not exist

Reading a field that does not exist is an error. Lune suggests a similar existing key:

```lune-error
let person = { name: "Sam" }
print person.nmae
```

If you are not sure whether a field exists, check it beforehand with `in`:

```lune
let person = { name: "Sam" }
if "age" in person then
  print person.age
else
  print "No age saved"
end
```

Output:

```text
No age saved
```

## Keys, values and count

```lune
let person = { name: "Sam", score: 7 }
print keys(person)
print values(person)
print length(person)

remove(person, "score")
print person
print length(person)
```

Output:

```text
["name", "score"]
["Sam", 7]
2
{ name: "Sam" }
1
```

- `keys(record)` returns the keys as a list.
- `values(record)` returns the values as a list.
- `length(record)` returns the number of fields.
- `remove(record, key)` removes a field.

## Going through all fields

`for` … `in` goes through the keys of a record. With the key you read the matching value:

```lune
let scores = { Sam: 7, Alex: 4 }
for name in scores
  print name, scores[name]
end
```

Output:

```text
Sam 7
Alex 4
```

## Records are shared

As with lists, two names point to the same record when you assign it. A change is then visible through both:

```lune
let person = { score: 1 }
let same_person = person
same_person.score = 9
print person.score
```

Output:

```text
9
```

## Comparing records

`==` compares the content. Two records are equal if they have the same keys with the same values:

```lune
print { name: "Sam", score: 1 } == { name: "Sam", score: 1 }
print { name: "Sam" } == { name: "Alex" }
```

Output:

```text
true
false
```

## Records and lists together

```lune
let players = [
  { name: "Sam", score: 7 },
  { name: "Alex", score: 4 }
]

for player in players
  print "{player.name}: {player.score}"
end
```

Output:

```text
Sam: 7
Alex: 4
```

[Back to the overview](../README.md)
