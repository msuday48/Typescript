let numbers: number[]=[1,2.3,4,5];

let fruites: String[]=["apple","banana","orange"];
/*
console.log("Numbers array:",numbers); //{1,2.3,4,5}
console.log("Fruites array:",fruites); //Output: ["apple","banana","orange"]

//length - attribute (Not a method)

console.log("Length of numbers array:",numbers.length);  //3
console.log("Length of fruites array:",fruites.length); //4

//push() - Adds single/multiple elements to the end of an array
//Syntx: array.push(elemnt1, ..., elementN)

*/

numbers.push(6,7,8)
//console.log("Numbers array after push:",numbers); //Output: [1,2.3,4,5,6,7,8]
fruites.push("grapes","mango");
//console.log("Fruites array after push:",fruites); //Output: ["apple","banana","orange","grapes","mango"]

/*
//2.pop() - removes the last element from an array and returns it
//Syntax: array.pop()
let lastfruit=fruites.pop(); //Output: "mango"
console.log("Fruites array after pop:",fruites); //Output: ["apple","banana","orange","grapes"]
console.log("Last fruit removed:",lastfruit); //Output: "mango"

//3.shift() - removes the first element from an array and returns it
//Syntax: array.shift()
let firstNumber=numbers.shift(); //Output: 1
console.log("Numbers array after shift:",numbers); //Output: [2.3,4,5,6,7,8]
console.log("First number removed:",firstNumber); //Output: 1

//4. unshift() - Adds single/multiple elements to the beginning of an array
//Syntax: array.unshift(element1, ..., elementN)

fruites.unshift("kiwi","strawberry");
console.log("Fruites array after unshift:",fruites); //Output: ["kiwi","strawberry","apple","banana","orange","grapes"] 
 
//5. concat() - Merges two or more arrays and returns a new array
//Syntax: array1.concat(array2, ..., arrayN)

let concatenatedNumbers=numbers.concat([9,10],[11,12]);

console.log("concatenated numbers array:",concatenatedNumbers); //Output: [2.3,4,5,6,7,8] (original array remains unchanged)

//6. slice() - Extracts a section of an array
//starting insex starts from zero
//Ending index will be exlusive . ex: if 3 is Ending index it will consider2
//yntax: array.slice(startIndex, endIndex)

let extractedArray = fruites.slice(1,3);
console.log("After slice()" , extractedArray); //Output: ["strawberry","apple"]

//7.splice() - add/removes elemnts from an array(from everywhere)
//syntax : array.splice(startIndex, deleteCount, item1, item2, ... itemN)

console.log("current lements in fruits array: " , fruites); //Output: ["kiwi","strawberry","apple","banana","orange","grapes"]

//EX 1
// splice adding the values
let removedfruits=fruites.splice(2,2,"watermelon","papaya");
console.log("Fruites array after splice:",fruites); //Output: ["kiwi","strawberry","watermelon","papaya","orange","grapes"]
console.log("Removed fruits:",removedfruits); //Output: ["apple","banana"]

// ex2:

fruites.splice(1,0,'pineapple', 'grape')
console.log("Fruites array after splice:",fruites); //Output: ["kiwi","pineapple","grape","strawberry","watermelon","papaya","orange","grapes"]

//splice deleting the values

let deletedFruits=fruites.splice(3,3);
console.log("Fruites array after splice:",fruites); //Output: ["kiwi","pineapple","grape","orange","grapes"]
console.log("Deleted fruits:",deletedFruits); //Output: ["strawberry","watermelon","papaya"]

//8. indexOf() - Finds the index of an elemnt, if elemnt not found the return -1
//syntax : array.indexof(SearchElement) (or) array.indexof(searchElemnt, starting index)

//Ex : 1
let bananaIndex=fruites.indexOf("banana");
console.log("Index of banana", bananaIndex); //3

//Ex 2:
let papayaIndex = fruites.indexOf("papaya");
console.log("index of papaya" , papayaIndex);

//Ex3
bananaIndex=fruites.indexOf("banana",2);
console.log("index of banana", bananaIndex);

//9. includes() - checks if an elemnt exists

//true or false

//syntax : array.includes(searchElemnt, from element)

let isAppleExist= fruites.includes('apple');
console.log(" Does fruites include apple", isAppleExist); //False

let isBannaExist = fruites.includes("apple");
console.log("does fruites include apple" ,isBannaExist); //true

//10. to String() -converts array to String
//syntax array.to String()
*/

/*

