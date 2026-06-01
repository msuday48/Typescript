//Named Function: A function that is declared with a name

/* Syntax:
function functionName(parameter): returnType 
{
    // block of code
}

functionName();  //calling the function/invoking the function
*/


/*
//Example 1: Named Function with no parametrs no return type

function display():void 
{
    console.log("welcome to typescript");
}

display();  //celling function


// Example 2: Named Function with  parameters and  return type

function addNumbers(a: number, b: number): number
{
    return (a + b);
}

let res:number = addNumbers(2,3);
//console.log(res);

console.log(addNumbers(2,3)); //calling function and printing result
console.log(addNumbers(2,3,4)); //compile time error expected 2 parametrs , but got 3
*/

// Example 3 : Named function with Rest parameters
//Rest parametrs don't restrict the number of values that you can pass to a function

/*
function addNumbers(...nums: number[]): number
{
    let i;
    let sum: number = 0;

    for (i = 0; i < nums.length; i++) {
        sum += nums[i];
    }
    console.log("Sum of numbers is: " , sum);

}

addNumbers(1, 2);
addNumbers(1, 2, 3); // Sum of numbers is: 6
addNumbers(1, 2, 3, 4); // Sum of numbers is: 10
*/

// Example 4: Named function with Rest parametrs - multiple types
/*
function findElemnts(...elements:(number |String)[]): number
{

return elements.length;

}
console.log(findElemnts(3,"john",2,1,"uday")); //5 parameters
console.log(findElemnts(3,2,1)); //3 parametrs
console.log(findElemnts("john","uday")); //parametrs

*/
//Example  5: named function with optional parametrs

/*
function displayDetails(id: number, name:String, mailid?:String ): void
{
    console.log("ID",id);
    console.log("Name",name);
    if(mailid !== undefined)
    {
        console.log("Mail ID",mailid);
    }
}

displayDetails(123,"john", "scot@gmail.com"); //compile time error because mailid is missing
 displayDetails(123,"scott")
*/

//Example 6: Named function with default parameters

function calculateDiscount(price: number, rate : number = 0.50): void
{
    let discount:number = price * rate;
    console.log("Discount Amount: ", discount);
}   

calculateDiscount(1000,0.30); // Discount Amount: 300                       
calculateDiscount(1000); // Discount Amount: 500

