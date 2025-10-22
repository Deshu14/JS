let num=[10,20,30,40];
let min=num.reduce((min,el)=>{
    if(min<el){
        return min;
    }else{
        return el;
    }
});
console.log(min);

//function method

function get(num){
    let min=num.reduce((min,el)=>{
        if(min<el){
            return min;
        }else{
            return el;
        }
    });
    return min;
};
console.log(get(num));
console.log(get([1,2,3,4,5]));
