// forEach(), map(), filter(), reduce(), some(), every() 

// forEach() - Executes a function once for each array element
// it takes function as a parameter

//Syntax: array.forEach(function(currentValue,index,array){})

//currentvalue - the current elemnt being processed in the array.
//index(optional) - the index of the current element being processed in the array.
//array(optional) - the array the current element belongs to.

// Ex1 : Get index of all fruites along the value
/*

let fruites: String[]= ["Apple", "Banana", "orange", "mango", "kiwi"];

console.log("printing fruites along with index for loop");

for(let i in fruites)   //i reperesents indexes element in array
    {
    console.log(i, fruites[i]); // index along with value

}

//using arraow function
fruites.forEach((element,index)  =>  //for element takes current elemnt and index of thet element  
{
    console.log(`$(index)`,`$(element)`); // index along with value
});

//Ex2 : 
fruites.forEach((element) =>{
     console.log(element.toUpperCase())
});

*/

//=====================================================================================================================

// 2.map(create a new array with the result of calling the fuction on every elemnt of an array)


//syntax : array.map(function(currentValue, index , array){})

let numbers:number[]=[1,2,3,4,5];
/*
let squaredNumbers=numbers.map(function(element){
    return(element * element);
})


console.log("original array:", numbers)
console.log("sqaured numbers:", squaredNumbers)
*/

//Ex2: Double each number[1,2,3,4,5]  ----> [2,4,6,8,10]
/*
let doubledValues = numbers.map((element)=>{
    return (element * 2)
})
*/

/*
let doubledValues = numbers.map((elemnt) => elemnt*2)  //if you have single reurn statement inside the arrow function then() and 'return' statemnts are optional.

console.log("Doubled Numbers ", doubledValues); //output [2,4,6,8,10]
*/

//=========================================================================================================

// 3.filter() - creates a new array with all the lements that pass/satisfy the function

// It takes function as a parameter

//Returns either same or fewer of elemnts compared to original array


//Syntax : array .filter(function(currentvalue , index , array){})

//Ex 1 : get the only even numbers from an array

/*
let evenNumbers=numbers.filter( (num)=>{
    return (num%2==0)
})
    */


/*
let evenNumbers=numbers.filter((num)=>num%2==0)

console.log("Even numbers:" , evenNumbers)
*/

//=================================================================================

//4.reduce -Applies a function on every elemnt of an array and returns  a single value

//syntax: array.reduce(function(accumulator, currentvalue, index, array){})

// accumlator - The accumalted value from previous iteration
// currentVlue - The current elemnt being processed
// accumulator, currentvalue both are mandatory

//Ex1 : Get the total sum of all the elements in an array

/*
let total = 0;

for(let 1=0;i<numbers.length;i++)
{
total=taotal_numbers[i]; //1 2 3 6 10  // total is accumlator

}

console.log("sum of all the numbers", total); //15
}

*/

//using reduce method
/*
let rescueResult = numbers.reduce((total,element) => (total+element),0); // by default total value is 0, heree 0 is default accumlator, from 0 it starts;

console.log("sum of elemnts in array" , rescueResult) //15
*/

//===========================================================================================

// 5. some() - Checks if any elemnt satisfies a condition
// Retuns true if at least one element passes the condition, else false

// Syntax : array.some(function(currentValue, index , array){})

// Ex 1: check array contains negitive values
/*
 let hasNegative=numbers.some((element)=> element<0);

 console.log("Does array contains positive ?", hasNegative); // false
*/

/*
 let hasPositive=numbers.some((element)=> element<0);

 console.log("Does array contains positive ?", hasPositive); // true
*/

//===================================================================================

// 6. every() - Checks if all elements satisfy a condition
// Returns true if all elements pass the condition , else false

//Syntax : array.every(function(currentValue, index, array){})

// Ex1 : 
let allEven=numbers.every((elemnt)=>elemnt%2==0);
console.log("Are all numbers are even?", allEven) // false

