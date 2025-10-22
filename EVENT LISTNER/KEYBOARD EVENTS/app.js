
let a=document.querySelector('button');
let b=document.querySelector('input');
a.addEventListener("click",function(){
    console.log("clicked");
});
b.addEventListener("keydown",function(event){
    console.log(event)
    console.log(event.key)
    console.log(event.code)
    console.log("pressed");
});

/*
let b=document.querySelector("input");
b.addEventListener("keydown",function(event){
    console.log("code=",event.code);
    if(event.code=="KeyU"){
        console.log("move forward")
    }else if(event.code=="ArrowDown"){
        console.log("move Back")
    }else if(event.code=="ArrowLeft"){
        console.log("move left")
    }else if(event.code=="ArrowRight"){
        console.log("move Right")
    }
});*/