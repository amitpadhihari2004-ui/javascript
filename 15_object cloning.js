/*let obj={
    age:12,
    wt:65,
    ht:180,
};
console.log(obj);
obj.color="white"
console.log(obj);*/




//cloning by using spread operator
/*let src={
    age:12,
    wt:65,
    ht:180,
};
let dest={...src};
src.age=90;
console.log("src:",src);
console.log("dest:",dest);*/




//cloning by assign method
/*let src={
    age:12,
    wt:65,
    ht:180,
};
let dest=Object.assign({},src);
console.log("src:",src);
console.log("dest:",dest);*/

/*
let src={
    age:12,
    wt:65,
    ht:180,
};

let src2={
    value:100,
    name:"Rahul"
}
let dest=Object.assign({},src,src2);
src.age=90;
console.log("src:",src);
console.log("dest:",dest);*/



//cloning by iteration method


let src={
    age:12,
    wt:65,
    ht:180,
};
let dest={};
for(let key in src){
    let newkey=key;
    let newvalue=src[key];
    dest[newkey]=newvalue;
}
src.age=90
console.log("src:",src);
console.log("dest:",dest);











