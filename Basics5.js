// Basics function - string function & Array function
let day="tuesday"
console.log(day.length)

// sub array of the string array
let subday=day.slice(0,4)  // tuesday is 0123456, exclude 4th index and after index
console.log(subday)

// dividing the arrays
let splitday=day.split("s") // splitting the day on the basis of letter 's' , so the output is tue,day
console.log(splitday[0])
console.log(splitday[1])

// converting string into int and subtracting
let date='23'
let nextdate='27'
let diff=parseInt(nextdate)-parseInt(date) // parseInt will convert the string to integer
console.log(diff)

//next type
let newQuote=day+" is funday"
console.log(newQuote)
//1st index of day is 4 of the sentence 'tuesday is funday'
let val=newQuote.indexOf("day")
console.log(val)
// 2nd index of day after 14 of the sentence 'tuesday is funday'
let value=newQuote.indexOf("day",5) // need to search after 5th index
console.log(value)
// count of repeated day in the Quote
let count=0
while(val!==-1){
    count++
    val=newQuote.indexOf("day",val+1)
}
console.log(count)