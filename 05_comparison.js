console.log("2">1);//true(javascript automatically converts string into numbers)
console.log("02">1);//true


console.log(null>0);//false
console.log(null==0);/*false(the reason is that an equality check == and 
comparisons >< >= <= work differently comparisons convert null to a Number,
treating it as 0.that's why(3) null>=0 is true and (1)null>=0 isntrue and (1) null>0 is false)*/
console.log(null>=0);//true


console.log(undefined>0);//false
console.log(undefined<0);//false
console.log(undefined==0);//false


console.log("2"===2);//false




