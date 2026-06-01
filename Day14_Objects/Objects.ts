// ============================================================
//         OBJECTS IN TYPESCRIPT — ALL 4 CONCEPTS
// ============================================================
// An Object is a collection of key-value pairs.
// It contains:
//   → Properties  (variables that store data)
//   → Methods     (functions that define behaviour)
//
// 4 Ways to create objects in TypeScript:
//   1. Object Type        — directly define values, TS infers types
//   2. Inline Type Object — explicitly define types at declaration
//   3. Type Alias         — reusable named type (+ intersection types)
//   4. Classes            — blueprint with constructor and methods
// ============================================================


// ============================================================
// CONCEPT 1 — OBJECT TYPE
// ============================================================
// Just write the object directly.
// TypeScript automatically INFERS the type of each property.
// No need to declare types explicitly.
// ============================================================

let employee = {
    name:   "John",        // TypeScript infers → string
    age:    30,            // TypeScript infers → number
    salary: 5000,          // TypeScript infers → number
    job:    "Engineer",    // TypeScript infers → string

    // method: a function stored as a property
    // 'this' refers to the employee object itself
    getDetails: function () {
        return `${this.name} is a ${this.job} earning ${this.salary}`;
        //      ↑ use ${} for template literals — NOT $() or $ ()
    }
};

// ── Accessing properties — Approach 1: Dot Notation ──────────
console.log(employee.name);           // John
console.log(employee.salary);         // 5000
console.log(employee.getDetails());   // John is a Engineer earning 5000

// ── Accessing properties — Approach 2: Bracket Notation ──────
// Use when the property name is stored in a variable,
// or has spaces/special characters.
console.log(employee["name"]);          // John
console.log(employee["salary"]);        // 5000
console.log(employee["getDetails"]());  // John is a Engineer earning 5000

// ── Dynamic key access (only bracket notation works here) ────
let key = "job";
console.log(employee[key]);  // Engineer  ← dot notation can't do this

// ── Modifying a property ──────────────────────────────────────
employee.job = "Manager";              // reassign value
console.log("Modified job:", employee.job);  // Modified job: Manager


// ============================================================
// CONCEPT 2 — INLINE TYPE OBJECT
// ============================================================
// Explicitly define the shape (type) right at the variable.
// Two parts separated by  =
//   LEFT  side (after :) → TYPE DEFINITION — describes the shape
//   RIGHT side (after =) → ACTUAL VALUE    — the real data
// TypeScript enforces: the value MUST match the declared shape.
// ============================================================

let student: {
    name:       string,       // property type
    age:        number,       // property type
    grade:      string,       // property type
    getsummary: () => string  // method type: no args → returns string
} = {
    name:  "Scott",
    age:   15,
    grade: "A",
    getsummary: function () {
        return `${this.name} is ${this.age} years old — Grade ${this.grade}`;
    }
};

console.log(student.getsummary());
// Output: Scott is 15 years old — Grade A

// ── TypeScript enforces the shape — errors caught at compile time ──
/*
let badStudent: {
    name:  string,
    age:   number,
    grade: string
} = {
    name:  "Tom",
    age:   "fifteen",  // ❌ ERROR: string not assignable to number
    // grade missing   // ❌ ERROR: property 'grade' is missing
};
*/

// ── PROBLEM with Inline Types: Repetition ──────────────────────
// Every new student forces you to copy-paste the FULL type block.
// If you add a new field (e.g. email), you must update EVERY variable.

let student2: {
    name:       string,
    age:        number,
    grade:      string,
    getsummary: () => string   // ← must repeat this entire block ❌
} = {
    name:  "John",
    age:   16,
    grade: "B",
    getsummary: function () {
        return `${this.name} is ${this.age} years old — Grade ${this.grade}`;
    }
};

console.log(student2.getsummary());
// Output: John is 16 years old — Grade B

// SOLUTION → use Type Alias (Concept 3 below)


// ============================================================
// CONCEPT 3A — TYPE ALIAS
// ============================================================
// Define the shape ONCE using the 'type' keyword.
// Reuse it for every object — change in one place = updates everywhere.
// ============================================================

// Define the type ONCE
type Product = {
    name:    string,
    price:   number,
    getInfo: () => string
};

// Reuse for multiple objects — no repetition ✅
let book1: Product = {
    name:  "Learn Java",
    price: 300,
    getInfo: function () {
        return `${this.name} costs ₹${this.price}`;
    }
};

let book2: Product = {
    name:  "Learn Python",
    price: 500,
    getInfo: function () {
        return `${this.name} costs ₹${this.price}`;
    }
};

let book3: Product = {
    name:  "Learn TypeScript",
    price: 450,
    getInfo: function () {
        return `${this.name} costs ₹${this.price}`;
    }
};

console.log(book1.getInfo());   // Learn Java costs ₹300
console.log(book2.getInfo());   // Learn Python costs ₹500
console.log(book3.getInfo());   // Learn TypeScript costs ₹450

