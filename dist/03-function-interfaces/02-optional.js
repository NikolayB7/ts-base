const formatter = (input, prefix = '', suffix = '') => {
    return `${prefix}${input}${suffix}`;
};
console.log(formatter("Hello")); // "Hello"
console.log(formatter("Hello", ">> ")); // ">> Hello"
console.log(formatter("Hello", ">> ", " <<")); // ">> Hello <<"
function greetHello(name, greeting) {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    else {
        return `Hello, ${name}!`;
    }
}
console.log(greetHello("Alice")); // "Hello, Alice!"
console.log(greetHello("Bob", "Good morning")); // "Good morning, Bob!"
export {};
//# sourceMappingURL=02-optional.js.map