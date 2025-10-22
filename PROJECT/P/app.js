let p1=document.createElement("p");
p1.innerText="Hey i am red";
document.querySelector("body").append(p1);
p1.classList.add("red");


let h3=document.createElement("h3");
h3.innerText="Hey i am blue";
document.querySelector("body").append(h3);
h3.classList.add("blue");


let div=document.createElement("div");
let h1=document.createElement("h1");
let p=document.createElement("p");

h1.innerHTML="i am in div";
p.innerText="me too";
div.append(h1);
div.append(p);
div.classList.add("box");
document.querySelector("body").append(div);