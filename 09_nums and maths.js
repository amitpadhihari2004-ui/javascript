/*MAP FUNCTION
let arr=[10,20,30];
/*let ansArray=arr.map((number)=>{
    return number*number
})*/

/*let ansarray=arr.map((number,index)=>{
    console.log(number);
    console.log(index);
})*/




//FILTER FUNCTION
/*
let arr=[10,20,30,111,21,44,51]
let evenarray=arr.filter((number)=>{
    if(number%2==0){
        return true
        
    }
    else{
        return false
        
    }
})
console.log(evenarray);*/

//or
/*let arr=[10,20,30,111,21,44,51]
let evenarray=arr.filter((number)=>{
    return number%2==0;
})
console.log(evenarray);*/

/*let arr=[1,2,'Amit','rahul',null]
let ans=arr.filter((value)=>{
    if (typeof(value)=='string')
        return true
    else
        return false
})
console.log(ans);*/




//REDUCE FUNCTION
/*let arr=[10,20,30,40]
let ans=arr.reduce((acc,curr)=>{
    return acc+curr
})
console.log(ans);*/


/*
let arr=[9,1,7,4,2,8];
arr.sort();
console.log(arr);
arr.reverse();
console.log(arr);
console.log(arr.indexOf(9));
console.log(arr.find(4));*/

//FOR EACH
/*let arr=[10,20,30]
let length=arr.length;
console.log("length",length);
for(let index=0;index<length;index++){
    console.log(arr[index]);
    

}
*/

/*arr.forEach((value,index)=>{
    console.log("number",value,"index",index);
    
})*/

//FOR IN
/*
let obj={
    name:'Amit',
    age:22,
    height:"6 ft",
    weight:65,
    greet :function(){
        console.log("hello world");
    }   

    };
    for(let key in obj){
        console.log(key,"",obj[key]);
        
    }*/



//FOR OF LOOP
let fullname="rahul";
for(let value of fullname){
    console.log(value);
    
}

















