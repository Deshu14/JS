function sum(...args){
    for(let i=0;i<args.length;i++){
        console.log("you gave us: ",args[i]);
    }
}
console.log(sum(1));
console.log(sum(1,3));



function min(a,b,c,d){
    console.log(arguments);
}
console.log(min(1,2,3,4));



function min(){
    console.log(arguments);
}
console.log(min(1,2,3,4));


function min(){
    console.log(arguments.length);
}
console.log(min(1,2,3,4));
//array methods are not applicable



function min(){
    console.log(arguments);
    console.log(arguments.length);
    arguments.push(1);
}


