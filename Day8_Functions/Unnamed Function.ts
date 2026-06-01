//Anonoymous Function (Unnamed Function/Nameless Function)

/*
 An anonymous function is a function that does not have a name. It is often used as an argument to another function or as an immediately invoked function expression (IIFE). Anonymous functions are useful when you want to create a function on the fly without needing to give it a name.
 Instwad, it is assigned to a variable, which acts as its name.


//Syntax :

let variable = function(parameters)
{
    // function body

}

 variable(); // calling the function;
 */

 //Example 1: Anonymous function 

 /*
 let msg = function() : String
 {
    return "welcome to typescript";
 }

    console.log(msg()); // calling the function and printing the result
*/

//Example 2: Anonymous function with parameters and return type
let add = function(a: number, b: number): number {
    return a + b;
};

console.log(add(5, 3)); // calling the function and printing the result

