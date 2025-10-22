
function hey(){
    alert("wrong");
}
let a=document.querySelectorAll('button');
for(btn of a){
    btn.onclick=hey;
    btn.onmouseenter=function(){
        console.log("clicked");
    }
}
