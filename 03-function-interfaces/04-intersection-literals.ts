//Литеральные типы в пересечениях интерфейсов

interface IShape {
    kind: string; // Литеральный тип
    area: number;
}

interface IColor {
    kind: string; // Литеральный тип
    color: string;
}

type ColoredShape = IShape & IColor;

const myColoredShape: ColoredShape = {
    kind: 'shape',
    area: 100,
    color: 'red'
};

console.log(myColoredShape);
// В этом примере у нас есть два интерфейса: IShape и IColor, каждый из которых имеет свойство kind с литеральным типом string.
// Мы создаем новый тип ColoredShape, который является пересечением этих двух интерфейсов.
// При создании объекта myColoredShape мы должны убедиться, что свойство kind соответствует обоим интерфейсам.
// Однако, поскольку оба интерфейса требуют свойства kind с литеральным типом string, мы можем использовать одно и то же значение для обоих.
// В данном случае мы установили kind в 'shape', что удовлетворяет требованиям обоих интерфейсов.
// Это демонстрирует, как можно использовать литеральные типы в пересечениях интерфейсов для создания сложных типов в TypeScript.

interface IAddress {
    street: string;
    city: string;
}
const user = {
    name: "John",
    age: 25
}
type UserWithAddress = typeof user & IAddress;

const userWithAddress: UserWithAddress = {
    // ...user,
    name: "John",
    age: 25,
    street: "123 Main St",
    city: "New York"
};

console.log(userWithAddress);

const person1 = {
    name: "John",
    age: 25,
    address: {
        street: "123 Main St",
        city: "New York"
    } as IAddress
};

console.log(person1);


//Литеральные типы это типы, которые имеют фиксированное значение. В TypeScript литеральные типы могут быть строковыми, числовыми или булевыми. Они позволяют создавать более точные типы данных, ограничивая возможные значения переменной до конкретных литералов.

//Пример использования литеральных типов в интерфейсах и типах

type Status = "success" | "error" | "loading";
type Result = 0 | 1 | -1;

const _status: Status = "success"; // Допустимые значения: "success", "error", "loading"
const _result: Result = 1; // Допустимые значения: 0, 1, -1

console.log(_status);
console.log(_result);