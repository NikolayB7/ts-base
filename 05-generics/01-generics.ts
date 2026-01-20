// Generic это спопсоб писать универсальный код который работает с разными типами но при этом остается "безопасным"

interface IBox<T>{
    value: T
}

const numberBox: IBox<number> = {
    value: 123
}

const stringBox: IBox<string> = {
    value: "test"
}

type Pair<T,U> = {
    first: T,
    second: U
}

const pair: Pair<string,number> = {
    first: 'age',
    second: 30
}


console.log(numberBox)
console.log(stringBox)
console.log(pair);