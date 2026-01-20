//? - отпциональные свойства и параметры в интерфейсах функций
interface StringFormatter {
    (input: string, prefix?: string, suffix?: string): string;
}

const formatter: StringFormatter = (input, prefix = '', suffix = '') => {
    return `${prefix}${input}${suffix}`;
};

console.log(formatter("Hello")); // "Hello"
console.log(formatter("Hello", ">> ")); // ">> Hello"
console.log(formatter("Hello", ">> ", " <<")); // ">> Hello <<"

function greetHello(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    } else {
        return `Hello, ${name}!`;
    }
}

console.log(greetHello("Alice")); // "Hello, Alice!"
console.log(greetHello("Bob", "Good morning")); // "Good morning, Bob!"