module.exports=class Person
{
 age = 25
// location = "Canada"
 get location()
 {
     return 'Canada';
 }

 constructor(firstName, lastName)
 {
     this.firstName = firstName;
     this.lastName = lastName;
 }

 //methods
 fullName()
 {
     console.log(this.firstName + this.lastName);
 }
}

/*
let person = new Person("Tim", "Joseph");
let person2 = new Person("Chris", "Jones");
console.log(person.age)
console.log(person.location)
person.fullName();
person2.fullName();

// Constructor is method which executes by default when you create an object of the class. 
*/