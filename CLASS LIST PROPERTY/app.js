let img=document.querySelector('img');
console.log(img.classList);


let heading=document.querySelector('h1');
/*console.log(heading.classList);
heading.classList.add("abc");
console.log(heading.classList);


heading.classList.add("green","underline");
console.log(heading.classList);


heading.classList.remove("underline");
console.log(heading.classList);
*/
//or

heading.setAttribute('class','green');
console.log(heading.classList);


console.log(heading.classList.contains("underline"));


console.log(heading.classList.toggle("green"));
console.log(heading.classList.toggle("underline"));
console.log(heading.classList.toggle("green"));


let box=document.querySelector(".box");
box.classList.add("yellow");
console.log(heading.classList);
