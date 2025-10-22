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

let delbtn=document.querySelectorAll('.delete')
for(a of delbtn){
    a.addEventListener("click",function(){
        let b=this.parentElement;
        console.log(b)
        b.remove()
    })
}