function savetodb(data,success,failure){
    let itspeed=Math.floor(Math.random()*10+1);
    if(itspeed>4){
        success();
    }else{
        failure();
    }
}
savetodb("devanshu",()=>{
    console.log("data saved");
    savetodb("Yeole",()=>{
        console.log("success")
        savetodb("hello",()=>{
            console.log("pass")
        },
    ()=>{
        console.log("failure")
    })
    },
    ()=>{
        console.log("fail")
    })
},
()=>{
    console.log("weak connection")
});