//Object is a collection of properties.

let person = {
    firstName: "Tim",
    lastName: "Joe",
    age: 24,
    fullName: function(){
        console.log(this.firstName + this.lastName);
    }
}

console.log(person.fullName())

console.log(person.lastName)
console.log(person["lastName"])

person.firstName = "Tim Dane"
console.log(person.firstName)

person.gender = "Male"
console.log(person)
delete person.gender
console.log(person)

console.log('gender' in person) // false

// Print all the values of the JavaScript object
for (let key in person) {
    console.log(person[key])
}

