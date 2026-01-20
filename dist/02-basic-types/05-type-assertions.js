//Утверждение типов это способ сообщить компилятору TypeScript, что вы знаете больше о типе переменной, чем он может вывести самостоятельно.
//Это полезно, когда вы работаете с переменными типа any или unknown, и вы уверены в их конкретном типе в определенном контексте.
//Пример использования утверждений типов
const someValue = "This is a string";
// const stringLength: number = (someValue as string).length; // Альтернативный синтаксис подходит для React
const stringLength = someValue.length;
console.log(`Length of the string: ${stringLength}`);
console.log(someValue);
// !Утверждение не null (Non-null Assertion)
const myElement = document.getElementById("myElement");
// @ts-ignore //Игнорировение TS (исп редко и осторожно)
myElement.style.color = 'red'; // Сообщаем компилятору, что myElement не null
// myElement && (myElement.style.color = 'red') // Безопасный способ изменить стиль, если элемент существует
if (myElement) {
    const elementText = myElement.innerText;
    console.log(`Element text: ${elementText}`);
}
else {
    console.log("Element not found");
}
export {};
// Пример с функцией
//# sourceMappingURL=05-type-assertions.js.map