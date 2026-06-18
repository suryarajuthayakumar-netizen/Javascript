// classes in javascript - Class 1st letter is Caps / OOPS Concept have class and object definition
// class definition where the variable and the functions are stored. for each class we have to create an object
// because class is a logical entity. logical entity becomes a physical entity only when object created
// so we are creating a object so we can aphysically access the class
module.exports=class Person{  // no function bracket for class and object
    constructor(firstname,lastname){  // no need to declare instinct variable in javascript
        this.firstname=firstname
        this.lastname=lastname // firstname and lastname are provided as the parameter and they can be assigned to the instinct variable which need not be declared in the case of javascript
    }
    fullname(){
        console.log(this.firstname+this.lastname)
    }
    age=25
    get location(){
        return 'canada'
    }
}
/*let person=new Person() //Default constructor have been called for this particular class and this is how we will create the object of the class
console.log(person.age)
console.log(person.location) // since this is the get function we don't want to use function bracket // class in javascript can be accessed only with an object
// constructor added in 1st line of the program
let person1=new Person("tim","joseph")
console.log(person1.fullname())
let person2=new Person("chris","john")
console.log(person2.fullname()) */ // whenever we will call a function, undefined will come in the result