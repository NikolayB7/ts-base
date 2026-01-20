//Enums (перечисление) - это способ определения набора именованных констант, которые могут быть числовыми или строковыми.
// Пример числового перечисления
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 1] = "Up";
    Direction[Direction["Down"] = 2] = "Down";
    Direction[Direction["Left"] = 3] = "Left";
    Direction[Direction["Right"] = 4] = "Right";
})(Direction || (Direction = {}));
let move = Direction.Up;
console.log(Direction[1]); // Вывод: Up
console.log(Direction[Direction.Right]); // Вывод: Right
const direction = 3;
console.log(direction); // Вывод: 3
console.log(move); // Вывод: 1
// Пример строкового перечисления
var Color;
(function (Color) {
    Color["Red"] = "RED";
    Color["Green"] = "GREEN";
    Color["Blue"] = "BLUE";
})(Color || (Color = {}));
let favoriteColor = Color.Green;
console.log(favoriteColor); // Вывод: GREEN
// Пример использования перечисления для статусов
var ReadingStatus;
(function (ReadingStatus) {
    ReadingStatus["NotStarted"] = "Not Started";
    ReadingStatus["InProgress"] = "In Progress";
    ReadingStatus["Completed"] = "Completed";
})(ReadingStatus || (ReadingStatus = {}));
let bookStatus = ReadingStatus.InProgress;
console.log(bookStatus); // Вывод: In Progress
//Пользовательские значения
var HttpStatus;
(function (HttpStatus) {
    HttpStatus[HttpStatus["OK"] = 200] = "OK";
    HttpStatus[HttpStatus["BadRequest"] = 400] = "BadRequest";
    HttpStatus[HttpStatus["NotFound"] = 404] = "NotFound";
    HttpStatus[HttpStatus["InternalServerError"] = 500] = "InternalServerError";
})(HttpStatus || (HttpStatus = {}));
let responseStatus = HttpStatus.NotFound;
console.log(responseStatus); // Вывод: 404
//Смешанные перечисления
var MixedEnum;
(function (MixedEnum) {
    MixedEnum["Yes"] = "YES";
    MixedEnum[MixedEnum["No"] = 0] = "No";
    MixedEnum["Maybe"] = "MAYBE";
    MixedEnum[MixedEnum["Unknown"] = -1] = "Unknown";
})(MixedEnum || (MixedEnum = {}));
let answer = MixedEnum.Maybe;
console.log(answer); // Вывод: MAYBE
// Использование перечислений в функциях
function getDirectionName(direction) {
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
export {};
//# sourceMappingURL=03-enums.js.map