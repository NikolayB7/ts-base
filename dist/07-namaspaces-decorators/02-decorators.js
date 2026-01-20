// Decorators это специальный вид объявления, который можно использовать для аннотирования и модификации классов и их членов.
function Loggin1g(constructor) {
    console.log('Logging class: ', constructor);
}
@Loggin1g
class Person {
    name;
    constructor(name) {
        this.name = name;
        console.log('Creating person object...');
    }
    getName() {
        return this.name;
    }
}
const myPerson = new Person('John Doe');
console.log('Person name: ', myPerson.getName());
export {};
//# sourceMappingURL=02-decorators.js.map