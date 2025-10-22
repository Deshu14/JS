// in this 3 no are displayed at a time
/*
function get(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let n=Math.floor(Math.random()*10+1)
            console.log(n)
            resolve()
        },1000)
    })
}
async function demo(){
    get()
    get()
    get()
}
console.log(demo())
*/

/*
function get(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let n=Math.floor(Math.random()*10+1)
            console.log(n)
            resolve()
        },1000)
    })
}
async function demo(){
    await get()
    await get()
     get()
}
console.log(demo())
*/

let h1=document.querySelector('h1')
function change(color,delay){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            h1.style.color=color
            console.log(`color changed to ${color}`)
            resolve("color changed")
        },delay)
    })
}
async function demo() {
    await change("red",1000)
    await change("blue",1000)
    await change("green",1000)
}
console.log(demo())