"use strict";
console.log("This is day 02 of learning the typescript");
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
let age = 20;
const obj = {
    name: "Abbas",
    age: 20,
};
if (true) {
    console.log(obj?.name);
    console.log(obj?.age);
}
