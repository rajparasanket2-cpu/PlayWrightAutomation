var marks = Array(6)
var marks = new Array(20,40,35,12,37,100)
console.log("Marks: " + marks)

var marks = [20,40,35,12,37,100]
var subMarks = marks.slice(2,5)
console.log("Sub Marks: " + subMarks)

console.log("Marks: " + marks[2])
marks[3] = 14
console.log("Marks: " + marks)
console.log("Number of elements: " + marks.length)
marks.push(65)
console.log("Marks: " + marks)
marks.pop()
console.log("Marks: " + marks)
marks.unshift(12)
console.log("Marks: " + marks)
console.log("Index of 100: " + marks.indexOf(100))

//if 120 is present in the array.
console.log("Is 120 present in the array? " + marks.includes(120))

var sum = 0
for(let i = 0; i < marks.length; i++){
   // console.log("Print Marks: " + marks[i])
   sum = sum + marks[i]
}
console.log("Sum of Marks: " + sum)

// Reduce filter map
let sumFromReduce = marks.reduce((sum,mark) => sum + mark, 0)
console.log("Sum of Marks (using reduce): " + sumFromReduce)

// Create new array with even numbers of scores array[12,14,16] and multiply each element by 3 and sum them.
var scores = [12,13,14,16]
var evenScores = []
for(let i = 0; i < scores.length; i++){
    if(scores[i] % 2 == 0){
        evenScores.push(scores[i])
    }
    // console.log("Print Scores: " + scores[i])
}
console.log("Even Scores: " + evenScores)

let newFilterEvenScores = scores.filter(score => score % 2 == 0)
console.log("Even Scores (using filter): " + newFilterEvenScores)

let mappedScores = newFilterEvenScores.map(score => score * 3)
console.log("Even Scores * 3 (using map): " + mappedScores)

let totalVal = mappedScores.reduce((sum, val) => sum + val, 0)
console.log("Sum of Mapped Scores: " + totalVal)


var scores1 = [12,13,14,16]

var sumValue = scores1.filter(score => score % 2 == 0).map(score => score * 3).reduce((sum, val) => sum + val, 0)
console.log("***Sum of Mapped Scores: ***" + sumValue)

// Sorting of array for numbers and strings

let fruits = ["Banana","Mango","Pomegranate", "Apple",]
console.log("Ascending Order Sorted Fruits: " + fruits.sort())
console.log("Descending Order Sorted Fruits: " + fruits.reverse())

var scores1 = [12,3,19,16,14]
console.log("Scores: " + scores1.sort())
scores1.sort(function(a,b){
    return a-b
})

scores1.sort((a,b) => a-b)
console.log("Sorted Scores (Ascending): " + scores1)
scores1.sort((a,b) => b-a)
console.log("Sorted Scores (Descending): " + scores1)







 