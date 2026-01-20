//интерфейсы и типы в TypeScript
//Использование интерфейса
const person1 = {
    name: "Alice",
    age: 30,
    email: "test@test.com",
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
};
console.log(person1);
person1.greet();
const person2 = {
    name: "Katrina",
    age: 27,
    greet() {
        console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
    }
    //greet(): string; //Альтернативный вариант определения метода
    //greet () => string; //Еще один альтернативный вариант определения метода
};
console.log(person2);
const person3 = {
    name: "Bob",
    age: 35,
    address: "123 Main St",
    greet() {
        console.log(`Hello, my name is ${this.name}, I am ${this.age} years old and I live at ${this.address}.`);
    }
};
console.log(person3);
person3.greet();
const person4 = {
    name: "Eve",
    age: 28,
    address: "456 Elm St",
    greet() {
        console.log(`Hi, I'm ${this.name}, I'm ${this.age} years old and I live at ${this.address}.`);
    }
};
console.log(person4);
person4.greet();
export {};
//# sourceMappingURL=03-interfases-vs-type.js.map