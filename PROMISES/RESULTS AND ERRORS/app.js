function savetodb(data){
    return new Promise((success,failure)=>{
        let itspeed=Math.floor(Math.random()*10+1);
        if(itspeed>4){
            success("saved");
        }else{
            failure("fail");
        }
    });
}

savetodb("devanshu")
.then((result)=>{
    console.log("resolved");
    console.log("result of promise",result)
    return savetodb("yeole");
})
.then((result)=>{
    console.log("saved")
    console.log("result of promise",result)
    return savetodb("hello")
})
.then((result)=>{
    console.log("success")
    console.log("result of promise",result)
})
.catch((error)=>{
    console.log("rejected")
    console.log("result of promise",error)
})