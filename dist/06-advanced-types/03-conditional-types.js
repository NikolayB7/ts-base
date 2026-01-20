// conditional types это типы, которые зависят от условия. Они позволяют создавать типы, которые выбираются на основе других типов. Синтаксис условных типов выглядит следующим образом: T extends U ? X : Y, где если тип T является подтипом типа U, то выбирается тип X, иначе выбирается тип Y.
// Вот несколько примеров использования conditional types в TypeScript:
function getString() {
    return "Hello, TypeScript!";
}
function getNumber() {
    return 42;
}
export {};
//# sourceMappingURL=03-conditional-types.js.map