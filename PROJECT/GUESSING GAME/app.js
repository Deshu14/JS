const max=prompt("enter max no");
const random=Math.floor(Math.random()*max)+1;
let guess=prompt("guess number");
while(true){
    if(guess=="quit"){
        console.log("User Quit");
        break;
    }
    if(guess==random){
        console.log("You are right");
        break;
    }else if(guess<random){
        guess=prompt("too small guess");
    }
    else {
        guess=prompt("too large guess");
    }
    /*else{
        guess=prompt("wrong guess");
    }*/
}
console.log(random);