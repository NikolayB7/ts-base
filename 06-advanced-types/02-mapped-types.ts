// Mapped types это типы, которые позволяют создавать новые типы на основе существующих типов, применяя определенные преобразования к их свойствам. Они особенно полезны для создания типов с измененными свойствами, такими как все свойства только для чтения или все свойства необязательные.
// Вот несколько примеров использования mapped types в TypeScript:

interface IPerson {
    id: number;
    name: string;
    address: string;
}

type PartialPerson = {
    [P in keyof IPerson]?: IPerson[P];
};

const partialPerson: PartialPerson = {
    name: "Alice"
};

console.log(partialPerson);
// Output: { name: 'Alice' }

type ReadonlyPerson = {
    readonly [P in keyof IPerson]: IPerson[P];
};

const readonlyPerson: ReadonlyPerson = {
    id: 1,
    name: "Bob",
    address: "123 Main St"
};

// readonlyPerson.name = "Charlie"; // Ошибка: нельзя изменять свойство, так как оно только для чтения

console.log(readonlyPerson);
// Output: { id: 1, name: 'Bob', address: '123 Main St' }

type PersonPropertiesAsStrings = {
    [P in keyof IPerson]: string;
};

const personAsStrings: PersonPropertiesAsStrings = {
    id: "1",
    name: "Charlie",
    address: "456 Elm St"
};

console.log(personAsStrings);
// Output: { id: '1', name: 'Charlie', address: '456 Elm St' }

type NullablePerson = {
    [P in keyof IPerson]: IPerson[P] | null;
};

const nullablePerson: NullablePerson = {
    id: null,
    name: "Dave",
    address: null
};