// String and its methods in JavaScript

const Person = require('./basics7') 
let person = new Person("Chris", "Edwards");
person.fullName();

let day = "tuesday"
console.log(day.length) // 8
let subDay = day.slice(0,4)
console.log(subDay) // "tues"
console.log(day[1]) // "u"

// tue day
let SplitDay = day.split("s")
console.log(SplitDay[1].length) 
console.log(SplitDay[1].trim().length) // "day"

let date = '23'
let nextDate = '27'
let diff = parseInt(nextDate) - parseInt(date)
console.log(diff) // 4
diff.toString

let newQuote = day+" is Funday day"
console.log(newQuote)
let val = newQuote.indexOf("day", 5)
console.log(val)

//tuesday  is Funday // Count the number of times "day" is present in the string.
let count = 0
let value = newQuote.indexOf("day")
while(value!== -1){
    count++
    value = newQuote.indexOf("day", value+1)
}
console.log(count)


