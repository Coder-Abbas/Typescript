"use strict";
//A class is a blueprint or template used to create objects. It contains properties and methods.
class Person {
    name = "Abbas";
    greet() {
        console.log("Hello " + this.name);
    }
}
const person = new Person();
person.greet();
