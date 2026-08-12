// ======================================================
// 1. SIMPLE PROMISE
// ======================================================

/*
Simple Promise

Conditions:
-----------
1. Promise object must be created.
2. Promise has 3 states:
      Pending
      Fulfilled (Resolved)
      Rejected
3. resolve() => success path
4. reject() => failure path
5. .then() executes when promise is resolved.
6. .catch() executes when promise is rejected.
7. Used for one asynchronous operation.

Flow:
-----
Pending
   |
   |-- resolve() --> then()
   |
   |-- reject() ---> catch()
*/

let simplePromise = new Promise((resolve,reject)=>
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


// ======================================================
// 2. PROMISE CHAINING
// ======================================================

/*
Promise Chaining

Conditions:
-----------
1. Multiple .then() methods are connected.
2. Output of previous .then() becomes input of next .then().
3. Each .then() can return a value.
4. Returned value is passed to next .then().
5. If any .then() throws error, control goes to catch().
6. Used for sequential execution.

Flow:
-----
then1()
   |
return value
   |
then2()
   |
return value
   |
then3()
*/

Promise.resolve(10)
.then((result)=>
{
    return result*2;
})
.then((result)=>
{
    return result*3;
})
.then((result)=>
{
    console.log(result);
});


// ======================================================
// 3. PROMISE.ALL()
// ======================================================

/*
Promise.all()

Conditions:
-----------
1. Multiple promises execute in parallel.
2. All promises must resolve successfully.
3. Returns array of all results.
4. Result order is same as input order.
5. If ONE promise fails, entire Promise.all fails.
6. Remaining promises are ignored.

Success:
---------
P1 Success
P2 Success
P3 Success

Result:
--------
[P1,P2,P3]

Failure:
---------
P1 Success
P2 Failed
P3 Success

Result:
--------
Entire Promise.all Failed
*/

Promise.all([p1,p2,p3]);


// ======================================================
// 4. PROMISE.RACE()
// ======================================================

/*
Promise.race()

Conditions:
-----------
1. Multiple promises execute in parallel.
2. First completed promise wins.
3. Success OR Failure both are accepted.
4. Remaining promises are ignored.
5. Doesn't wait for other promises.

Case 1:
--------
P1 Success after 1 sec
P2 Success after 3 sec

Result:
--------
P1 Success

Case 2:
--------
P1 Failed after 1 sec
P2 Success after 3 sec

Result:
--------
Promise.race Failed

Rule:
-----
First Settled Promise Wins
(Resolved OR Rejected)
*/

Promise.race([race1,race2]);


// ======================================================
// 5. PROMISE.ANY()
// ======================================================

/*
Promise.any()

Conditions:
-----------
1. Multiple promises execute in parallel.
2. First SUCCESSFUL promise wins.
3. Failed promises are ignored.
4. Doesn't stop because one promise failed.
5. Waits until first success is found.
6. If ALL promises fail -> AggregateError.

Case 1:
--------
P1 Failed
P2 Success
P3 Success

Result:
--------
P2 Success

Case 2:
--------
P1 Failed
P2 Failed
P3 Success

Result:
--------
P3 Success

Case 3:
--------
P1 Failed
P2 Failed
P3 Failed

Result:
--------
AggregateError

Rule:
-----
First Success Wins
Failures Ignored
*/

Promise.any([any1,any2,any3]);


// ======================================================
// 6. PROMISE.ALLSETTLED()
// ======================================================

/*
Promise.allSettled()

Conditions:
-----------
1. Waits for ALL promises.
2. Doesn't matter success or failure.
3. Never fails because one promise failed.
4. Returns status of every promise.
5. Useful for reporting.

Case:
-----
P1 Success
P2 Failed
P3 Success

Result:
--------
[
 {status:'fulfilled', value:'Employee'},
 {status:'rejected', reason:'Database Error'},
 {status:'fulfilled', value:'Salary'}
]

Rule:
-----
Wait For All
Return All Results
(Success + Failure)
*/

Promise.allSettled([settled1,settled2,settled3]);


// ======================================================
// INTERVIEW SUMMARY
// ======================================================

/*

Promise
-------
Single async operation

Promise Chaining
----------------
Step by Step execution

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
Returns success and failure

resolve(value)
--------------
then((result))

result gets resolved value

reject(value)
-------------
catch((error))

error gets rejected value

Promise States
--------------
1. Pending
2. Fulfilled (Resolved)
3. Rejected

*/