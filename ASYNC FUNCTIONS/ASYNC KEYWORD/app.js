/*
async function greet(){
    //return "hello"
}
console.log(greet())
*/

/*
async function greet(){
    arguments.abs()
}
console.log(greet())
*/


async function greet(){
    throw("some random error")
    return "hello"
}
console.log(greet())


greet().then((result)=>{
    console.log("success")
    console.log("result is",result)
})
.catch((err)=>{
    console.log("fail",err)
})