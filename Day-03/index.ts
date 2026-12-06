//A class is a blueprint or template used to create objects. It contains properties and methods.

/* 
Class: Blueprint for objects.
Object: Instance of a class.
Properties: Variables inside a class.
Methods: Functions inside a class.
new: Creates an object.
this: Refers to the current object.




private controls accessibility.
readonly prevents reassignment.
Both can be used together.
*/

class Person {
    name: string = "Abbas";

    greet(): void {
        console.log("Hello " + this.name);
    }
}

const person = new Person();
person.greet();
person.greet();


//Members: Types -> TypeScript allows us to define types for class properties and methods using type annotations.

// Member visiblity -> public, private, protected

class Test{
    public publicMember: number = 1; // Accessible from anywhere
}

class Test2{
    private privateMember: number = 2; // Accessible only within the class
}
class Test3{
    protected protectedMember: number = 3; // Accessible within the class and its subclasses
}
console.log(new Test().publicMember); // Accessible
// console.log(new Test2().privateMember); // Error: privateMember is private
// console.log(new Test3().protectedMember); // Error: protectedMember is protected



// The extends keyword allows one class to inherit properties and methods from another class

// class Animal {
//   public name: string;
//   constructor(name: string){
//     this.name = name;
//   }
//   public sound(): void{
//     console.log("Animal sound");
//   }
// }

// class Dog extends Animal{
//     constructor(name: string){
//         super(name); // it will call the animal constructor and set the name property
//     }
//     public sound(): void{
//         console.log("Dog barks");
//     }
// }

// const dog = new Dog("Buddy");
// const animal = new Animal("Generic Animal");
// dog.sound();
// animal.sound();
// The override keyword indicates that a child class is replacing a method inherited from its parent class.

// Override replaces the parent's method implementation. It also helps TypeScript detect accidental method overriding mistakes.


//An abstract class is a base class that cannot be used directly to create objects. It is designed to be inherited by other classes.


abstract class Animal {
    abstract makeSound(): void;

    sleep(): void {
        console.log("Sleeping...");
    }
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Woof!");
    }
}

const dog = new Dog();
dog.makeSound();
dog.sleep();



// Generics allow us to create one function, class, or type that can work with different data types.


function getString(value: string): string {
    return value;
}

function getNumber(value: number): number {
    return value;
}

function getBoolean(value: boolean): boolean {
    return value;
}

//One solution

function getValue<T>(value: T): T{
    return value;
}


function createPair<S, T>(v1: S, v2: T): [S, T] {
    return [v1, v2];
}

console.log(createPair<string, number>("hello", 42));


class NamedValue<T> {
    private _value: T | undefined;

    constructor(private name: string) {}

    public setValue(value: T) {
        this._value = value;
    }

    public getValue(): T | undefined {
        return this._value;
    }

    public toString(): string {
        return `${this.name}: ${this._value}`;
    }
}

const value = new NamedValue<number>("MyNumber");
value.setValue(42);
console.log(value.toString()); // Output: MyNumber: 42



// Required makes all properties compulsory, even if they were originally optional.

// Omit removes specific properties from an existing type.

// Pick keeps only the properties you specify.


// Exclude removes a specific type from a union.
// So you can use a number or boolean, but not a string.

