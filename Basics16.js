// callback function - passing function as a parameter, passed as a parameter wth another function / no recording available for this session
function greet(name,callback){
    console.log("Hello"+name)
    callback()
}
function sayBye(){
    console.log("bye")
}
greet("suryaraj",sayBye)
