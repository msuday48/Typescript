// Step 1: write a signatire of functions
//ste 2 : implement a function
//step 3: calling function

//Example 1: Different parameter Types(data Types)

function getInfo(Id:number) :String;
function getInfo(name:String):String;


function getInfo(param: number|string):String 
{
      if(typeof param ==='number'){
        console.log(`user ID is$ (param)`)
      }
      else
        {
        console.log(`user name of $ (param)`);
      }
        return "Information retrieved successfully";   
}

getInfo(101);   
getInfo("Alice");    

//Example 2: Different number of parameters

function add(a: number , b:number) : number ;
function add(a:number , b:number, c:number) : number ;

function add(a:number, b:number, c?:number) : number  
{
    if(c !== undefined)
        {
        return a + b + c;
    }

    else        {
        return a + b;
    }

}

console.log(add(2, 3)); // Output: 5
console.log(add(2, 3, 4)); // Output: 9


//Example 3: Different return types

function processInput(str:String) : void ;
function processInput(num:number) : void ;

function processInput(input : String | number): String | number
{
    if(typeof input === 'string')
        {
    return input.toUpperCase();
}
else
    {
    return input * 2;
}
}

console.log(processInput("hello")); // Output: "HELLO"
console.log(processInput(5)); // Output: 10

function greet(name:String):String;
function greet(name:number):String;
function greet(ismarried: boolean):String;

function greet(value:String |number|boolean):String
{
if(typeof value === 'string')
    {
        return `Hello, ${value}!`;
    }
else if(typeof value === 'number')
    {
        return `Hello, user ${value}!`;
    }
else
    {
       let res:String = value?`married":"Single" 
       retuen res;

    }}

    console.log(greet("Alice")); 
    console.log(greet(123));
    console.log(greet(true));
    }