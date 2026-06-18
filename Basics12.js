// Hoisting
let marks=100
class Display{
    displayMarks(){
        let name="suryaraj"
        // let marks=100 // This will provide output
        console.log(name+" has scored "+marks)
        // let marks=100  // if we used let marks after printing it will shows ' cannot access 'marks' before initialization
    }
}
let display=new Display();
display.displayMarks()