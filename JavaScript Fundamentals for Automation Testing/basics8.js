//Inheritance is the Main Pillar in Object oriented Programming
//one class can inherit/acquire the properties,Methods of another class
//The class which inherits the properties of other is known as subclass (derived class, child cl
//the class whose properties are inherited is known as superclass

const Person = require("./basics7")
class Pet extends Person
{
    get location()
    {
        return 'BlueCross';
    }
    constructor(firstName, lastName)
    {
        // call parent call constructor
        super(firstName, lastName);
        
    }
}


let pet = new Pet("Max", "Smith");
pet.fullName();
console.log("Parent Class: " + pet.location)



