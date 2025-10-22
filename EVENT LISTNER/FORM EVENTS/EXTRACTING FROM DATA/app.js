/*
let a=document.querySelector('form');
a.addEventListener("submit",function(event){
    event.preventDefault();
    let b=document.querySelector('input');
    console.dir(b);
    console.dir(b.value);
});

*/
let a=document.querySelector('form');
a.addEventListener("submit",function(event){
    event.preventDefault();
    let b=document.querySelector('#user');
    let c=document.querySelector('#pass');
    console.log(user.value);
    console.log(pass.value);
    alert(`hi ${user.value} your password is set to ${pass.value}`);
});

/*
let a=document.querySelector('form');
a.addEventListener("submit",function(event){
    event.preventDefault();
    console.dir(a);
    console.log(user.value);
    console.log(pass.value);
    alert(`hi ${user.value} your password is set to ${pass.value}`);
});*/