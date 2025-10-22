let a=document.querySelector('button')
let b=document.querySelector('ul')
let c=document.querySelector('input')
a.addEventListener("click",function(){
    let item=document.createElement("li")
    item.innerText=c.value

    let btn=document.createElement("button")
    btn.innerText="delete"
    btn.classList.add("delete")

    item.appendChild(btn)
    b.appendChild(item)
    console.log(c.value)
    c.value=""
})
/*
b.addEventListener("click",function(event){
    console.log(event.target)
    console.log("btn clicked")
})


b.addEventListener("click",function(event){
    console.log(event.target.nodeName)
    console.log("btn clicked")
})


b.addEventListener("click",function(event){
    if(event.target.nodeName=="BUTTON"){
        console.log("delete")
    }else{
        console.log("dont delete")
    }
    })


    b.addEventListener("click",function(event){
        if(event.target.nodeName=="BUTTON"){
           let list=event.target.parentElement;
           console.log(list)
           console.log("delete")
        }
        })
        */

        b.addEventListener("click",function(event){
            if(event.target.nodeName=="BUTTON"){
               let list=event.target.parentElement;
               list.remove()
               console.log("delete")
            }
            })

