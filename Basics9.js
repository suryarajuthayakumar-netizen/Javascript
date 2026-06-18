// Polymorphism
class Vehicle{
    numberOfWheels(){
        console.log("cannot be defined")
    }
}
class Car extends Vehicle{
    numberOfWheels(){
        console.log("car has got four wheels")
    }
}
let v=new Vehicle()
v.numberOfWheels(); //without ; also work
let c=new Car()
c.numberOfWheels();