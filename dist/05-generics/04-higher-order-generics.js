// Hight ordeder generics это дженерики, которые принимают другие дженерики в качестве параметров.
/**
* Функция transformArray принимает массив типа T и функцию mapper, которая преобразует элементы типа T в тип U. * Функция возвращает новый массив, содержащий элементы типа U.
* @param array - Массив элементов типа T
* @param mapper - Функция, преобразующая элементы типа T в тип U
* @returns Новый массив элементов типа U
*/
function transformArray(array, mapper) {
    return array.map(mapper);
}
const numbers = [1, 2, 3, 4, 5];
const numberToString = (num) => num.toString();
const stringifiedNumbers = transformArray(numbers, numberToString);
console.log(stringifiedNumbers); // Output: ["1", "2", "3", "4", "5"]
const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Tablet", price: 300 },
];
const productToName = (product) => product.name;
const productNames = transformArray(products, productToName);
console.log(productNames); // Output: ["Laptop", "Phone", "Tablet"]
const extractIds = (product) => product.id;
const productIds = transformArray(products, extractIds);
console.log(productIds); // Output: [1, 2, 3]
export {};
//# sourceMappingURL=04-higher-order-generics.js.map