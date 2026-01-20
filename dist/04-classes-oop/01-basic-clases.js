//Classes
class Person {
    //Properties
    name;
    age;
    //Constructor
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    //Methods
    greet() {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
    isAdult() {
        return this.age >= 18;
    }
}
//Creating an instance of the class
const person1 = new Person("Alice", 30);
console.log(person1.greet()); // Output: Hello, my name is Alice and I am 30 years old.
console.log(person1.isAdult());
//Another instance
const person2 = new Person("Bob", 17);
console.log(person2.greet()); // Output: Hello, my name is Bob and I am 25 years old.
console.log(person2.isAdult());
export {};
//# sourceMappingURL=01-basic-clases.js.map