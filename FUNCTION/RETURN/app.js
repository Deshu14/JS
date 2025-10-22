function sum(a,b){
    return a+b;
    console.log("hello");
}
console.log(sum(2,1));
console.log(sum(sum(2,1),3));


let str=["hi","hello","bye"];
function concat(str){
    let result;
    for(let i=0;i<str.length;i++){
        result+=str[i];
    }
    return result;
}
console.log(concat(str));