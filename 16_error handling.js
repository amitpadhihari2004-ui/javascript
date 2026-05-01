//compile time error

//syntax error
//ex:  console.log(1;


//Runtime error

//reference error
//ex:   console.log(x);


//try-catch block
//when try block not executed then catch block got execute
/*try{
    console.log("try block starts here");
    
    console.log(x);
    console.log('try block ends here');
    
    
    
}
catch(err){
    console.log("i am inside catch block");
    console.log("your error is here",err);
}
finally{
    console.log("i will run everytime");
    
}*/

//create custom error
try{
    console.log(x);
    
}
catch(err){
    throw new Error("Hello world")
}