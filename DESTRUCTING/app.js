let a=["devanshu","harsh","vipul"];
/*
let winner=a[0];
let runnerup=a[1];
let secondRunnerup=a[2];
*/

//destructing
let [winner,runnerup,secondRunnerup]=a;
console.log(winner);
console.log(secondRunnerup);



let b=["devanshu","harsh","vipul","ujwal","pratik","harshal"];
let [first,second,...others]=b;
console.log(others);