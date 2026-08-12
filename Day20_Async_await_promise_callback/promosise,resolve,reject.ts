/*
Promise Flow

resolve()  ---> then()

reject()   ---> catch()

result, data, message = normal variables

error, err = normal variables

resolve and reject = callback functions provided by Promise
*/

// =======================================
// Example 1 : Promise Success
// =======================================

let promise1 = new Promise<string>((resolve,reject)=>
{
    let success = true;

    if(success)
    {
        resolve("Login Successful");
    }
    else
    {
        reject("Login Failed");
    }
});

promise1
.then((result)=>
{
    // result receives data from resolve()

    console.log("Inside then()");
    console.log("Result =",result);
})
.catch((error)=>
{
    // error receives data from reject()

    console.log("Inside catch()");
    console.log("Error =",error);
});


/*
Execution

Promise Created
      |
      V
success = true
      |
      V
resolve("Login Successful")
      |
      V
then((result))

result = "Login Successful"

Output

Inside then()
Result = Login Successful
*/


// =======================================
// Example 2 : Promise Failure
// =======================================

let promise2 = new Promise<string>((resolve,reject)=>
{
    let success = false;

    if(success)
    {
        resolve("Login Successful");
    }
    else
    {
        reject("Login Failed");
    }
});

promise2
.then((result)=>
{
    console.log("Inside then()");
    console.log("Result =",result);
})
.catch((error)=>
{
    console.log("Inside catch()");
    console.log("Error =",error);
});


/*
Execution

Promise Created
      |
      V
success = false
      |
      V
reject("Login Failed")
      |
      V
catch((error))

error = "Login Failed"

Output

Inside catch()
Error = Login Failed
*/


// =======================================
// Example 3 : result is NOT a keyword
// =======================================

let promise3 = new Promise<string>((resolve,reject)=>
{
    resolve("Data Loaded");
});

promise3.then((data)=>
{
    console.log(data);
});


/*
data is a normal variable

resolve("Data Loaded")
           |
           V
then((data))

data = "Data Loaded"
*/


// =======================================
// Example 4 : error is NOT a keyword
// =======================================

let promise4 = new Promise<string>((resolve,reject)=>
{
    reject("Server Error");
});

promise4.catch((err)=>
{
    console.log(err);
});


/*
err is a normal variable

reject("Server Error")
          |
          V
catch((err))

err = "Server Error"
*/


// =======================================
// Example 5 : resolve and reject are callback functions
// =======================================

let promise5 = new Promise<string>((successFn,errorFn)=>
{
    successFn("Account Created");
});

promise5.then((result)=>
{
    console.log(result);
});


/*
resolve and reject are NOT keywords.

These names can be changed.

successFn = resolve
errorFn   = reject

Normally we use:

(resolve,reject)

because it is standard practice.
*/


// =======================================
// MEMORY TRICK
// =======================================

/*

new Promise((resolve,reject)=>{

})

SUCCESS FLOW

resolve("Data")
       |
       V
then((result)=>{
})

result = Data


FAILURE FLOW

reject("Error")
      |
      V
catch((error)=>{
})

error = Error


resolve() ---> then()

reject() ---> catch()

result, data, message = normal variables

error, err = normal variables

*/