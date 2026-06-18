//Javascript object
let person={
    firstname:'tim',
    lastname:'joe',
    age:24,
    fullname:function(){
        console.log(this.firstname+this.lastname)
    }
}
console.log(person.lastname)
console.log(person['lastname'])
console.log(person.firstname)
// change 1st name
person.firstname="timdene"
console.log(person.firstname)
// externally adding new property in the object
person.gender="male"
console.log(person)
// remove the added property
delete person.gender
console.log(person)
//
console.log('gender' in person)
// printing out the entire object
for (let key in person){
    console.log(person[key])
}
// inside the object adding function
console.log(person.fullname())
// once we called a function 'undefined' is always come and it is not a problem
// create javascript object here, manipulate javascript object from externally