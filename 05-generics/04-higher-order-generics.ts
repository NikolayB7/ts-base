// Hight ordeder generics это дженерики, которые принимают другие дженерики в качестве параметров.

// HOC - Higher Order Component
// Компонент, который принимает другой компонент и возвращает новый компонент с дополнительными свойствами или функциональностью.

type Mapper<T,U> = (value: T) => U;

/**
* Функция transformArray принимает массив типа T и функцию mapper, которая преобразует элементы типа T в тип U. * Функция возвращает новый массив, содержащий элементы типа U.
* @param array - Массив элементов типа T
* @param mapper - Функция, преобразующая элементы типа T в тип U
* @returns Новый массив элементов типа U
*/

function transformArray<T,U>(array:T[],mapper:Mapper<T, U>): U[] {
    return array.map(mapper);
}

const numbers = [1, 2, 3, 4, 5];
const numberToString:Mapper<number, string> = (num) => num.toString()
const stringifiedNumbers = transformArray(numbers, numberToString);
console.log(stringifiedNumbers); // Output: ["1", "2", "3", "4", "5"]

interface IProduct {
    id: number;
    name: string;
    price: number;
}

const products: IProduct[] = [
    {id: 1, name: "Laptop", price: 1000},
    {id: 2, name: "Phone", price: 500},
    {id: 3, name: "Tablet", price: 300},
];

const productToName:Mapper<IProduct, string> = (product) => product.name;

const productNames = transformArray(products, productToName);
console.log(productNames); // Output: ["Laptop", "Phone", "Tablet"]

const extractIds:Mapper<IProduct, number> = (product) => product.id;

const productIds = transformArray(products, extractIds);
console.log(productIds); // Output: [1, 2, 3]