// ======================================================
// ASYNC / AWAIT WITH ALL PROMISE TYPES
// ======================================================

/*
IMPORTANT THEORY
================

async
-----
1. Makes function return Promise.
2. Allows usage of await.

await
-----
1. Waits for Promise completion.
2. Returns resolved value.
3. If Promise fails, throws error.
4. Must be used inside async function.

Syntax:
--------
async function test()
{
    let result = await promise;
}
*/


// ======================================================
// 1. SIMPLE PROMISE
// ======================================================

/*
Features:
---------
1. Single asynchronous operation.
2. Promise has 3 states:
      Pending
      Fulfilled
      Rejected
3. resolve() -> await gets value.
4. reject() -> catch gets error.

Flow:
------
Pending
   |
resolve()
   |
await result

OR

Pending
   |
reject()
   |
catch(error)
*/

function loginUser()
{
    return new Promise<string>((resolve,reject)=>
    {
        let loginSuccess=true;

        if(loginSuccess)
        {
            resolve("Login Successful");
        }
        else
        {
            reject("Login Failed");
        }
    });
}

async function simplePromiseDemo()
{
    try
    {
        let result = await loginUser();

        console.log("Simple Promise:",result);
    }
    catch(error)
    {
        console.log("Error:",error);
    }
}

simplePromiseDemo();


// ======================================================
// 2. PROMISE CHAINING
// ======================================================

/*
Features:
---------
1. Output of one then() goes to next then().
2. Used for sequential execution.
3. Each then() returns value.
4. Next then() receives previous value.
5. If any step fails -> catch executes.
*/

async function promiseChainingDemo()
{
    let result = await Promise.resolve(10);

    result = result * 2;

    result = result * 3;

    console.log("Promise Chaining:",result);
}

promiseChainingDemo();


// ======================================================
// 3. PROMISE.ALL() SUCCESS
// ======================================================

/*
Features:
---------
1. Executes all promises in parallel.
2. All promises must pass.
3. Returns array of results.
4. Order maintained.

Condition:
-----------
P1 Success
P2 Success
P3 Success

Result:
---------
await gets all results
*/

async function promiseAllSuccess()
{
    try
    {
        let result = await Promise.all([
            Promise.resolve("Employee"),
            Promise.resolve("Salary"),
            Promise.resolve("Department")
        ]);

        console.log("Promise.all Success:",result);
    }
    catch(error)
    {
        console.log(error);
    }
}

promiseAllSuccess();


// ======================================================
// 4. PROMISE.ALL() FAILURE
// ======================================================

/*
Features:
---------
1. All promises must pass.
2. One failure = Entire Promise.all fails.
3. await does NOT get result array.
4. catch receives failed promise error.

Condition:
-----------
P1 Success
P2 Failed
P3 Success

Result:
---------
catch(error)
*/

async function promiseAllFailure()
{
    try
    {
        let result = await Promise.all([
            Promise.resolve("Employee"),
            Promise.reject("Database Error"),
            Promise.resolve("Salary")
        ]);

        console.log(result);
    }
    catch(error)
    {
        console.log("Promise.all Failed:",error);
    }
}

promiseAllFailure();


// ======================================================
// 5. PROMISE.RACE() SUCCESS
// ======================================================

/*
Features:
---------
1. Multiple promises run in parallel.
2. First completed promise wins.
3. Success OR Failure accepted.
4. Remaining promises ignored.

Condition:
-----------
P1 Success after 3 sec
P2 Success after 1 sec

Result:
---------
await gets P2 result
*/

async function promiseRaceSuccess()
{
    let result = await Promise.race([
        new Promise(resolve =>
            setTimeout(()=>resolve("API1"),3000)),

        new Promise(resolve =>
            setTimeout(()=>resolve("API2"),1000))
    ]);

    console.log("Promise.race Winner:",result);
}

promiseRaceSuccess();


// ======================================================
// 6. PROMISE.RACE() FAILURE
// ======================================================

/*
Features:
---------
1. First completed promise wins.
2. If first completed promise fails,
   entire race fails.
3. Remaining promises ignored.

Condition:
-----------
P1 Failed after 1 sec
P2 Success after 3 sec

Result:
---------
catch(error)
*/

async function promiseRaceFailure()
{
    try
    {
        let result = await Promise.race([
            new Promise((resolve,reject)=>
                setTimeout(()=>reject("API Failed"),1000)),

            new Promise(resolve=>
                setTimeout(()=>resolve("API Success"),3000))
        ]);

        console.log(result);
    }
    catch(error)
    {
        console.log("Promise.race Failed:",error);
    }
}

promiseRaceFailure();


// ======================================================
// 7. PROMISE.ANY()
// ======================================================

/*
Features:
---------
1. First successful promise wins.
2. Failures ignored.
3. Doesn't fail because one promise failed.
4. Waits for first success.

Condition:
-----------
P1 Failed
P2 Success
P3 Success

Result:
---------
await gets P2 result
*/

async function promiseAnySuccess()
{
    let result = await Promise.any([
        Promise.reject("Server Down"),
        Promise.resolve("Employee Data"),
        Promise.resolve("Salary Data")
    ]);

    console.log("Promise.any Success:",result);
}

promiseAnySuccess();


// ======================================================
// 8. PROMISE.ANY() ALL FAILED
// ======================================================

/*
Features:
---------
1. First success wins.
2. Failures ignored.
3. If ALL fail -> AggregateError.

Condition:
-----------
P1 Failed
P2 Failed
P3 Failed

Result:
---------
catch(AggregateError)
*/

async function promiseAnyFailure()
{
    try
    {
        let result = await Promise.any([
            Promise.reject("Error1"),
            Promise.reject("Error2"),
            Promise.reject("Error3")
        ]);

        console.log(result);
    }
    catch(error)
    {
        console.log("Promise.any Failed:",error);
    }
}

promiseAnyFailure();


// ======================================================
// 9. PROMISE.ALLSETTLED()
// ======================================================

/*
Features:
---------
1. Waits for ALL promises.
2. Success and failure both returned.
3. Never fails because one promise failed.
4. Returns status of every promise.

Condition:
-----------
P1 Success
P2 Failed
P3 Success

Result:
---------
[
 {status:'fulfilled',value:'Employee'},
 {status:'rejected',reason:'Error'},
 {status:'fulfilled',value:'Salary'}
]
*/

async function promiseAllSettledDemo()
{
    let result = await Promise.allSettled([
        Promise.resolve("Employee"),
        Promise.reject("Database Error"),
        Promise.resolve("Salary")
    ]);

    console.log("Promise.allSettled:",result);
}

promiseAllSettledDemo();


// ======================================================
// FINAL INTERVIEW SUMMARY
// ======================================================

/*

Simple Promise
--------------
One async operation

Promise Chaining
----------------
Step-by-step execution

Promise.all()
-------------
All promises must pass
One failure = Entire failure

Promise.race()
--------------
First completed promise wins
Success OR Failure

Promise.any()
-------------
First successful promise wins
Failures ignored

Promise.allSettled()
--------------------
Wait for all promises
Returns success + failure

async
-----
Makes function return Promise

await
-----
Waits for Promise result

resolve(value)
--------------
await gets value

reject(value)
-------------
catch gets error

*/