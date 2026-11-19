
class BankAccount {
    // Private field
    #balance;

    constructor(initialBalance) {
        this.#balance = initialBalance;
    }

    // Deposit money
    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Deposit amount must be positive!");
        }

        this.#balance += amount;

        console.log("Deposited: Rs.", amount);
    }

    // Withdraw money
    withdraw(amount) {
        if (amount <= 0) {
            throw new Error("Withdrawal amount must be positive!");
        }

        if (amount > this.#balance) {
            throw new Error("Insufficient balance!");
        }

        this.#balance -= amount;

        console.log("Withdrawn: Rs.", amount);
    }

    // Access private balance
    getBalance() {
        return this.#balance;
    }
}

// Creating bank account
const account1 = new BankAccount(5000);

console.log("Initial Balance:", account1.getBalance());

// Valid deposit
try {
    account1.deposit(2000);
    console.log("Current Balance:", account1.getBalance());

} catch (error) {
    console.log("Error:", error.message);
}

// Valid withdrawal
try {
    account1.withdraw(1000);
    console.log("Current Balance:", account1.getBalance());

} catch (error) {
    console.log("Error:", error.message);
}

// Invalid withdrawal
try {
    account1.withdraw(10000);

} catch (error) {
    console.log("Transaction Failed:", error.message);
}

// Final balance
console.log("Final Balance:", account1.getBalance());

/*
Encapsulation:

#balance is a private field.

It cannot be accessed directly outside the class.
The balance can only be modified through deposit()
and withdraw() methods.
*/
