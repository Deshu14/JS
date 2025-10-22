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
.then(()=>{
    console.log("resolved");
    return savetodb("yeole");
})
.then(()=>{
    console.log("saved")
    return savetodb("hello")
})
.then(()=>{
    console.log("success")
})
.catch(()=>{
    console.log("rejected")
})