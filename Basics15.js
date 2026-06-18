// this variable
class Demo{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    display(){
        console.log("name="+this.name)
        console.log("age"+this.age)
    }
}
let d=new Demo("suryaraj",35);
d.display()