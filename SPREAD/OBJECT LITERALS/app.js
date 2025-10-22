const a={
    email:"devanshuyeole@gmail.com",
    password:"abcd",
};
const acopy={...a,id:123};
console.log(acopy);

let arr=[1,2,3,4,5];
let obj1={...arr};
console.log(obj1);

let obj2={..."hello"};
console.log(obj2);
