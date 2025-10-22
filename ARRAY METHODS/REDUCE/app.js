let num=[1,2,3,4];
let a=num.reduce((res,el)=>res+el);
console.log(a);

let b=num.reduce((res,el)=>{
    console.log(res);
    return res+el;
    res+el});
    console.log(b);


