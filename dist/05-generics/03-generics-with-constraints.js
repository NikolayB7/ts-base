function logValue(obj) {
    console.log(obj.value);
}
const obj1 = { value: "Hello, World!" };
const obj2 = { value: "Hello, World!", id: 1 };
logValue(obj1); // Output: Hello, World!
logValue(obj2); // Output: Hello, World!
class DataHolder {
    data;
    constructor(data) {
        this.data = data;
    }
    getData() {
        return this.data;
    }
}
const stringHolder = new DataHolder("TypeScript");
console.log(stringHolder.getData()); // Output: TypeScript
const numberHolder = new DataHolder(123);
console.log(numberHolder.getData()); // Output: 123
export {};
//# sourceMappingURL=03-generics-with-constraints.js.map