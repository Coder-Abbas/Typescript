console.log("This is day 02 of learning the typescript")

/* 

npm install -g typescript --> To install the typescript globally
and then npx tsc to run the typescript compiler
usage: npx tsc <filename>.ts it will generate a <filename>.js file in the same directory
then use the node for run that file 



npm install -D tsx typescript
npx tsx watch hello.ts





Best Practice: Use explicit types for function parameters and return types to make your code more maintainable and self-documenting.



Type inference works best when variables are initialized at declaration.

Uninitialized variables have type 'any' by default unless you enable strictNullChecks in your tsconfig.json.
 TypeScript falls back to the any type, which disables type checking.



 Avoid any When Possible
Using any disables TypeScript's type checking.

Instead, consider these alternatives:

Use type annotations
Create interfaces for complex objects
Use type guards for runtime type checking
Enable noImplicitAny in your tsconfig.json



When to use any:

When migrating JavaScript code to TypeScript
When working with dynamic content where the type is unknown
When you need to opt out of type checking for a specific case


Example with any
let v: any = true;
v = "string"; // no error as it can be "any" type
Math.round(v); // no error as it can be "any" type


any can be a useful way to get past errors since it disables type checking, but TypeScript will not be able to provide type safety, and tools which rely on type data, such as auto completion, will not work.

Type: unknown
The unknown type is a type-safe counterpart of any.

It's the type-safe way to say "this could be anything, so you must perform some type of checking before you use it".


Key differences between unknown and any:

unknown must be type-checked before use
You can't access properties on an unknown type without type assertion
You can't call or construct values of type unknown


When to use unknown:

When working with data from external sources (APIs, user input, etc.)
When you want to ensure type safety while still allowing flexibility
When migrating from JavaScript to TypeScript in a type-safe way
Type narrowing with unknown:

You can narrow down the type of an unknown value using type guards

The never type represents the type of values that never occur.



Common use cases for never:

Functions that never return (always throw an error or enter an infinite loop)
Type guards that never pass type checking
Exhaustiveness checking in discriminated unions


// Nullish coalescing (??) - only uses default if value is null or undefined
const value = input ?? 'default';

// Optional chaining (?.) - safely access nested properties
const street = user?.address?.street;


Important: These types are most useful when strictNullChecks is enabled in your tsconfig.json file.

This ensures that null and undefined are only assignable to themselves and any.

To enable strict null checks, add this to your tsconfig.json:


Topic	Two-word explanation
TypeScript Compiler	Code conversion
TSX	Direct execution
Explicit Types	Manual declaration
Type Inference	Automatic detection
Any	No safety
Unknown	Safe flexibility
Never	No return
Type Narrowing	Type checking
Nullish Coalescing	Default value
Optional Chaining	Safe access
Strict Null Checks	Null safety


*/


let age: number = 20;


const obj: { name: string; age: number } = {
  name: "Abbas",
  age: 20,
};


if(true){
    console.log(obj?.name)
    console.log(obj?.age)
}



// ARRAYS
const names: string[] = [];
names.push("Dylan");
names.push("Abbas");
console.log(names)


// The readonly keyword can prevent arrays from being changed.
const no: readonly number[] = [1, 2, 3];
console.log(no)
// no.push(4);  Error: Cannot add to a readonly array


//TypeScript can infer the type of an array if it has values.

const checking  = [10, 234, 5353];
checking.push(1234)
console.log(checking)


// TUPLES


//A tuple is a typed array with a pre-defined length and types for each index.

let ourTuple: [number, boolean, string];

// initialize correctly
ourTuple = [5, false, 'Coding God was here'];
console.log(ourTuple)


//Even though we have a boolean, string, and number the order matters in our tuple and will throw an error.


// define our tuple  -> better way to do readonly to the tuples
let ourTuples:  [number, boolean, string];
// initialize correctly
ourTuples = [5, false, 'Coding God was here'];
// We have no type safety in our tuple for indexes 3+
ourTuples.push('Something new and wrong');
console.log(ourTuples);


