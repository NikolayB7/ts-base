// conditional types это типы, которые зависят от условия. Они позволяют создавать типы, которые выбираются на основе других типов. Синтаксис условных типов выглядит следующим образом: T extends U ? X : Y, где если тип T является подтипом типа U, то выбирается тип X, иначе выбирается тип Y.
// Вот несколько примеров использования conditional types в TypeScript:

// Пример 1: Простое использование условных типов
type IsString<T> = T extends string ? true : false;

type Test1 = IsString<string>; // Результат будет true
type Test2 = IsString<number>; // Результат будет false

type FilterString<T> = T extends string ? T : never;
type MixedTypes = "a" | 1 | "b" | 2 | "c" | 3;
type OnlyStrings = FilterString<MixedTypes>; // Результат будет "a" | "b" | "c"


type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

type FuncType = (x: number, y: number) => string;
type ResultType = ReturnType<FuncType>; // Результат будет string

function getString(): string{
    return "Hello, TypeScript!";
}

function getNumber(): number{
    return 42;
}

type Func1ReturnType = ReturnType<typeof getString>; // Результат будет string
type Func2ReturnType = ReturnType<typeof getNumber>; // Результат будет number

// Пример 2: Использование условных типов с обобщениями
type ElementType<T> = T extends (infer U)[] ? U : T;
type ArrayType = number[];
type SingleType = string;

type ResultArrayType = ElementType<ArrayType>; // Результат будет number
type ResultSingleType = ElementType<SingleType>; // Результат будет string
