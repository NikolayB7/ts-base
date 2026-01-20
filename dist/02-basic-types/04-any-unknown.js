//Any и Unknown в TypeScript
//type any позволяет отключить проверку типов для переменной, в то время как type unknown требует проверки типа перед использованием значения.
//type ANY_TODO = any;
let randomValue = 10;
randomValue = "Hello";
randomValue = true;
// Использование переменной типа any
console.log(randomValue); // Ошибка во время выполнения, если randomValue не число
let unknownValue = 10;
unknownValue = "World";
unknownValue = false;
// Приведение типа для использования unknown
if (typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase()); // Безопасно использовать, так как мы проверили тип
}
else {
    console.log("unknownValue is not a string");
}
export {};
//# sourceMappingURL=04-any-unknown.js.map