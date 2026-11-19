
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(this.name + " is performing general employee tasks.");
    }
}

class Manager extends Employee {
    constructor(name, department) {
        super(name, department);
    }

    // Overriding parent class method
    work() {
        console.log(this.name + " is managing the " + this.department + " department.");
    }
}

// Creating objects
const employee1 = new Employee("Amit", "Development");
const manager1 = new Manager("Rahul", "HR");

// Runtime polymorphism
const employees = [employee1, manager1];

employees.forEach((employee) => {
    console.log("Name:", employee.name);
    console.log("Department:", employee.department);

    employee.work();

    console.log("-------------------------");
});

/*
Runtime Polymorphism:

Both objects call the same method work().

However:
Employee object executes Employee's work().
Manager object executes Manager's overridden work().

The method implementation depends on the actual object.
*/
