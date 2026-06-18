 //importing Person from Basics7 to Basics8 we are using extends
const Person = require("./Basics7");

class Pet extends Person{
    get location(){
        return "USA"
    }
    constructor(firstname,lastname){
        super(firstname,lastname)
    }
}
let pet=new Pet("sam","san")
console.log(pet.fullname())
console.log(pet.location)