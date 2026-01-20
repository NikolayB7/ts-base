const user = {
    id: 10,
    name: "Alice",
    birthDay: new Date(1990, 1, 1)
};
//user.id = 2// Ошибка: нельзя изменить свойство только для чтения/
user.name = "Bob"; // Допустимо: свойство не является только для чтения
//user.birthDay = new Date(2000, 1, 1); // Ошибка: нельзя изменить свойство только для чтения
console.log(user);
// const numberArray: ReadonlyArray<number> = [1, 2, 3, 4, 5];
const numberArray = [1, 2, 3, 4, 5];
//numberArray[0] = 10; // Ошибка: нельзя изменить элементы массива
//numberArray.push(6); // Ошибка: нельзя изменять массив
//numberArray.push(7); // Ошибка: нельзя изменять массив
console.log(numberArray);
//Readonly кортеж
const point2D = [10, 20];
//point2D[0] = 15; // Ошибка: нельзя изменить элементы кортежа
console.log(point2D);
class Article {
    id;
    title;
    constructor(id, title) {
        this.id = id;
        this.title = title;
    }
}
const article = new Article(1, "TypeScript Basics");
//article.id = 2; // Ошибка: нельзя изменить свойство только для чтения
article.title = "Advanced TypeScript"; // Допустимо
console.log(article);
export {};
//# sourceMappingURL=05-readonly-property.js.map