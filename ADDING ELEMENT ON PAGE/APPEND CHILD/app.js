let p=document.createElement('p');
p.innerText="Devanshu Yeole";
console.dir(p);
let body=document.querySelector('body');
body.appendChild(p);


let box=document.querySelector('.box');
box.appendChild(p);


let btn=document.createElement('button');
console.dir(btn);
btn.innerText="click Me";
let a=box.appendChild(btn);