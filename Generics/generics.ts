/****************************************************************************************
                    TYPESCRIPT GENERICS - COMPLETE CONCEPT IN ONE PROGRAM
*****************************************************************************************

WHAT IS GENERIC?
----------------
1. Generic allows us to write reusable code.
2. Same function/class/interface can work with different datatypes.
3. Avoids duplicate code.
4. Provides Type Safety.

Without Generic:
----------------
function displayString(value:string){}
function displayNumber(value:number){}
function displayBoolean(value:boolean){}

3 functions required.

With Generic:
-------------
function display<T>(value:T){}

Single function handles all datatypes.

*****************************************************************************************/


//========================================================================================
// 1. GENERIC FUNCTION
//========================================================================================
// Theory:
// Generic function can accept any datatype.
// Datatype is decided while calling the function.

function display<T>(value:T):T
{
    return value;
}

console.log(display<string>("John"));
console.log(display<number>(100));
console.log(display<boolean>(true));

/*
Output:
John
100
true
*/


//========================================================================================
// 2. WHY GENERICS?
//========================================================================================

// Without Generic

function showName(name:string)
{
    console.log(name);
}

function showAge(age:number)
{
    console.log(age);
}

// Separate functions required


// With Generic

function showData<T>(data:T)
{
    console.log(data);
}

showData("John");
showData(30);
showData(true);

/*
One function handles all datatypes.
*/


//========================================================================================
// 3. GENERIC WITH MULTIPLE TYPES
//========================================================================================
// Theory:
// More than one datatype can be handled.

function employee<K,V>(id:K,name:V)
{
    console.log("ID:",id);
    console.log("Name:",name);
}

employee<number,string>(101,"John");

employee<string,string>("EMP102","Smith");


/*
Output:
ID:101
Name:John

ID:EMP102
Name:Smith
*/


//========================================================================================
// 4. GENERIC CLASS
//========================================================================================
// Theory:
// Same class can store string, number, boolean etc.

class Box<T>
{
    data:T;

    constructor(data:T)
    {
        this.data=data;
    }

    display()
    {
        console.log(this.data);
    }
}

let box1=new Box<string>("Playwright");
box1.display();

let box2=new Box<number>(500);
box2.display();

let box3=new Box<boolean>(true);
box3.display();

/*
Same class
Different datatypes
*/


//========================================================================================
// 5. GENERIC INTERFACE
//========================================================================================
// Theory:
// Interface can also use Generic.

interface Employee<T>
{
    id:T;
}

let emp1:Employee<number>={
    id:101
};

let emp2:Employee<string>={
    id:"EMP101"
};

console.log(emp1.id);
console.log(emp2.id);


//========================================================================================
// 6. GENERIC ARRAY
//========================================================================================
// Theory:
// Array can hold specific datatype.

let numbers:Array<number>=[10,20,30];

let names:Array<string>=["John","Smith"];

console.log(numbers);
console.log(names);

/*
Array<number>
Only numbers allowed

Array<string>
Only strings allowed
*/


//========================================================================================
// 7. GENERIC CONSTRAINT
//========================================================================================
// Theory:
// Restrict Generic to specific datatypes.

function printValue<T extends string | number>(value:T)
{
    console.log(value);
}

printValue("John");
printValue(100);

//printValue(true);

/*
Error

Because:

T extends string | number

Only String OR Number allowed

Boolean NOT allowed
*/


//========================================================================================
// 8. GENERIC CONSTRAINT USING INTERFACE
//========================================================================================
// Theory:
// Object must contain required properties.

interface Person
{
    name:string;
}

function printPerson<T extends Person>(obj:T)
{
    console.log(obj.name);
}

printPerson({
    name:"John"
});

printPerson({
    name:"Smith",
    age:30
});

/*
Valid

Because both objects contain
name property.
*/


//========================================================================================
// 9. GENERIC METHOD INSIDE CLASS
//========================================================================================
// Theory:
// Class method can have its own Generic.

class Calculator
{
    displayData<T>(value:T)
    {
        console.log(value);
    }
}

let cal=new Calculator();

cal.displayData("Playwright");
cal.displayData(500);
cal.displayData(true);


/*
Output:
Playwright
500
true
*/


//========================================================================================
// 10. DEFAULT GENERIC TYPE
//========================================================================================
// Theory:
// If datatype not supplied,
// default datatype is used.

class Student<T=string>
{
    data:T;

    constructor(data:T)
    {
        this.data=data;
    }
}

let s1=new Student("John");

console.log(s1.data);

/*
Default type = string
*/


//========================================================================================
// 11. KEYOF GENERIC
//========================================================================================
// Theory:
// Used to access object properties safely.

function getProperty<T,K extends keyof T>
(
    obj:T,
    key:K
)
{
    return obj[key];
}

let user={
    id:101,
    name:"John",
    city:"Bangalore"
};

console.log(getProperty(user,"id"));

console.log(getProperty(user,"name"));

console.log(getProperty(user,"city"));


//========================================================================================
// 12. REAL-TIME API RESPONSE GENERIC
//========================================================================================
// Theory:
// Very common in Playwright API Automation.

class ApiResponse<T>
{
    data:T;

    constructor(data:T)
    {
        this.data=data;
    }

    showResponse()
    {
        console.log(this.data);
    }
}

let response=
new ApiResponse<{id:number,name:string}>
(
{
    id:101,
    name:"John"
}
);

response.showResponse();


//========================================================================================
// GENERIC DATATYPE RULES
//========================================================================================

/*

1.

<T>

Any datatype allowed

Examples:

display("John")
display(100)
display(true)

----------------------------------------------------

2.

<T extends string>

Only String allowed

display("John")    Valid

display(100)       Error

display(true)      Error

----------------------------------------------------

3.

<T extends number>

Only Number allowed

display(100)       Valid

display("John")    Error

display(true)      Error

----------------------------------------------------

4.

<T extends boolean>

Only Boolean allowed

display(true)      Valid

display("John")    Error

display(100)       Error

----------------------------------------------------

5.

<T extends string | number>

Only String OR Number allowed

display("John")    Valid

display(100)       Valid

display(true)      Error

----------------------------------------------------

6.

<T extends string | number | boolean>

String, Number, Boolean allowed

display("John")    Valid

display(100)       Valid

display(true)      Valid

----------------------------------------------------

*/


//========================================================================================
// INTERVIEW DEFINITION
//========================================================================================

/*

GENERIC:

A Generic is a feature in TypeScript that allows us
to write reusable and type-safe code which works
with multiple datatypes without duplicating code.

Benefits:
---------
1. Code Reusability
2. Type Safety
3. Less Code
4. Better Maintainability

Can be used with:
-----------------
1. Function
2. Class
3. Interface
4. Method
5. Array

*/