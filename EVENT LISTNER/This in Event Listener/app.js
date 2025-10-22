let a=document.querySelector('button');
let p=document.querySelector('p');
let h1=document.querySelector('h1');
let h3=document.querySelector('h3');
a.addEventListener("click",function(){
    console.log(this)
    this.style.backgroundColor="blue";
})
p.addEventListener("click",function(){
    console.log(this)
    this.style.backgroundColor="blue";
})
h1.addEventListener("click",function(){
    console.log(this)
    this.style.backgroundColor="blue";
})
h3.addEventListener("click",function(){
    console.log(this)
    this.style.backgroundColor="blue";
})


function color(){
    console.log(this)
    this.style.backgroundColor="blue";
}
a.addEventListener("click",color)
p.addEventListener("click",color)
h1.addEventListener("click",color)
h3.addEventListener("click",color)

//a is a variable that holds a reference to the button element you selected using document.querySelector('button').

//Inside the event listener, when you use a regular function (not an arrow function), the this keyword refers to the element the event is bound to — in this case, also the same button.