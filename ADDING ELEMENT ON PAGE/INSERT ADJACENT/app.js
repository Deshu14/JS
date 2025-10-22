
let btn=document.createElement('button');
btn.innerText="NEW BUTTON";
let p=document.querySelector('p');
console.log(p);


p.insertAdjacentElement('beforebegin',btn);
p.insertAdjacentElement('afterbegin',btn);
p.insertAdjacentElement('beforeend',btn);
p.insertAdjacentElement('afterend',btn);