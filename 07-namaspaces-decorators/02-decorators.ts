// Decorators это специальный вид объявления, который можно использовать для аннотирования и модификации классов и их членов.

function Loggin1g(constructor: Function) {
    console.log('Logging class: ', constructor);
}
function Loggin2(target: any, propertyKey: string | Symbol): void  {
    console.log("Loggin2 [target]", target)
    console.log("Loggin2 [propertyKey]", propertyKey)
}
function Loggin3(target: any, propertyKey: string | Symbol, descriptor: PropertyDescriptor): void  {
    console.log("Loggin3 [target]", target)
    console.log("Loggin3 [propertyKey]", propertyKey)
    console.log("Loggin3 [descriptor]", descriptor)
}


@Loggin1g
class Person {
    @Loggin2 // Experimental decorator feature is enabled
    name: string;

    constructor(name: string) {
        this.name = name;
        console.log('Creating person object...');
    }
    @Loggin3
    getName() {
        return this.name;
    }
}

const myPerson = new Person('John Doe');
console.log('Person name: ', myPerson.getName());