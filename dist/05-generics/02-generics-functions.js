//Generic functions это функции, которые могут работать с разными типами данных, сохраняя при этом типовую безопасность.
// Примущкества использования Generic functions:
// 1. Повторное использование кода: Одна функция может работать с разными типами данных.
// 2. Типовая безопасность: Компилятор проверяет типы во время компиляции, что снижает количество ошибок во время выполнения.
// 3. Гибкость: Позволяет создавать более универсальные и адаптируемые функции.
// function getFirstElement<T>(arr: T[]): T {
//     return arr[0];
// }
const getFirstElement = (arr) => {
    return arr[0];
};
const numbersArray = [1, 2, 3, 4, 5];
const firstNumber = getFirstElement(numbersArray);
console.log(firstNumber); // Output: 1
const stringArray = ["apple", "banana", "cherry"];
const firstString = getFirstElement(stringArray);
console.log(firstString); // Output: "apple"
class Box {
    contents;
    constructor(value) {
        this.contents = value;
    }
    getContents() {
        return this.contents;
    }
}
const numberBox = new Box(123);
console.log(numberBox.getContents()); // Output: 123
const stringBox = new Box("Hello, TypeScript!");
console.log(stringBox.getContents()); // Output: "Hello, TypeScript!"
export {};
//# sourceMappingURL=02-generics-functions.js.map