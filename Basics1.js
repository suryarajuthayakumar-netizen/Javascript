console.log("Hello World")
// 3 keywords to declare - var, let, const
var a=4                                     //var-keyword, a-identifier, =-operator, 4-integer    
console.log(a)                          // log is the function, so it is having () and no space. If we give space it will consider as a character.we are calling the 'a'
console.log(typeof(a))                  // typeof(a) - what datatype of element is stored in a, which is number and we will get output as number
// let keyword
let b=22.5
console.log(typeof(b))               // typeof(b)- typeof is a function, b is a parameter, so we used the parameter inside the ()
//difference between var and let
var c=a+b
console.log(c)
var c="suryaraj"
console.log(c)
//Using the keyword var we can redeclare the same variable. eg:c
let d=a+b
console.log(d)
//let d="suryaraj"
//console.log(d)
//Using the keyword 'let' we cannot redeclare the same variable. eg:d, 
d="suryaraj"
console.log(d)
//we can reassign the same variable if we remove the 'let' in any one of the line
/* if you declare variable using the var keyword then that variable can be redeclared,
but using the let keyword you can only reassign value to the variable*/
console.log(typeof(d)) // d is assigned as suryaraj which is string type
let required=true //let is a keyword which is used to declare the variable, true is boolean value no need "", no capital T in true
console.log(typeof(required))
const pi=3.14
console.log(pi)
//pi=22/7
//console.log(pi) // error 'Assignment to constant variable'
// you cannot reassign value to a variable declared using "const" keyword
