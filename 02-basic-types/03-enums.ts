//Enums (перечисление) - это способ определения набора именованных констант, которые могут быть числовыми или строковыми.

// Пример числового перечисления
enum Direction {
    Up = 1,
    Down,
    Left,
    Right
}

let move: Direction = Direction.Up;
console.log(Direction[1]) // Вывод: Up
console.log(Direction[Direction.Right]); // Вывод: Right
const direction: Direction = 3;
console.log(direction) // Вывод: 3
console.log(move); // Вывод: 1

// Пример строкового перечисления
enum Color {
    Red = "RED",
    Green = "GREEN",
    Blue = "BLUE"
}

let favoriteColor: Color = Color.Green;
console.log(favoriteColor); // Вывод: GREEN

// Пример использования перечисления для статусов
enum ReadingStatus {
    NotStarted = "Not Started",
    InProgress = "In Progress",
    Completed = "Completed"
}

let bookStatus: ReadingStatus = ReadingStatus.InProgress;
console.log(bookStatus); // Вывод: In Progress

//Пользовательские значения

enum HttpStatus {
    OK = 200,
    BadRequest = 400,
    NotFound = 404,
    InternalServerError = 500
}

let responseStatus: HttpStatus = HttpStatus.NotFound;
console.log(responseStatus); // Вывод: 404

//Смешанные перечисления
enum MixedEnum {
    Yes = "YES",
    No = 0,
    Maybe = "MAYBE",
    Unknown = -1
}

let answer: MixedEnum = MixedEnum.Maybe;
console.log(answer); // Вывод: MAYBE

// Использование перечислений в функциях
function getDirectionName(direction: Direction): string {
    switch (direction) {
        case Direction.Up:
            return "Up";
        case Direction.Down:
            return "Down";
        case Direction.Left:
            return "Left";
        case Direction.Right:
            return "Right";
        default:
            return "Unknown direction";
    }
}

console.log(getDirectionName(Direction.Left)); // Вывод: Left