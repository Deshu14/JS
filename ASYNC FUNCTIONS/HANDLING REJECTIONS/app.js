let h1=document.querySelector('h1')
function change(color,delay){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let n=Math.floor(Math.random()*5+1)
            if(n>3){
                reject("promise reject")
            }
            h1.style.color=color
            console.log(`color changed to ${color}`)
            resolve("color changed")
        },delay)
    })
}
async function demo() {
    try{
    await change("red",1000)
    await change("blue",1000)
    await change("green",1000)
    }catch(err){
        console.log(err)
    }
    let a=5;
    console.log(a)
}
console.log(demo())