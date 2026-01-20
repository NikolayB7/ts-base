// Function overload это способ определить несколько сигнатур для одной функции.
// Это полезно, когда функция может принимать разные типы аргументов и возвращать разные типы в зависимости от переданных аргументов.
function combine(input1, input2) {
    if (typeof input1 === 'string' || typeof input2 === 'string') {
        return input1.toString() + input2.toString();
    }
    return input1 + input2;
}
// Примеры использования функции с разными типами аргументов
const result1 = combine(10, 20); // Возвращает число 30
const result2 = combine('Hello, ', 'World!'); // Возвращает строку 'Hello, World!'
const result3 = combine('The answer is ', 42); // Возвращает строку 'The answer is 42'
const result4 = combine(100, ' apples'); // Возвращает строку '100 apples'
console.log(result1); // Output: 30
console.log(result2); // Output: 'Hello, World!'
console.log(result3); // Output: 'The answer is 42'
console.log(result4); // Output: '100 apples'
function getMessage(message) {
    if (typeof message === 'string') {
        return `String message: ${message}`;
    }
    return message;
}
getMessage('Hello'); // Возвращает строку 'String message: Hello')
getMessage(100); // Возвращает число 100
console.log(getMessage('Hello')); // Output: 'String message: Hello'
console.log(getMessage(100)); // Output: 100
console.log('---------------------------');
function processInput(input) {
    if (typeof input === 'string') {
        return input.toUpperCase();
    }
    else if (typeof input === 'number') {
        return input * 2;
    }
    else {
        return !input;
    }
}
console.log(processInput('hello')); // Output: 'HELLO'
console.log(processInput(21)); // Output: 42
console.log(processInput(true)); // Output: false
console.log('---------------------------');
class Calculator {
    add(a, b) {
        if (typeof a === 'number' && typeof b === 'number') {
            return a + b;
        }
        else if (typeof a === 'string' && typeof b === 'string') {
            return a + b;
        }
        throw new Error('Invalid arguments');
    }
}
const calculator = new Calculator();
console.log(calculator.add(5, 10)); // Output: 15
console.log(calculator.add('Hello, ', 'TS')); // Output: 'Hello, TS'
export {};
// console.log(calculator.add(5, '10'));       // Ошибка: Invalid arguments
//# sourceMappingURL=04-function-overloads.js.map