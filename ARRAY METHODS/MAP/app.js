let num=[1,2,3,4];
let double=num.map((el)=>{
    return el*2;
});
console.log(double);

let a=num.map((el)=>{});
console.log(a);

let stud=[{
    name:"Devanshu",
    age:20
},
{
    name:"Harsh",
    age:21,
},
{
    name:"Vipul",
    age:25,
},
];/*
let gpa=stud.map((el)=>{
    return el.age;
});
console.log(gpa);*/

stud.map((el)=>{
    console.log(stud.name);
});