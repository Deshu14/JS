let arr=[1,2,3,4,5];
let print=function(el){
    console.log(el);
};
arr.forEach(print);

arr.forEach(function(el){
    console.log(el);
});

arr.forEach((el)=>{
    console.log(el);
});

let a=[{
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
];
a.forEach((student)=>{
    console.log(student.name);
});