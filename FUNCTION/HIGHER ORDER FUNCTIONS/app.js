function multiple(func,count){
    for(let i=1;i<=count;i++){
        func();
    }
}
let greet=function(){
    console.log("hello");
}
multiple(greet,4);
multiple(function() {console.log("hi")},3);