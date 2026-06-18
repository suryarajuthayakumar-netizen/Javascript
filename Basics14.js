// Closure
function outer(){
    let message="Hello World";
    function inner(){
        console.log(message)
    }
    return inner
}
const greet = outer();
greet()