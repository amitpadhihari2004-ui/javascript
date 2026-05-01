//primitive datatype
//7 types :string,Number,Boolean,null,undefined,symbol,Bigint
const score=100//string
const scorevalue=100.3//number
const  isLoggedIn=false//boolean
const outsideTemp=null//null
let userEmail;//undefined
const id=Symbol("123")//symbol
const anotherid=Symbol("123")
console.log(id==anotherid);
const bigNumber=335667864567

//reference/non-primitive datatype
//types:Array,Objects,Functions

const heros=["shaktiamn","nagraj","doga"]
let myObj={
    name:"rahul",
    age:22,
}
const myFunction=function(){
    console.log("Hello world");
}
console.log(typeof myFunction);



function getAvg(num1,num2) {
    console.log("Average is:",(num1+num2)/2);
}
getAvg(3,5)



function getsum(a,b,c) {
    let sum=a+b+c
    return sum

    let a=20//anything under return statement has no printing and dont give errors
    b=60
}
console.log(getsum(2,3,4));

