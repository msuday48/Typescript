// Arrow Functions/Lamda Functions

/*
Lamda refers to anonymous functions in programing
Lamda functions are a concise mechanism to represent anonymous functions. 
These functions are also called as Arrow functions.

There are 3 parts to a Lamda function.

1.Parametrs - A function may optinally have parametes
2. The fat Arrows notation/lamda notation ( -> )c- it is also called as the goes to operator
3. Statements - represents the function instruction set

syntax :

let variable = (parameters) =>
{
// block of code
}

variable();

*/

// Example 1: Arrow Function with no Parametrs and no Return Type
/*
let greet=():void =>
():void{
    console.log("welcome to typescript");
}
greet(); // calling the function
*/

// Example 2: Arrow Function with Parametrs and Return Type
/*
let addition =(a: number, b: number): number =>
    {
    return a + b;
}

console.log(addition(5, 3)); // calling the function and printing the result

*/

// Example 3: Arrow Functiom with implicit Return
/*
let addition=(a:number, b:number): number => a*b  //apllies only for single statement

let multiply = (a:number , b:number) : number =>a*b;

console.log(addition(5, 3)); // calling the function and printing the result
console.log(multiply(5, 3)); // calling the function and printing the result

*/

// Example 5 : Arrow Function with optional parametrs
/*
let displayDetails=(id: number, name:String, mailid?:String ): void =>
{
    console.log("ID",id);
    console.log("Name",name);
    if(mailid !== undefined)
    {
        console.log("Mail ID",mailid);
    }
}

displayDetails(123,"john", "scot@gmail.com"); // calling the function with all parameters
displayDetails(123,"scott") // calling the function without optional parameter
displayDetails(123,"scott")//compile time error because mailid is missing

 */


let DiscountCalculator = (price: number, rate : number = 0.50): void =>
{
    let discount = price * rate;
    console.log("Discount is: ", discount);
}

calculateDiscount(100, 0.30);
calculateDiscount(100); // default value of rate is 0.50


//Example  5 : Arrow function with Rest Parameters

let findElements = (...elements:(number |String)[]): number =>
{
    return elements.length;
}

console.log(findElements(3,"john",2,1,"uday")); //5 parameters
console.log(findElements(3,2,1)); //3 parametrs
console.log(findElements("john","uday")); //parametrs

