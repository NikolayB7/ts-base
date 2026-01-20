//Модификаторы доступа в TypeScript
//Это ключевые слова, которые определяют видимость и доступность свойств и методов класса.
//В TypeScript есть три основных модификатора доступа: public, private и protected.
class BankAccount {
    id;
    accountNumber; // Доступно везде
    balance; // Доступно только внутри класса
    ownerName; // Доступно внутри класса и его подклассов
    constructor(id, accountNumber, ownerName, initialBalance) {
        this.id = id;
        this.accountNumber = accountNumber;
        this.ownerName = ownerName;
        this.balance = initialBalance;
    }
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Deposited: $${amount}. New balance: $${this.balance}`);
        }
        else {
            console.log("Deposit amount must be positive.");
        }
    }
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            console.log(`Withdrew: $${amount}. New balance: $${this.balance}`);
        }
        else {
            console.log("Invalid withdrawal amount.");
        }
    }
    getBalance() {
        return this.balance;
    }
}
const account = new BankAccount(1, "123456789", "John Doe", 1000);
account.deposit(500);
console.log(`Account Balance: $${account.getBalance()}`);
account.withdraw(200);
console.log(`Account Balance: $${account.getBalance()}`);
export {};
// account.balance = 2000; // Ошибка: свойство balance является приватным и недоступно извне класса
// console.log(account.ownerName); // Ошибка: свойство ownerName является защищенным и недоступно извне класса
//# sourceMappingURL=02-access-modifiers.js.map