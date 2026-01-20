//Типизация функций
//Когда функция что то делает внутри но ничего не возвращает тогда используется тип void
function great(name) {
    return `Hello, ${name}!`;
}
console.log(great("Hello, TypeScript!"));
function logMessage(message) {
    console.log(`Log: ${message}`);
}
logMessage("This is a log message.");
function calculateSumm(a, b) {
    return a + b;
}
console.log(calculateSumm(1, 2));
function createGreeting(name, greeting = "Hello!") {
    return `${greeting}, ${name}!`;
}
console.log(createGreeting("John"));
console.log(createGreeting("John", 'Hi'));
function summAll(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(summAll(1, 2, 3, 4, 5));
const multiply = function (x, y) {
    return x * y;
};
console.log(multiply(3, 4));
export {};
//# sourceMappingURL=01-function-types.js.map