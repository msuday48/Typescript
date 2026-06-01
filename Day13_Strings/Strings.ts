// String - text value or a combination of characters

/* 
Single Quote - String Literal ('SingleQuote')
Double quote - String literal ("DoubleQuote")
backtick (``) - String template - when we try to use a string variable inside another string value ${variable}

// index in String starts with 0
*/

// Declaration of Strings
// Note: In TypeScript, it is idiomatic to use lowercase 'string' for the primitive type.
let Str1: string = 'This is a string with single quote'; 
let Str2: string = "This is a String with double quote"; 
let Str3: string = `This is a String with back tick`; 

console.log(Str1);
console.log(Str2);
console.log(Str3);

// When to use back tick
let num: number = 10;

console.log("Number is", num); // 10 valid
// Corrected Template Literal syntax: use backticks `` and ${}
console.log(`Number is: ${num}`); // Valid now
console.log(`Number is : ${num}`); // Valid now

// String methods: 
let str: string = "Hello Typescript";

// 1. length - find the length of a string
console.log("Length of a string", str.length); // 16 (Calculated correctly)

// 2. Case Conversion
console.log("lower case:", str.toLowerCase()); // hello typescript
console.log("upper case:", str.toUpperCase()); // HELLO TYPESCRIPT

// 3. charAt(index) and indexOf(string);
console.log(str.charAt(4)); // o
console.log(str.indexOf("Type")); // 6 (Space counts as an index)

// 4. substring(Starting index, ending index)
// ending index exclusive
console.log(str.substring(0, 5)); // Hello

// 5. includes() : returns true or false (boolean)
console.log(str.includes("abc")); // false
console.log(str.includes("Typescript")); // true
console.log(str.includes("T")); // true

// 6. startsWith() and endsWith() returns boolean value
console.log("starts with:", str.startsWith("Hello")); // true
console.log("ends with:", str.endsWith("Typescript")); // true

// 7. replace()
console.log("Replaced string:", str.replace("Typescript", "world")); // Hello world

// 8. split() - break the string into multiple parts based on the delimiter, returns an array
let words: string[] = str.split(" ");
console.log("After splitting a String:", words);

// Ex2:
let mystring: string = "abc@gmail.com,xyzabc";
let arr = mystring.split(",");
console.log("email:", arr[0]);
console.log("password:", arr[1]);

// 9. trim(), trimStart(), trimEnd()
let myTrimmableString: string = "   welcome to typescript    ";

console.log("original string:", myTrimmableString); 
console.log("trim string:", myTrimmableString.trim()); // Removes spaces from both ends
console.log("trim start string:", myTrimmableString.trimStart()); // Removes spaces from start

// 10. concat
Str1 = "welcome ";
Str2 = "to typescript";

console.log("After concatenation (+):", Str1 + Str2); 
console.log("After concatenation (.concat):", Str1.concat(Str2));

// Concept of string immutability:
Str1 = "welcome";
let modifiedString = Str1.concat(" to typescript");

console.log(Str1); // "welcome" (Original value remains unchanged)
console.log(modifiedString); // "welcome to typescript"

// Multiple Line String
let multiline: string = `welcome
to typescript`;

console.log(multiline);