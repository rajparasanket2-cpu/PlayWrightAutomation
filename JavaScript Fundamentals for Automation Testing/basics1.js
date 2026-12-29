
console.log("Hello, World!")

// These are comments in JavaScript. Comments are ignored by the JavaScript engine and 
// are used to explain the code or make it more readable.
/* For example, this is a multi-line comment in JavaScript.
   It can span multiple lines and is useful for providing detailed explanations or documentation. */

// Data types in JavaScript are used to represent different kinds of values.

var message = "Hello, JavaScript!" // This is a variable declaration and initialization
// var(ES5) (let , const) are used from ES6 and later versions of JavaScript.

let age = 25 // This is a variable declaration using let, which is block-scoped
console.log("Age: " + age)
console.log(typeof (age)) // This will print the type of the variable 'age', which is 'number'

const pi = 3.14 // This is a constant declaration using const, which cannot be reassigned
console.log("PI: " + pi)
console.log(typeof (pi)) // This will print the type of the variable 'pi', which is 'number'

let Name = "Sanket Rajpara" // This is a variable declaration and initialization
console.log("Name: " + Name)
console.log(typeof (Name)) // This will print the type of the variable 'Name', which is 'string'

let required = true // This is a variable declaration and initialization
console.log("Required: " + required)
console.log(typeof (required)) // This will print the type of the variable 'required', which is 'boolean'
console.log("Not Required: " + !required)

//null and undefined are special data types in JavaScript.
let data = null // This is a variable declaration and initialization with null
console.log("Data: " + data)
console.log(typeof (data)) // This will print the type of the variable 'data', which is 'object' (this is a known quirk in JavaScript)

let info // This is a variable declaration without initialization, so it is undefined
console.log("Info: " + info)
console.log(typeof (info)) // This will print the type of the variable 'info', which is 'undefined' 

let a = 10
var b = 25.25
let c = a + b
console.log("C: " + c)

var b = 50.50
var d = a + b
console.log("D: " + d)
// We cannot redeclare a variable declared with let or const in the same scope, but possble with var.

b = 100.75 // This is a variable reassignment, which is allowed for variables declared with var and let
let e = a + b
console.log("E: " + e)



