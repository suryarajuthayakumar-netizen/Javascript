// if else condition
const flag=false  // if flag is true - if condition will print, if flag is false - else condition will print
if(flag){    //i letter is small for if
    console.log("condition satisfied")
}
else{
    console.log("condition not satidfied")
}

// while loop - is an entry control statement and it execute as many times the condition is true
let i=0
console.log("while loop")
while(i<10){
    i++;
    console.log(i)
}

/* do while loop - is an exit control statement,initially it won't check, it will get in to the loop and execute
atleast once and next it will check and continue only the condition is satisfied*/
console.log("do while loop")
i=0
do{
    i++
    console.log(i)
}
while(i<10)

/* For loop - is also entry control statement before entering to the loop it will check for the condition for
execution. initialize,check the condition is true, increamentation*/
console.log("for loop")
for(let i=1;i<=10;i++)
{
    console.log(i)
}

// for loop with condition
console.log("for loop with condition")
for(let i=1;i<=100;i++)
{
    if((i%2==0)&&(i%5==0))
    {
        console.log(i)
    }
}