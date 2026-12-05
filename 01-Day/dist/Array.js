"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const numbers = [10, 20, 30];
console.log(numbers);
console.log(numbers[0]);
const number2 = [1, 2, 3];
console.log(number2);
console.log(number2[0]);
number2.push(4);
console.log(number2);
// number2.push("5") it is the error
const point = [10, "Abbas"]; // it is only store two points not even one.
/*

## TypeScript Lesson 04 — Arrays Short Notes

### 1. What is an Array?

An array stores **multiple values** in one variable.

```ts
let numbers = [10, 20, 30];
```

---

### 2. Array Type Annotation

We can tell TypeScript what type of data the array can contain.

```ts
let numbers: number[] = [10, 20, 30];
```

Meaning:

> `numbers` is an array, and it can contain **only numbers**.

```ts
numbers.push(40);    // ✅
numbers.push("40");  // ❌ Error
```

---

### 3. Common Array Types

```ts
let numbers: number[] = [10, 20, 30];

let names: string[] = ["Abbas", "Ali"];

let results: boolean[] = [true, false];
```

**Remember:**

```text
number[]  → array of numbers
string[]  → array of strings
boolean[] → array of booleans
```

---

### 4. Another Syntax

You can also write:

```ts
let numbers: Array<number> = [10, 20, 30];
```

This is the same as:

```ts
let numbers: number[] = [10, 20, 30];
```

---

### 5. Array Type Inference

You don't always need to write the type.

```ts
let numbers = [10, 20, 30];
```

TypeScript automatically understands:

```text
numbers → number[]
```

Similarly:

```ts
let names = ["Abbas", "Ali"];
```

TypeScript understands:

```text
names → string[]
```

---

### 6. Mixed-Type Array

If an array needs different types:

```ts
let data: (number | string)[] = [10, "Abbas"];
```

`|` means **OR**.

So this is allowed:

```ts
data.push(20);       // ✅
data.push("Ali");    // ✅
```

But:

```ts
data.push(true);     // ❌
```

because `boolean` wasn't allowed.

---

### 7. Readonly Array

```ts
let numbers: readonly number[] = [10, 20, 30];
```

You can **read** the values:

```ts
console.log(numbers[0]); // ✅
```

But you cannot change them:

```ts
numbers.push(40); // ❌
```

**readonly = read but don't modify.**

---

### 8. Array of Objects

```ts
let students = [
    { name: "Abbas", age: 20 },
    { name: "Ali", age: 21 }
];
```

You can access:

```ts
students[0].name;
students[0].age;
```

This is very important later for **React, APIs, and backend development**.

---

### 9. Important: Array vs Tuple

```ts
number[]
```

means **any number of numbers**:

```ts
[10]
[10, 20]
[10, 20, 30]
```

But:

```ts
[number, number]
```

means **exactly 2 numbers**.

```ts
let point: [number, number] = [10, 20];
```

This is called a **tuple**, which we'll learn separately.

---

## 🧠 One-Minute Revision

```text
Array
 ↓
Multiple values in one variable

number[]
 ↓
Array containing only numbers

string[]
 ↓
Array containing only strings

boolean[]
 ↓
Array containing only booleans

(number | string)[]
 ↓
Array containing numbers OR strings

readonly number[]
 ↓
Can read, cannot modify

Array<number>
 ↓
Same as number[]
```

**Main rule:**

> `number[]` tells the TypeScript compiler: **"This is an array, and every item must be a number. If another type is added, give an error."**



*/ 
//# sourceMappingURL=Array.js.map