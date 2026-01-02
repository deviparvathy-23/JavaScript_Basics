/*console.log("Hello World")
console.error("There is an error")
console.warn("This is a warning")
alert("Alert message")
document.write("Welcome to JavaScript")*/
/*
const pi=3.14
console.log(typeof(pi))
console.log(pi)

var myName="Devi"
let profession="student"
profession="teacher"
var myName="Devi Parvathy"
console.log(myName)
console.log(profession)
console.log(10/5)
console.log(2**5)
let a=2
a+=3
console.log(a)
let flag1=true
let flag2=false

console.log(flag1 || flag2)//or
console.log(flag1 && flag2)//and
console.log(!flag1)//not

console.log(flag1==flag2)

let c=10
let d="10"
console.log(c==d)//value comparison
console.log(c===d)//value and type comparison
console.log(c>=d)
console.log((flag1 != flag2) || (2==3))*/
let x=10
let y=20
if(x<y)
{
    console.log(y+" is greater than "+x)//concatenation
    console.log(`${y} is greater than ${x}`)
}
else if(x>y)
{
    console.log(`${x} is greater than ${y}`)
}
else{
    console.log(`${x} and ${y} are equal`)
}
let time=new Date().getHours()
console.log(time)
if(time>=4 && time<12)
{
    console.log("Good morning")
}
else if(time>=12 && time<=15)
{
    console.log("Good Afternoon")
}
else if(time>=16 && time<=19)
{
    console.log("Good Evening")
}
else{
    console.log("Good Night")
}
//for loop
let sum=0
for(let i=0;i<=10;i++)
{
    sum+=i;
}
console.log(sum)


//objects
let student={
    name:"Devi",
    age:20,
    hobby:"playing"
}
console.log(student)
console.log(student.name)

//arrays

let seasons=['winter','summer','autumn','spring']
console.log(seasons)
console.log(seasons.length)
console.log(seasons[1])
for(let i=0;i<seasons.length;i++)
{
    console.log(seasons[i])
}

//functions
/*function EvenSum(n)
{
    let evensum=0
    for(let i=0;i<=n;i++)
    {
        if(i%2==0)
        {
            evensum+=i
        }
    }
    return evensum
}*/
let n=40
//const s=EvenSum(n)
//console.log(EvenSum(n))
//console.log(s)
function Vote(age)
{
    if(age<18)
    {
        return "Not eligible to vote"
    }
    else{
        return "Eligible to vote"
    }   
}
console.log(Vote(15))
console.log(Vote(30))

//array of objects

let employees=[
    {name:"Arun",age:25},
    {name:"Riya",age:21},
    {name:"Akash",age:35}
]
//for each element in the employees array the display function is called

/*function display(val)
{
    console.log(val)
    console.log(val.name)
}*/
const display=(val)=>
{
    console.log(val)
    console.log(val.name)
}
employees.forEach(display)
let numbers=[10,20,30,40,50]
numbers.forEach(display_5)
function display_5(val)
{
    console.log(val+5)
}

//arrow functions
/*function add(a,b)
{
    return a+b
}*/
const add=(a,b)=>a+b
console.log(add(10,20))

const EvenSum=(n)=>
{
    let evensum=0
    for(let i=0;i<=n;i++)
    {
        if(i%2==0)
        {
            evensum+=i
        }
    }
    return evensum
}
console.log(EvenSum(40))
document.getElementById("demo").innerHTML="Hello World"
document.getElementById("demo").innerText="New Document"
const doc=document.getElementsByClassName("intro")
document.getElementById("demo").innerHTML="the first para " + doc[0].innerHTML
 const op=document.querySelector("#op")
 op.textContent="Hello RIT"

 function displayDate(){
    document.getElementById("demo").innerHTML=Date()
 }