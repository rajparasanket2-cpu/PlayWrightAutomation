const flag = true
if (!flag) {
    console.log("Condition satisfied")
} 
else {
    console.log(flag)
    console.log("Condition not satisfied")
}

let i = 0
while (i >  10) {
    i++
    console.log("**While**Value of I: " + i)
}

/*while(true){
    console.log("I am inside while loop")
} */

do{
    i++
} while(i >  10);
console.log("**Do-While**Value of I: " + i)

//2 and 5
// from 1 to 10 give me common multiples of 2 and 5
let n = 0
for(let k = 1; k <= 10; k++){
    if(k % 2 == 0 && k % 5 == 0){ //2 or 5 // if(k % 2 == 0 || k % 5 == 0)
        n++
        console.log("**For**Value of K: " + k)
        if(n == 3){
            break
        }
    }
}

let required = true
while(required){
    console.log("**While**Value of required: " + required)
    required = false
}