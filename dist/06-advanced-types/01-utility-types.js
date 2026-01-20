// Utility types это встроенные типы TypeScript, которые помогают манипулировать типами и создавать новые типы на основе существующих. Вот несколько примеров использования utility types:
const partialUser = {
    name: "Alice"
};
console.log(partialUser);
// Output: { name: 'Alice' }
// 2. Readonly<T>
// Readonly делает все свойства типа T доступными только для чтения.
const readonlyUser = {
    id: 1,
    name: "Bob",
    age: 30
};
// readonlyUser.age = 31; // Ошибка: нельзя изменять свойство, так как оно только для чтения
console.log(readonlyUser);
const userNameAndAge = {
    name: "Charlie",
    age: 25
};
console.log(userNameAndAge);
const userRoles = {
    admin: "Has full access",
    user: "Has limited access",
    guest: "Has guest access"
};
console.log(userRoles);
const userWithoutAge = {
    id: 2,
    name: "David"
};
console.log(userWithoutAge);
export {};
// Output: { id: 2, name: 'David' }
// Эти utility types помогают упростить работу с типами в TypeScript и делают код более читаемым и поддерживаемым.
//# sourceMappingURL=01-utility-types.js.map