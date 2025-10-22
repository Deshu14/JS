let p=document.createElement('p');
p.innerText="Devanshu Yeole";
console.dir(p);
let box=document.querySelector('.box');
box.appendChild(p);


p.append(" this is new text");
let btn=document.createElement('button');
console.dir(btn);
btn.innerText="click Me";
p.append(btn);


console.log(box.prepend(p));