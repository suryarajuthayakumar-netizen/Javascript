// Abstraction
class Vehicle{
    numberOfWheels(){}
}
class Bus extends Vehicle{
    numberOfWheels(){
        console.log("Bus has four wheels")
    }
}
let v=new Vehicle()
v.numberOfWheels()
let bus=new Bus()
bus.numberOfWheels()