let h1=document.querySelector('h1')

function change(color,delay,nextcolor){
    setTimeout(()=>{
    h1.style.color=color
    nextcolor();
},delay)
}

change("red",1000, ()=>{
    change("blue",1000,()=>{
        change("green",1000);
    });
});