//Named tuples provide more context for what our index values represent.
const graph: [x: number, y: number] = [55.2, 41.3];

console.log(graph[0]); // 55.2
console.log(graph[1]); // 41.3

//Destructuring tuples allows us to assign each value to a variable.
const [x, y] = graph;
console.log("After destructuring:");
console.log(x);
console.log(y);


// object can be the used as first the types and then make the values like this

// we can add optional if need then do if not then it will not give the error
let obj1: {name: string, age: number, address: string, adjfk?: string};
obj1 = {
    name: "Abbas",
    age: 20,
    address: "Pakistan",
   // adjfk: "this is the error because it is not defined in the object"
}

console.log(obj1.name)
console.log(obj1.age)
console.log(obj1.address)


// Index signatures like this one can also be expressed with utility types like Record<string, number>


// ENUM 
//An enum is a special "class" that represents a group of constants (unchangeable variables).


//You can set the value of the first numeric enum and have it auto increment from that:

enum CardinalDirections {
  North = 1,
  East,
  South,
  West
}
// logs 1
console.log(CardinalDirections.North);
// logs 4
console.log(CardinalDirections.West);

// they can be fuly intialized and also they can be string as well as example of notfound etc 

// CUSTOM DATA TYPES 

type Username = string;
type Age = number;
type email = string;

let username: Username = "Abbas";
let num: Age = 20;
let UserMail = "soomromuhammadabbas671@gmail.com"
console.log(username, num, UserMail)

// Type Alias with Objects Meaning: Object structure.

type student = {
    name: string,
    age: number,
    email: string,
    address: string
}

const Student: student ={
    name: "Abbas",
    age: 20,
    email: "soomromuhammadabbas671@gmail.com",
    address: "Pakistan"
}

console.log(Student)

// options
type checked = boolean | string | number;

let check: checked = true;
check = "This is a string";
check = 1234;

// Now and &

type checked2 = boolean & string & number;

// This will cause an error because a value cannot be of type boolean, string, and number at the same time
// let check2: checked2 = true; // Error
// let check3: checked2 = "This is a string"; //Error
// let check4: checked2 = 1234; //  Error

// it can be only one type at a time and it will give the error if we try to use the other types as well.



/*

What are Interfaces?
Meaning: Object structure.

An Interface defines the structure of an object using the interface keyword.

It tells us which properties an object must have.
*/




interface person {
  name: string;
  age: number;
  email: string;
  address: string;
}

const Person: person ={
    name: "Abbas",
    age: 20,
    email: "soomromuhammadabbas671@gmail.com",
    address: "Pakistan"
}

//The main purpose is the same: defining the structure of an object.

// Declaration Mergine Meaning: Combine interfaces.

//Declaration merging is supported by interfaces, not Type Aliases.



/* 
ype vs Interface
This is the most important part of today's lesson.
Feature	Type	Interface
Keyword	type	interface
Objects	Yes	Yes
Primitive types	Yes	No
Arrays	Yes	No
Union (\|)	Yes	No
Intersection (&)	Yes	No
Declaration merging	No	Yes
Extending	Yes	Yes
Classes implement	Yes	Yes

Simple rule to remember:
- Use interface for object structures.
- Use type for unions, primitives, arrays, and complex combinations.




Extending Interfaces
Meaning: Add properties.

Extending means creating a new interface using the properties of an existing interface and adding new properties.

We use the extends keyword.




-> same for union as i did before using pipe undefined | string

functions -> return void, or return number, or return string etc

same for parameters, same ?. optional and also default parameters can be used in the functions as well
same as named parameters can be used in the functions as well
{dividend, divisor}: {dividend: number, divisor: number} => number

rest operator -> ...args: number[] => number




If no parameter type is defined, TypeScript will default to using any, unless additional type information is available as shown in the Default Parameters and Type Alias sections below.

*/