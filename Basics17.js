// callback hell - series of callback function - not recommended for programing as it create confusion
function getUser(callback){
    setTimeout(()=>{
        console.log("user fetched")
        callback()
    },1000);
}
function getOrder(callback){
    setTimeout(()=>{
        console.log("order fetched")
        callback()
    },1000);
}
function processPayment(callback){
    setTimeout(()=>{
        console.log("payment processed")
        callback()
    },1000);
}
getUser(()=>{
    getOrder(()=>{
        processPayment(()=>{
            console.log("order completed")
        })
    })
})