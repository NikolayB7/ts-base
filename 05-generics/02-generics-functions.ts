//Generic functions это функции, которые могут работать с разными типами данных, сохраняя при этом типовую безопасность.

// Примущкества использования Generic functions:
// 1. Повторное использование кода: Одна функция может работать с разными типами данных.
// 2. Типовая безопасность: Компилятор проверяет типы во время компиляции, что снижает количество ошибок во время выполнения.
// 3. Гибкость: Позволяет создавать более универсальные и адаптируемые функции.

// function getFirstElement<T>(arr: T[]): T {
//     return arr[0];
// }

const getFirstElement = <T>(arr: T[]): T| undefined => {
    return arr[0];
}
const numbersArray:number[] = [1,2,3,4,5];
const firstNumber = getFirstElement(numbersArray);
console.log(firstNumber); // Output: 1


const stringArray:string[] = ["apple", "banana", "cherry"];
const firstString = getFirstElement(stringArray);
console.log(firstString); // Output: "apple"


class Box<T> {
    private contents: T;

    constructor(value: T) {
        this.contents = value;
    }

    getContents(): T {
        return this.contents;
    }
}

const numberBox = new Box<number>(123);
console.log(numberBox.getContents()); // Output: 123

const stringBox = new Box<string>("Hello, TypeScript!");
console.log(stringBox.getContents()); // Output: "Hello, TypeScript!"