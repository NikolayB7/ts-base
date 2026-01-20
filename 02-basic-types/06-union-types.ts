//Union Types это типы, которые могут принимать несколько различных типов значений.
//Они определяются с помощью оператора | (вертикальная черта).

//Пример использования Union Types:
let result: string | number;

result = 10;
result = "Success";
// result = true; // Ошибка: тип 'boolean' не может быть назначен типу 'string | number'

function displayValue(value: string | number): void {
    if (typeof value === "string") {
        console.log(`String value: ${value.toUpperCase()}`);
    } else {
        console.log(`Number value: ${value.toFixed(2)}`);
    }
}

displayValue("Hello, TypeScript!");
displayValue(42);