//интерфейсы и типы в TypeScript

//Интерфейсы и типы в TypeScript часто используются для определения форм объектов и функций. Хотя они имеют схожие возможности, между ними есть некоторые различия.

//Определение интерфейса
interface IPersonInterface {
    name: string;
    age?: number;
    email?: string; //Опциональное свойство
    greet(): void;
    //greet(): string; //Альтернативный вариант определения метода
    //greet () => string; //Еще один альтернативный вариант определения метода
}

//Использование интерфейса
const person1: IPersonInterface = {
    name: "Alice",
    age: 30,
    email:"test@test.com",
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
};

console.log(person1);
person1.greet();

//Определение типа
type PersonType = {
    name: string;
    age?: number;
    greet(): void;
    //greet(): string; //Альтернативный вариант определения метода
    //greet () => string; //Еще один альтернативный вариант определения метода
}

const person2: PersonType = {
    name: "Katrina",
    age: 27,
    greet(){
        console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
    }
    //greet(): string; //Альтернативный вариант определения метода
    //greet () => string; //Еще один альтернативный вариант определения метода
}

console.log(person2);

//Типы и интерфейсы очень похожи, но есть несколько ключевых различий:
//1. Расширение: Интерфейсы могут расширять другие интерфейсы с помощью ключевого слова extends, что позволяет создавать сложные структуры. Типы могут использовать пересечение (&) для объединения нескольких типов.
//2. Объединение: Типы могут использовать объединение (|) для создания типов, которые могут быть одним из нескольких вариантов. Интерфейсы не поддерживают объединение напрямую.
//3. Повторное объявление: Интерфейсы могут быть повторно объявлены, что позволяет добавлять новые свойства к существующим интерфейсам. Типы не могут быть повторно объявлены.
//4. Использование с примитивами: Типы могут представлять примитивные типы (например, string, number), в то время как интерфейсы предназначены для описания форм объектов и функций.

//В общем, выбор между интерфейсами и типами зависит от конкретных требований вашего проекта и личных предпочтений.


interface IExendedInterface extends IPersonInterface {
    address: string;
}

const person3: IExendedInterface = {
    name: "Bob",
    age: 35,
    address: "123 Main St",
    greet() {
        console.log(`Hello, my name is ${this.name}, I am ${this.age} years old and I live at ${this.address}.`);
    }
};

console.log(person3);
person3.greet();

type ExtendedType = PersonType & {
    address: string;
}

const person4: ExtendedType = {
    name: "Eve",
    age: 28,
    address: "456 Elm St",
    greet() {
        console.log(`Hi, I'm ${this.name}, I'm ${this.age} years old and I live at ${this.address}.`);
    }
};

console.log(person4);
person4.greet();