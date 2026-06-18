// Arrays - (complicated at end need more focus) Different ways of array declaration
var marks=Array(6)              //empty array which can hold 6 values and the index count start from 0,1,2,3,4,5
var marks=new Array(20,40,35,10,27,100)
var marks=[20,40,35,10,27,100]
console.log(marks[2])  // [2] is index and index begins with 0, so output is 35
marks[3]=14  // Externally you can change the value using array
console.log(marks)  // initial value 10, changes value 14 of index 3
console.log(marks.length)  // to find the length of an array

// usually in any programming language the value are array cannot be changed, but in javascript we can able to change

// Array functions
marks.push(65)   // adds an element at the end of an array
console.log(marks)

marks.pop()  // remove an element at the end of an array
console.log(marks)

marks.unshift(12)  // adds an element at the beginning of an array
console.log(marks)

marks.shift()  // removes an element at the beginning of an array
console.log(marks)
console.log(marks.indexOf(100))  // output is 5 as index of 100 is 5
console.log(marks.includes(120))  //includes will check the given value is available or not/available-true, not available-false
// sub array
let submarks=marks.slice(2,5)  // slice will fetch the given index value,slice(2,5)=slice(include,disclude)
console.log(submarks)  // output is [35,14,27], 35 = index 2 included, 100 = index 5 discluded
// sum of an array
let sum=0
for(i=0;i<marks.length;i++){  //implementation;condition check;increamentation or decrementation
    console.log(marks[i])  // to find the values of sum of an array
    sum=sum+marks[i]
}
console.log(sum)
// sum of an array using reduce method
let total=marks.reduce((sum,mark)=>sum+mark,0) //mark is each element inside mark,0 is the initial value of sum, sum+mark need to be done, sum of each element and added to sum, reduce method automatically add then sum and mark, mark is each element of mark
console.log(total)
//reduce is used for any other operation.sum of the element of the marks array, sum is element, mark is each element
//in mark, => shows what has to be done(sum+mark), initializing sum=0, so 0+mark it will continue as reduce method is for continuation
let average=marks.reduce((avg,mark)=>avg+mark/marks.length,0)
console.log(average)
// even or odd in array
let evenscore=[]
let scores=[12,13,14,16]
for (let i=0;i<scores.length;i++) //storing even number from scores to evenscore is the requirement
{
    if(scores[i]%2==0){  // that is if scores is didvided by 2 and we will get the reminder 0
        evenscore.push(scores[i]) // push the even numbers
    }
}
console.log(evenscore)
// instead of using for loop, we are using filter method, even number using function
let newfilterevenscore=scores.filter(score=>score%2==0)
console.log(newfilterevenscore)
// map method - for mapping the elements of an array
let mappedarray=newfilterevenscore.map(score=>score*3) // mapped array is multiple of 3 here
console.log(mappedarray)
// total value of the mappedarray
let totalval=mappedarray.reduce((sum,val)=>sum+val,0)  //sum is variable with the values is stored and element of mapped
//array is represented by val. action is sum+val (each value has been added in mapppedarray), final output is stored in totalval
console.log(totalval)
/* reduce method is for finding the sum, average or single value, mapping is for mapping the array, filtering is for 
filtering an array based on certain condition*/
// varscores one, all the program in single step
var scores1=[12,13,14,16]
let sumvalue=scores1.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val,0) //filtered,mapped,reduced
console.log(sumvalue)
// string array for sort array
let fruits=["banana","mango","apple","guava","orange"]  //letter should be same letters, small means small, caps means caps
console.log(fruits.sort())
console.log(fruits.reverse())
// numbers sorting is not getting properly using sort method
var scores2=[12,3,19,16,14]
console.log(scores2.sort())
// to sort the numbers properly
console.log(scores2.sort((a,b)=>a-b))  //a=12,b=3 a-b=7 which is positive so it will swap both the values, for negative values it won't swap
// to sort the numbers reverse
console.log(scores2.sort((a,b)=>b-a)) 
