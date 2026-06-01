/*
Tuples in Typescript
---------------------
A tuple is a fixed-length array where each elemnt has a specific value
It helps in storing multiple fields of different data types in a single variable
*/

//Example 1: tuple with 2 values

/*
let person:[String,number] = ["john", 30];

console.log(person[0]); // Output: john
console.log(person[1]); // Output: 30
*/

// Example 2: Tuple with multiple Values

let user:[number, string, boolean,number,string] = [10,"John",true,30,"developer"];

console.log(user);


//Example 3: Iterating over a tupleusing traditional for loop

for(let i=0; i<user.length; i++){
    console.log(user[i]);
}

//Example 4 : iterating over a tuple using for...in loop

console.log("using for..in loop....")
for(let i in user){
    console.log(user[i]);
}

//Example 5: iterating over a tuple using for...of loop

console.log("using for..of loop....")
for(let value of user){
    console.log(value);
}

//Example 6: Tuple Array (Array of tuples)

let students:[number, string][] = [[101,"john"], [102,"scott"], [103,"uday"], [104,"michael"]];

console.log(students.length);

console.log(students[0]); // Output: [101, "john"]

let tp=students[0];
console.log(tp[0]);//101
console.log(tp[1]);//john
