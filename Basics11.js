// Encapsulation
class Marks{
    #studentmark=10; // # used for encapsulation to make the variable private
    display(){
        console.log("The student mark is;"+ this.#studentmark)
    }
}
class suryaraj extends Marks{
    display(){
        console.log("student mark"+ #studentmark)
    }
}
let m=new Marks();
console.log(m.display())
let s=new suryaraj()
console.log(s.display())