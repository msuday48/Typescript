//A callback function : A function passed as an argument to another function and executed later. 

//Example 1:

/*
//Function that takes callback function as an parameter
function greet(name:string,callback:(message:string)=>void)
{
    console.log(name);
    callback("Hello");  // executing the callback function
}

//callback function
function showMessage(message:string)
{
    console.log(message);
}

//calling the function by passing the callback function
greet("John",showMessage); 
*/

/*
//Example2:
function sum(a:number,b:number,callback:(result:number)=>void)
{
    let result=a+b;
    callback(result);
}

//callback function
function displayResult(result:number):void
{
console.log(result);
}
sum(10,20,displayResult); 
*/

// calling the function and passing the callback function as an argument
 //Example 3 : Using an anonymous function as a callback

// Function that takes a callback as an argument 
function greet(name: string, callback: (message: string) => void) { 
   console.log(name); 
    callback("Hello"); // Calling the callback function 
}  
// Callback function 
function showMessage(message: string) { 
    console.log(message); 
}

// Calling the function by passing the callback 
greet("Pavan", showMessage); 
