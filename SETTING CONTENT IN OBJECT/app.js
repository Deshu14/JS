let para=document.querySelector('p');
console.dir(para);
console.log(para.innerText);
console.log(para.innerHTML);
console.log(para.textContent);


console.log(para.innerText="<b>Devanshu</b> Yeole");
//console.log(para.innerHTML="<b>Devanshu</b> Yeole");
let heading=document.querySelector('h1');
heading.innerHTML="<U>Spider Man</u>";
console.log(heading.innerHTML);

heading.innerHTML=`<u>${heading.innerText}</u>`;
console.dir(heading.innerHTML);