// Assignments On Variables
// ============================
// Submission Guidelines
// Write code for all questions.
// Execute each program in VS Code or Node.js.
// Write the expected output before executing the program.
// Explain the reason behind every output.
// Submit your assignment with JavaScript code and explanations.

// Part 1: Predict the Output
// For each program:
// - Predict the output.
// - Identify whether an error occurs.
// - Explain the reason for the output.

// Q1.
var a = 10;
var a = 20;
console.log(a);

/*
Q1 - For a variable 10 value is assigned first. 20 is reassigned for the "a" variable. It will store the latest value.
 var - global variable. using the var the user can reassign the values
*/

// Q2.
let a = 10;
a = 20;
console.log(a);

/*
Q2 - The output is 20. Reassign the value for the variable. The latest value is showing.
*/


// Q3.
const a = 10;
a = 20;
console.log(a);
/*
Q3 - For this variable we have assigned "const" keyword. Assignment waws not allowed for the const keyword.
*/

// Q4.
console.log(a);
var a = 100;
/*
Q4 - Before Initailzing the variable. We are excuting the value. The functionality is called as hositing.
*/


// Q5.
console.log(a);
let a = 100;
/*
Q5 - We cannot access the 'a' value without initialize. 
*/


// Q6.
var x = 10;
if (true) {
    var x = 20;
}
console.log(x);
/*
Q6 - var is a global variable. It has global and function scope. The output will be 20. 
*/


// Q7.
let x = 10;

if (true) {
    let x = 20;
    console.log(x);
}
console.log(x);
/*
Q7 - let is function scope. With in the function "x=20" output. outside the function "x=10". 
*/


// Q8.
const user = {
    name: "Priyanka"
};

user.name = "Neha";
console.log(user.name);
/*
Q8 - Output is "Neha". Initaly we have assigned "Priyanka" in a key with value pair. outside the object we have assigned with "neha"
*/


// Part 2: Understand Variable Scope

// Q9. Identify the scope of each variable.
var a = 10;
let b = 20;
const c = 30;

function display() {
    var d = 40;
    let e = 50;
    const f = 60;
}
display();
// Identify which variables are: 
// - Global scope variables. a, d are global
// - Function scope variables. b, e are function scope
// - Block scope variables. c, f are block scope 

// Q10.
let a = 100;
function test() {
    let a = 200;
    console.log(a);
}
test();
console.log(a);
// Explain variable shadowing.
/*
Q10 - Within the function "a=200" value will be printed. outside the function calling the "a" variable. It will print "a=100"
*/

// Q11.
function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a);
    console.log(b);
    console.log(c);
}
demo();
// Identify which statements execute successfully and which produce errors.

/*
Q11 - console.log(a) will excute. output is 10. Var is global scope. console.log(b) will give the error message.
The value is initailzed within the block. and we are trying to calling from the outside the block.
*/

// Q12.
var x = 10;
function outer() {
    var y = 20;
    function inner() {
        var z = 30;
        console.log(x);
        console.log(y);
        console.log(z);
    }

    inner();
}

outer();
/*
Q12 - 
*/

// Part 3: Find the Error

// Q13.Identify and correct the error.

// javascript
let a = 10;
let l = 20;

console.log(a);
console.log(l);
/**
 * SyntaxError: Identifier 'a' has already been declared. we can declare a new variable.
 */

// Q14. Identify and correct the error.

// javascript
const name = "Priyanka";

console.log(name);

/*
Q14 - SyntaxError: Missing initializer in const declaration. we can assign the value for name variable.
*/

// Q15. Identify and correct the error.

javascript
{
    const age = 30;
}

console.log(age);
/*
Q15 -
*/


// Q16.Identify and correct the error.
var x = 10;

function test() {
    let kl = 20;
    var x = 30;
}

test();
/*
Q16 - Within the function we are assigning the same variable with the different key word. 
*/

// ===========================================