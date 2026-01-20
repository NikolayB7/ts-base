//Типизация функций
//Когда функция что то делает внутри но ничего не возвращает тогда используется тип void
function great(name: string): string {
    return `Hello, ${name}!`;
}

console.log(great("Hello, TypeScript!"))

function logMessage(message: string): void {
    console.log(`Log: ${message}`);
}

logMessage("This is a log message.");

function calculateSumm(a: number, b: number): number {
    return a + b;
}

console.log(calculateSumm(1,2));

function createGreeting(name: string, greeting:string="Hello!"): string {
    return `${greeting}, ${name}!`;
}

console.log(createGreeting("John"));
console.log(createGreeting("John",'Hi'));

function summAll(...numbers: number[]): number {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}

console.log(summAll(1,2,3,4,5));

const multiply = function (x: number, y: number): number {
    return x * y;
};

console.log(multiply(3,4));