
//====================================================
//SYNCHRONOUS vs ASYNCHRONOUS vs PROMISE
//====================================================

// ====================================================
// 1. SYNCHRONOUS PROGRAM
// ====================================================

console.log("===== SYNCHRONOUS =====");

function add(a:number,b:number):number
{
    console.log("Inside add() function");

    return a+b;
}

console.log("Step 1");

let result = add(10,20);   // Program waits here

console.log("Step 2 Result =",result);

console.log("Step 3");


/*
Execution Flow

Step 1
   |
   V
add()
   |
   V
Result = 30
   |
   V
Step 3

Output

===== SYNCHRONOUS =====
Step 1
Inside add() function
Step 2 Result = 30
Step 3

Explanation:
------------
Program waits until add() completes.
Next statement executes only after current statement finishes.

This is called SYNCHRONOUS execution.
*/


// ====================================================
// 2. ASYNCHRONOUS PROGRAM
// ====================================================

console.log("\n===== ASYNCHRONOUS =====");

console.log("Step 1");

setTimeout(() =>
{
    console.log("Step 3 Timer Completed");
},3000);

console.log("Step 2");


/*
Execution Flow

Step 1
   |
   V
Start Timer (3 sec)
   |
   V
Step 2
   |
   V
(After 3 sec)
Step 3 Timer Completed


Output

===== ASYNCHRONOUS =====
Step 1
Step 2
Step 3 Timer Completed

Explanation:
------------
Program does NOT wait for timer.
Timer runs in background.
Meanwhile next statement executes immediately.

This is called ASYNCHRONOUS execution.
*/


// ====================================================
// 3. PROMISE - RESOLVED STATE
// ====================================================

console.log("\n===== PROMISE RESOLVED =====");

let promise1 = new Promise<string>((resolve,reject)=>
{
    console.log("Promise State = Pending");

    setTimeout(() =>
    {
        resolve("Data Loaded Successfully");
    },2000);
});

promise1.then((result)=>
{
    console.log("Promise State = Fulfilled");
    console.log(result);
});


/*
Execution Flow

Promise Created
      |
      V
Pending
      |
      V
2 Seconds
      |
      V
resolve()
      |
      V
Fulfilled
      |
      V
then()

Output

Promise State = Pending
Promise State = Fulfilled
Data Loaded Successfully
*/


// ====================================================
// 4. PROMISE - REJECTED STATE
// ====================================================

console.log("\n===== PROMISE REJECTED =====");

let promise2 = new Promise<string>((resolve,reject)=>
{
    console.log("Promise State = Pending");

    setTimeout(() =>
    {
        reject("Server Error");
    },2000);
});

promise2.catch((error)=>
{
    console.log("Promise State = Rejected");
    console.log(error);
});


/*
Execution Flow

Promise Created
      |
      V
Pending
      |
      V
2 Seconds
      |
      V
reject()
      |
      V
Rejected
      |
      V
catch()

Output

Promise State = Pending
Promise State = Rejected
Server Error
*/


// ====================================================
// 5. PROMISE WITH BOTH STATES
// ====================================================

console.log("\n===== PROMISE WITH SUCCESS/FAILURE =====");

let isSuccess = true;

let loginPromise = new Promise<string>((resolve,reject)=>
{
    console.log("Promise State = Pending");

    if(isSuccess)
    {
        resolve("Login Successful");
    }
    else
    {
        reject("Login Failed");
    }
});

loginPromise
.then((result)=>
{
    console.log("Promise State = Fulfilled");
    console.log(result);
})
.catch((error)=>
{
    console.log("Promise State = Rejected");
    console.log(error);
});


/*
If isSuccess=true

Pending
   |
   V
Resolved
   |
   V
then()

Output

Promise State = Pending
Promise State = Fulfilled
Login Successful


If isSuccess=false

Pending
   |
   V
Rejected
   |
   V
catch()

Output

Promise State = Pending
Promise State = Rejected
Login Failed
*/


// ====================================================
// 6. REAL-TIME API CALL SIMULATION
// ====================================================

console.log("\n===== API CALL SIMULATION =====");

function getUserData():Promise<string>
{
    return new Promise((resolve,reject)=>
    {
        console.log("Calling API...");
        console.log("Promise State = Pending");

        setTimeout(() =>
        {
            resolve("User Data Received");
        },3000);
    });
}

getUserData()
.then((data)=>
{
    console.log("Promise State = Fulfilled");
    console.log(data);
})
.catch((error)=>
{
    console.log("Promise State = Rejected");
    console.log(error);
});

console.log("Application is still running...");


/*
Execution Flow

Call API
   |
   V
Pending
   |
   V
Application Continues Running
   |
   V
3 Seconds Later
   |
   V
Resolved
   |
   V
then()
   |
   V
User Data Received


Output

===== API CALL SIMULATION =====
Calling API...
Promise State = Pending
Application is still running...

(After 3 sec)

Promise State = Fulfilled
User Data Received


Explanation:
------------
API takes time.
Program does not wait.
Promise handles the future result.

This is why Promises are used for:

1. API Calls
2. Database Calls
3. File Reading
4. Network Requests
5. Playwright waitForResponse()
6. Browser Operations
*/


/*
====================================================
MEMORY TRICK
====================================================

Synchronous
------------
Wait and Execute

1
2
3


Asynchronous
-------------
Start and Continue

1
3
2


Promise States
--------------
Pending
   |
   +---- resolve() --> Fulfilled --> then()
   |
   +---- reject()  --> Rejected  --> catch()


Promise
--------
Used to handle asynchronous operations.
