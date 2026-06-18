let message1:string="hello"
console.log(message1)
message1="suryaraj"
console.log(message1)
let age1:number=20
console.log(age1)

let isinactive:boolean=false
console.log(isinactive)

let numarray:number[]=[1,2,3]
console.log(numarray)

let data:any="hello"
console.log(data)
data=2
console.log(data)

// function add

function add(a:number,b:number):number
{
    return a+b
}
console.log(add(3,4))
//console.log(add(3,"4"))

let user:{
    name:string,
    age:number
}={
    name:"bob",
    age:24
}
//user.location:string=location:"usa" // we can't add external property in object of typescript
console.log(user)