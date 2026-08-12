//==============================================================
// FUNCTION OVERLOADING
//==============================================================

/*
Definition:

Function Overloading means

-> Same function name
-> Different parameter types OR different number of parameters
-> Only ONE implementation function.

Example:

greet("John");      // String
greet(30);          // Number
greet(true);        // Boolean

All are calling the SAME function name (greet)
But with DIFFERENT parameter types.

This is called Function Overloading.
*/


//==============================================================
// STEP 1 : WRITE OVERLOAD SIGNATURES
//==============================================================

/*
These are NOT real functions.

These only tell the compiler that
greet() can be called in different ways.

Signature 1
greet(String)

Signature 2
greet(Number)

Signature 3
greet(Boolean)
*/

function greet(name:string):string;
function greet(age:number):string;
function greet(isMarried:boolean):string;

//==============================================================
// STEP 2 : IMPLEMENT THE FUNCTION
//==============================================================

/*
This is the ONLY real function.

Since greet() accepts

String
Number
Boolean

we use Union Type

string | number | boolean

Inside the function we check which datatype is passed.
*/

function greet(value:string | number | boolean):string
{

    //=============================
    // Case 1 : String
    //=============================

    if(typeof value==="string")
    {
        /*
        Function Call

        greet("John")

        value = "John"

        Output

        Hello John
        */

        return `Hello ${value}`;
    }


    //=============================
    // Case 2 : Number
    //=============================

    else if(typeof value==="number")
    {
        /*
        Function Call

        greet(30)

        value = 30

        Output

        You are 30 years old
        */

        return `You are ${value} years old`;
    }


    //=============================
    // Case 3 : Boolean
    //=============================

    else
    {
        /*
        Function Call

        greet(true)

        value = true

        Output

        Married


        Function Call

        greet(false)

        value = false

        Output

        Single
        */

        let result = value ? "Married" : "Single";

        return result;
    }

}


//==============================================================
// STEP 3 : CALLING THE FUNCTION
//==============================================================

console.log(greet("John"));

/*
Compiler checks

Is there a function

greet(String)?

YES

Execution goes to

function greet(value)

value = "John"

Output

Hello John
*/


console.log(greet(30));

/*
Compiler checks

Is there a function

greet(Number)?

YES

Execution goes to

function greet(value)

value = 30

Output

You are 30 years old
*/


console.log(greet(true));

/*
Compiler checks

Is there a function

greet(Boolean)?

YES

Execution goes to

function greet(value)

value = true

Output

Married
*/


console.log(greet(false));

/*
Compiler checks

Is there a function

greet(Boolean)?

YES

Execution goes to

function greet(value)

value = false

Output

Single
*/