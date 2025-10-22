
function hey(){
    alert("wrong");
}
function say(){
    alert("issue");
}
let a=document.querySelectorAll('button');
for(btn of a){
    btn.addEventListener("click",say);
    btn.addEventListener("click",hey);
    //btn.addEventListener("dblclick",function(){
       // console.log("double clicked")
    }//);
//}
