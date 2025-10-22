let img=document.querySelector('img');
console.dir(img);
console.log(img.style);


let heading=document.querySelector('h1');
console.log(heading.style);


heading.style.color='purple';
console.log(heading.style.color);
heading.style.backgroundColor='yellow';
console.log(heading.style.backgroundcolor);


let links=document.querySelectorAll('.box a');
for(let i=0;i<links.length;i++){
    links[i].style.color="purple";
}


for(link of links){
    link.style.color="green";
}

let box=document.querySelector('.box');
console.log(box.style);
//style empty
//if we set style in js than it is visible