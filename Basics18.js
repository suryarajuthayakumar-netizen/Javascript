// promise object - asynchronous code read and maintain , instead of callback we use promise
//3 types pending state, fullfilled state, rejected state - object get fullfilled state or failed state
// 2 parameter in the syntax - resolve(fullfilled and catch the object with .then method) and reject(rejected)

// promise method syntax
/* let promise=new Promise(function(resolve,reject){
}) */
// then method
const mypromise=Promise.resolve("hello welcome to obsqura")  //pass
mypromise.then(msg=>{
    console.log(msg)
})
// catch method
// promise and reject
Promise.reject("something wrong")
.catch(error=>{
    console.log("error",error)
})
// finally method
Promise.resolve("hello")
.then(result=>{
    console.log(result)
})
.finally(()=>{
    console.log("finally runs always")
})