// Mapped types это типы, которые позволяют создавать новые типы на основе существующих типов, применяя определенные преобразования к их свойствам. Они особенно полезны для создания типов с измененными свойствами, такими как все свойства только для чтения или все свойства необязательные.
// Вот несколько примеров использования mapped types в TypeScript:
const partialPerson = {
    name: "Alice"
};
console.log(partialPerson);
const readonlyPerson = {
    id: 1,
    name: "Bob",
    address: "123 Main St"
};
// readonlyPerson.name = "Charlie"; // Ошибка: нельзя изменять свойство, так как оно только для чтения
console.log(readonlyPerson);
const personAsStrings = {
    id: "1",
    name: "Charlie",
    address: "456 Elm St"
};
console.log(personAsStrings);
const nullablePerson = {
    id: null,
    name: "Dave",
    address: null
};
export {};
//# sourceMappingURL=02-mapped-types.js.map