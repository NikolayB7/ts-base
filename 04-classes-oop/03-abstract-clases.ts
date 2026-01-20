// Абстрактные классы в TypeScript это классы, которые не могут быть инстанцированы напрямую и предназначены для служения в качестве базовых классов для других классов. Они могут содержать как абстрактные методы (без реализации), так и методы с реализацией. Абстрактные методы должны быть реализованы в подклассах.

// Пример использования абстрактных классов

abstract class Shape {
    // Абстрактный метод, который должен быть реализован в подклассах
    abstract calculateArea(): number;
    //viod этот метод ничего не возвращает

    displayShapeType(shapeType: string): void {
        console.log(`This is a shape of type: ${shapeType}`);
    }
}

interface ICircleProperties {
    radius: number;
}

class Circle extends Shape implements ICircleProperties {
    radius: number;

    constructor(radius: number) {
        super();
        this.radius = radius;
    }

    calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}

const newCircle = new Circle(5);
newCircle.displayShapeType('Circle')
console.log(newCircle.calculateArea());

interface IRectungleProperties {
    width: number;
    height: number;
}
class Rectangle extends Shape implements IRectungleProperties {
    width: number;
    height: number;

    constructor(width: number, height: number) {
        super();
        this.width = width;
        this.height = height;
    }

    calculateArea(): number {
        return this.width * this.height;
    }
}

const newRectangle = new Rectangle(4, 6);
newRectangle.displayShapeType('Rectangle')
console.log(newRectangle.calculateArea());

