
class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        const total = this.marks.reduce((sum, mark) => {
            return sum + mark;
        }, 0);

        const average = total / this.marks.length;

        return average;
    }

    calculateGrade() {
        const average = this.calculateAverage();

        if (average >= 80) {
            return "A";
        } else if (average >= 60) {
            return "B";
        } else if (average >= 40) {
            return "C";
        } else {
            return "F";
        }
    }
}

// Creating three student objects
const student1 = new Student("Amit", [85, 90, 80]);
const student2 = new Student("Rahul", [65, 70, 60]);
const student3 = new Student("Karan", [30, 35, 40]);

const students = [student1, student2, student3];

// Displaying student results
students.forEach((student) => {
    console.log("Student Name:", student.name);
    console.log("Average Marks:", student.calculateAverage());
    console.log("Grade:", student.calculateGrade());
    console.log("-------------------------");
});