// ── Optional properties using ? ───────────────────────────────
type Employee = {
    name:   string,
    age:    number,
    email?: string    // ? → this property is optional, can be skipped
};

let emp1: Employee = { name: "Alice", age: 28 };                        // ✅ email skipped
let emp2: Employee = { name: "Bob",   age: 32, email: "bob@mail.com" }; // ✅ email provided

// ── Union Type using | ─────────────────────────────────────────
// A variable that can hold MORE THAN ONE type
type ID = string | number;

let userId1: ID = 101;        // ✅ number allowed
let userId2: ID = "ABC123";   // ✅ string allowed
// let userId3: ID = true;    // ❌ ERROR: boolean not in the union

// Restrict to specific values only (string literals)
type Grade = "A" | "B" | "C" | "D" | "F";

let g1: Grade = "A";   // ✅
let g2: Grade = "B";   // ✅
// let g3: Grade = "Z"; // ❌ ERROR: "Z" is not in the union


// ============================================================
// CONCEPT 3B — INTERSECTION TYPES  ( & )
// ============================================================
// Combine multiple types into ONE using &.
// The resulting type MUST have ALL properties from ALL combined types.
// Think of it as: PersonalInfo AND ContactInfo AND more...
// ============================================================

type PersonalInfo = { name: string, age: number };
type ContactInfo  = { email: string, phone: number };

// Candidate must have ALL fields from BOTH types + the method
type Candidate = PersonalInfo & ContactInfo & {
    getContactInfo: () => string
    //  ↑ must be inside the & chain — NOT after a semicolon outside
};

let cand: Candidate = {
    name:  "Alice",
    age:   30,
    email: "alice@example.com",
    phone: 1234567890,
    getContactInfo: function () {
        return `${this.name} → ${this.email} | ${this.phone}`;
    }
};

console.log(cand.getContactInfo());
// Output: Alice → alice@example.com | 1234567890

// ── What happens if you miss a property? ──────────────────────
/*
let cand2: Candidate = {
    name:  "Bob",
    age:   25
    // ❌ ERROR: Property 'email' is missing
    // ❌ ERROR: Property 'phone' is missing
    // ❌ ERROR: Property 'getContactInfo' is missing
};
*/


// ============================================================
// CONCEPT 4 — CLASSES
// ============================================================
// A Class is a BLUEPRINT for creating objects.
// It bundles properties + methods together.
// Objects are created using the 'new' keyword.
//
// Anatomy of a class:
//   1. Properties   → declare fields and their types
//   2. Constructor  → runs automatically when 'new' is called
//   3. Methods      → the behaviour/actions of the object
//   4. 'this'       → refers to the current object instance
// ============================================================

class Person {

    // 1. Properties — declare data fields with types
    ssn:       string;
    firstname: string;
    lastname:  string;

    // 2. Constructor — called when 'new Person(...)' is used
    //    Receives arguments and assigns them to the properties
    constructor(ssn: string, firstname: string, lastname: string) {
        this.ssn       = ssn;          // 'this' = current object
        this.firstname = firstname;
        this.lastname  = lastname;
    }

    // 3. Methods — actions the object can perform
    getFullName(): string {
        return `${this.firstname} ${this.lastname}`;
        //      ↑ 'this' accesses the current object's properties
    }

    getDetails(): string {
        return `SSN: ${this.ssn}, Name: ${this.getFullName()}`;
        //                                ↑ calling own method via this
    }
}

// ── Creating objects (instances) from the class ───────────────
// Each 'new Person(...)' call creates a SEPARATE independent object
let person1 = new Person("123-45-6789", "John", "Doe");
let person2 = new Person("987-65-4321", "Jane", "Smith");
let person3 = new Person("456-78-9012", "Sam",  "Wilson");

console.log(person1.getDetails()); // SSN: 123-45-6789, Name: John Doe
console.log(person2.getDetails()); // SSN: 987-65-4321, Name: Jane Smith
console.log(person3.getDetails()); // SSN: 456-78-9012, Name: Sam Wilson

// ── Accessing properties of a class instance ─────────────────
console.log(person1.firstname);      // John
console.log(person2.getFullName());  // Jane Smith


// ============================================================
// QUICK COMPARISON — ALL 4 APPROACHES
// ============================================================
//
//  Approach          | Define Type  | Reusable | Best For
//  ─────────────────────────────────────────────────────────
//  1. Object Type    | Inferred     | ❌        | Quick one-off objects
//  2. Inline Type    | At variable  | ❌        | Single typed object
//  3. Type Alias     | Separate     | ✅        | Multiple same-shaped objects
//  4. Class          | Separate     | ✅        | Objects with shared logic
//                                                 and constructor setup
//
// KEY RULE:
//   → Template literals ALWAYS need backticks ` ` and ${ }
//   → NEVER use $() or $ () — those are plain text, not expressions
//
// ============================================================