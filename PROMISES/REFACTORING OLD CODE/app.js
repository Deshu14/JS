let h1=document.querySelector('h1')

function change(color,delay){
    return new Promise((success,failure)=>{
        setTimeout(()=>{
            h1.style.color=color
            success("color changed")
        },delay)
    })
}

change("blue",1000)
.then(()=>{
    console.log("blue completed")
    return change("orange",1000)
}) 
.then(()=>{
    console.log("orange")
    return change("green",1000)
})
.then(()=>{
    console.log("green")
})