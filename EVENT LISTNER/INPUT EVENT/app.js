let form=document.querySelector('form');
form.addEventListener("submit",function(event){
    event.preventDefault();
});


let a=document.querySelector('#user');
a.addEventListener("input",function(){
    console.log("input change");
    console.log("value=",this.value);
});
