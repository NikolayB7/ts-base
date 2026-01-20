// Utility types это встроенные типы TypeScript, которые помогают манипулировать типами и создавать новые типы на основе существующих. Вот несколько примеров использования utility types:

// 1. Partial<T>
// Partial делает все свойства типа T необязательными.
interface IUser {
    id: number;
    name: string;
    age: number;
}

const partialUser: Partial<IUser> = {
    name: "Alice"
};

console.log(partialUser);
// Output: { name: 'Alice' }

// 2. Readonly<T>
// Readonly делает все свойства типа T доступными только для чтения.
const readonlyUser: Readonly<IUser> = {
    id: 1,
    name: "Bob",
    age: 30
};

// readonlyUser.age = 31; // Ошибка: нельзя изменять свойство, так как оно только для чтения

console.log(readonlyUser);
// Output: { id: 1, name: 'Bob', age: 30 }

// 3. Pick<T, K>
// Pick создает новый тип, выбирая определенные свойства из типа T.
type UserNameAndAge = Pick<IUser, 'name' | 'age'>;

const userNameAndAge: UserNameAndAge = {
    name: "Charlie",
    age: 25
};

console.log(userNameAndAge);
// Output: { name: 'Charlie', age: 25 }

// 4. Record<K, T>
// Record создает тип объекта с ключами типа K и значениями типа T.
type UserRoles = 'admin' | 'user' | 'guest';

const userRoles: Record<UserRoles, string> = {
    admin: "Has full access",
    user: "Has limited access",
    guest: "Has guest access"
};

console.log(userRoles);
// Output: { admin: 'Has full access', user: 'Has limited access', guest: 'Has guest access' }
// 5. Omit<T, K>
// Omit создает новый тип, исключая определенные свойства из типа T.
type UserWithoutAge = Omit<IUser, 'age'>;

const userWithoutAge: UserWithoutAge = {
    id: 2,
    name: "David"
};
console.log(userWithoutAge);
// Output: { id: 2, name: 'David' }

// Эти utility types помогают упростить работу с типами в TypeScript и делают код более читаемым и поддерживаемым.

