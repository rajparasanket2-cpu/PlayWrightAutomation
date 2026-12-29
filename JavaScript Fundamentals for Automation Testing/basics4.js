//Functions in JavaScript //Block of code 
//var - Global level and Function level
//let - Global level and Block level {}
//const - cannot be reinitialized.

const greet = "Evening";
// greet = "Night" // This would cause an error
if(1==1){
    let greet = "Afternoon";
}

function add(a, b) {
    let greet = "Morning";
    return a + b
}

let sum = add(2, 3)
console.log("Sum: " + sum)
console.log("Greet: " + greet)

// Anonymous function: Do not have name - Function Expression
let sumOfIntegers = function (c, d) {
    return c + d
}
console.log("Sum of Integers: " + sumOfIntegers(1, 2))

let sumOfNumbers = (c, d) => c + d
console.log("Sum of Numbers: " + sumOfNumbers(2, 3))