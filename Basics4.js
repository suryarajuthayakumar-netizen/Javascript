// normal way of writing fuction
// naming convention of a function that the first word always in small letter, second word onwards capital letter eg. getDetails
// finding the sum of 2 parameters and return the parameter/ call the function for execution. sum is variable
function add(a,b){
    return a+b  // older method of function
}
let sum=add(2,3)
console.log(sum)  // sum is been stored inside the variable sum 
// same function as an anonymous method
let sumOfIntegers=function(c,d){
    return c+d
}
console.log(sumOfIntegers(2,3))
// function doesn't have a name, this function is been assigned to a variable called sumOfIntergers and since the 
// function is been assigned to the sumOfInterger, the sumOfIntegers becomes the function

// ananymous method using arrow function
let sumOfNumbers=(c,d)=>c+d
console.log(sumOfNumbers(2,3))