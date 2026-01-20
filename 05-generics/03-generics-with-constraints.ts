function logValue<T extends { value:string}>( obj:T): void {
    console.log(obj.value);
}

const obj1 = { value: "Hello, World!" };
const obj2 = { value: "Hello, World!", id: 1 };
logValue(obj1); // Output: Hello, World!
logValue(obj2); // Output: Hello, World!



class DataHolder<T= string> {
     data: T;

     constructor(data: T) {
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