/*
1. class
2.Read only Properties
3.Optional property

4.static properties and methods
// 1) static properties/methods are common/shared all the objects
2) static properties/methods are accessed using class name, not object reference
3) static propereties / methods can be modified using any object reference, but it will change for all the objects because static members are shared by all the objects
4)we cannot use this for static properties, instead we can class name
*/
class Student {
    // 1. Properties
    readonly studentId: number; // Read-only property (assigned in constructor)
    name: string;               // Regular property
    email?: string;             // Optional property (marked with ?)

    // 2. Static property - Shared by all instances
    static schoolName: string = "ABC University";

    // 3. Constructor
    constructor(studentId: number, name: string, email?: string) {
        this.studentId = studentId;
        this.name = name;
        this.email = email;
    }

    // 4. Regular Method
    displayInfo(): void {
        console.log(`--- Student Info ---`);
        console.log(`Student ID: ${this.studentId}`);
        console.log(`Name: ${this.name}`);
        console.log(`School: ${Student.schoolName}`); // Access static property using Class name

        if (this.email) {
            console.log(`Email: ${this.email}`);
        } else {
            console.log("Email: Not provided");
        }
        console.log("schoolNAME:", Student.schoolName); //access static property using student(class name)
    }

    // 5. Static Method - To change the school name for all students
    static changeSchoolName(newName: string): void {
        Student.schoolName = newName;
    }
}

// --- Usage ---

// Creating instances
let s1 = new Student(101, "John", "john@example.com");
let s2 = new Student(102, "Alice"); // Email is optional, so we can omit it

// Display initial info
s1.displayInfo();
s2.displayInfo();

// Changing the static variable
console.log("\nChanging school name globally...");
Student.changeSchoolName("XYZ University");

// Observe that both instances reflect the change
s1.displayInfo();
s2.displayInfo();

//change the school Name using static method

Student.changeSchoolName("PQR University"); //error because static method should be accessed using class name, not object reference   

//Display student info
console.log("Displaying student info after charging school name")
s1.displayInfo();
s2.displayInfo();
    // s1.schoolName="xyz";