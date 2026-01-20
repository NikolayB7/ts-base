//Readonly это модификатор свойства, который делает его доступным только для чтения.
//Это означает, что значение свойства не может быть изменено после его инициализации.
//Readonly полезен для создания неизменяемых объектов и предотвращения случайных изменений данных.
interface Point {
    readonly id: number;
    name: string;
    readonly birthDay: Date;
}


const user = {
    id: 10,
    name: "Alice",
    birthDay: new Date(1990, 1, 1)
} as Point;

//user.id = 2// Ошибка: нельзя изменить свойство только для чтения/
user.name = "Bob"; // Допустимо: свойство не является только для чтения
//user.birthDay = new Date(2000, 1, 1); // Ошибка: нельзя изменить свойство только для чтения
console.log(user);

// const numberArray: ReadonlyArray<number> = [1, 2, 3, 4, 5];
const numberArray: readonly number[] = [1,2,3,4,5];
//numberArray[0] = 10; // Ошибка: нельзя изменить элементы массива
//numberArray.push(6); // Ошибка: нельзя изменять массив

//numberArray.push(7); // Ошибка: нельзя изменять массив

console.log(numberArray);

//Readonly кортеж
const point2D: readonly [number, number] = [10, 20];
//point2D[0] = 15; // Ошибка: нельзя изменить элементы кортежа

console.log(point2D);

class Article {
    readonly id: number;
    title: string;

    constructor(id: number, title: string) {
        this.id = id;
        this.title = title;
    }
}

const article = new Article(1, "TypeScript Basics");
//article.id = 2; // Ошибка: нельзя изменить свойство только для чтения
article.title = "Advanced TypeScript"; // Допустимо

console.log(article);