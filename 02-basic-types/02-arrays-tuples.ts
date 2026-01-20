//Массивы и кортежи(Tuples) в TypeScript

//Массивы
const numbers: number[] = [1, 2, 3, 4, 5];
// const fruits: Array<string> = ["apple", "banana", "cherry"];
const fruits: string[] = ["apple", "banana", "cherry"];

// Кортежи(Tuples) - это массивы с фиксированным числом элементов определенных типов
//Mixed array
// const person: (string | number)[] = ["Alice", 30];

//Tuples
const person: [string, number] = ["Alice", 30];

// person[0] = 33;
// person[3] = "developer"; //Дополнительные элементы можно добавлять, но они будут иметь тип объединения всех типов в кортеже

const coordinates: [number, number] = [10, 20];
const coordinates3D: [number, number, number] = [10, 20, 30];

console.log(numbers);
console.log(fruits);
console.log(person);
console.log(coordinates);
console.log(coordinates3D); 