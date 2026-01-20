// Абстрактные классы в TypeScript это классы, которые не могут быть инстанцированы напрямую и предназначены для служения в качестве базовых классов для других классов. Они могут содержать как абстрактные методы (без реализации), так и методы с реализацией. Абстрактные методы должны быть реализованы в подклассах.
// Пример использования абстрактных классов
class Shape {
    //viod этот метод ничего не возвращает
    displayShapeType(shapeType) {
        console.log(`This is a shape of type: ${shapeType}`);
    }
}
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius * this.radius;
    }
}
const newCircle = new Circle(5);
newCircle.displayShapeType('Circle');
console.log(newCircle.calculateArea());
class Rectangle extends Shape {
    width;
    height;
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
}
const newRectangle = new Rectangle(4, 6);
newRectangle.displayShapeType('Rectangle');
console.log(newRectangle.calculateArea());
export {};
//# sourceMappingURL=03-abstract-clases.js.map