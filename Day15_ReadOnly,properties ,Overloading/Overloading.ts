//Method overloading and constructor overloading in Typescript

class calculator{

    //constructor overloading

    constructor() //default constructor

   constructor(a:number, b:number) //parameterized constructor
 

    constructor(a?:number, b?:number) {
    if(a!==undefined && b!==undefined){
        console.log("sum:", a+b);
    }
    else{
        console.log("default constructor called");
    }
}

    //method overloading

    add(a:number, b:number):number; //method signature 1}
    add(a:number, b:number, c:number):number; //method signature 2

    add(a:number, b:number, c?:number):number{ //method implementation
        if(c!==undefined){
            return a+b+c;
        }
        else{
            return a+b;
        }   

    }
}


//usage
//constructor overloading
let calc1 = new calculator(); // calls default constructor
let calc2 = new calculator(5, 10); // calls parameterized constructor

//method overloading
console.log("Addition of 2 numbers:", calc1.add(5, 10));
console.log("Addition of 3 numbers:", calc1.add(5, 10, 15));