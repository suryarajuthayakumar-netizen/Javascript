// if it is asynchronous code there is problem in the code, so we are changing async and await 
const demo=async()=>{
    let a=await "hello,welcome to obsqura" // await not work infront of a sentence, await is called infront of function
    console.log(a)   
}
console.log(1)
demo()
console.log(2) // output is asynchronous
// making to synchronous - trycatch 
async function fetchData(){
    try {
        let response=await fakeApiCall()
        console.log("data received"+response)
    } catch (error) {
        console.error("error happened"+error.message)
        
    }
}

function fakeApiCall(){
    return new Promise((resolve, reject) => {  // we can use _ for resolve as this program is reject condition
        setTimeout(()=>{
            reject(new Error("failed to fetchdata"));
        },1000)
        
    })
}
fetchData()