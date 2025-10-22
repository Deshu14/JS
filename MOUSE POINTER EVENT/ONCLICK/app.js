
let b=document.querySelector('button');
/*console.dir(b);
b.onclick=function(){
    console.log("clicked");
}
//above is applicable only 1 btn


b.onclick=function(){
    alert("clicked");
}


function hey(){
    alert("wrong");
}
b.onclick=hey;
*/


function hey(){
    alert("wrong");
}
let a=document.querySelectorAll('button');
for(btn of a){
    btn.onclick=hey;
}
