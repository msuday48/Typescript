/*

Arrays in Typescript
---------------------

- An array is a special type of variable that stores multiple values
- The value can be of the same data type or different data types.
- Arrays are declared using  or the generic "Arrays<T>" type
- Indexing starts from 0
- Arrays are an ordered collectiuon of elements

*/

//Approach  1 : using lireal
/*
let names: String [] =[]; //declaration

//Intialization/assiging values

names[0] ="john";
names[1] ="scott";
names[2] ="uday";
names[3] ="michael";
*/

// Declaration and initialization
let names: string[] = ["john", "scott", "uday", "michael"];

console.log(names);

// Approach 2: using the generic array type
let empName: Array<string> = ["mohan", "suresh", "ramesh", "rajesh"];
let empIds: Array<number> = [101, 102, 103, 104];
let data: Array<any> = [101, "john", true, 10.5];
let empdata: Array<string | number> = ["uday", 1, "kiran", 2, "msa", 3];
let mixedData: Array<any> = [101, "john", true, 10.5];

console.log(empName);

// Example 1: Iterating over an array using a traditional for loop
console.log("size of array", empName.length);
for (let i = 0; i < empName.length; i++) {
    console.log(empName[i]);
}

// Example 2: Iterating using the for...in loop (indexes)
console.log("Employee ids...");
for (let i in empIds) {
    console.log(empIds[i]);
}

// Example 3: Iterating using the for...of loop (values)
for (let value of mixedData) {
    console.log(value);
}

//Example 4: parsing an array to the function
//Search an element in  a n array using function

function search(ele:number , arr:number[]):boolean
{
    for(let i=0; i<arr.length; i++){
        if(arr[i] === ele){
            return true;  //Elemnt found in the array
        }
    }
    return false;
}

let arr:number[] = [10,20,30,40,50];

console.log(search(30,arr)); //true
console.log(search(60,arr)); //false

//Example 5: A function takes an Array and returns an array

function capitalizeWords(names:string[]): string[]
{

    let result : string[] = [];

    for(let i=0; i<names.length; i++){
        result[i]=names[i].toUpperCase();
}
    return result;
}

let names1:string[] = ["john", "scott", "uday", "michael"];

console.log(capitalizeWords(names1)); 

//["JOHN", "SCOTT", "UDAY", "MICHAEL"]

