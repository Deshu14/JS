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

console.log(savetodb("devanshu"))
