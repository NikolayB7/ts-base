//Primitive types in TypeScript

//Number

const age: number = 25;
const price: number = 19.99;

//String
const firstName: string = "John";
let helloMassage: string = `Hello, ${firstName}!`;

// helloMassage=23
//Boolean
const isActive: boolean = true;
const isAdmin: boolean = false;

//Null and Undefined
let emptyValue: null = null;
let notAssigned: undefined = undefined;

//Symbol
const uniqueId: symbol = Symbol("id");

//BigInt
const bigNumber: bigint = 9007199254741991n;

//Logging the values
console.log(age);
console.log(price);
console.log(firstName);
console.log(isActive);
console.log(isAdmin);
console.log(emptyValue);
console.log(notAssigned);
console.log(uniqueId);
console.log(bigNumber);

console.log(helloMassage);