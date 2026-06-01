//A callback function passes as an argument to another function and executed later

//Exanple 1:
//function taht takes callback as an parameter
function greet(name:String, smg:(message:String) => void){
 console.log(name);
 smg("This is a callback message");
}


//callback function
function showMessage(message:String){
console.log(message);    
}

//calling the function by passing the callback function
greet("john", showMessage); // calling the function and passing the callback function as an argumen