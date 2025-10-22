let a=document.querySelector('form');
a.addEventListener("submit",function(event){
    event.preventDefault();
    alert("submitted");
})