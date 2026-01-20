//Литеральные типы в пересечениях интерфейсов
const myColoredShape = {
    kind: 'shape',
    area: 100,
    color: 'red'
};
console.log(myColoredShape);
const user = {
    name: "John",
    age: 25
};
const userWithAddress = {
    // ...user,
    name: "John",
    age: 25,
    street: "123 Main St",
    city: "New York"
};
console.log(userWithAddress);
const person1 = {
    name: "John",
    age: 25,
    address: {
        street: "123 Main St",
        city: "New York"
    }
};
console.log(person1);
const _status = "success"; // Допустимые значения: "success", "error", "loading"
const _result = 1; // Допустимые значения: 0, 1, -1
console.log(_status);
console.log(_result);
export {};
//# sourceMappingURL=04-intersection-literals.js.map