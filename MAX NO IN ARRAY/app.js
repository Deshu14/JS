let a=[1,2,3,4,5,9,8];
//normal method
let max=-2;
for(let i=0;i<a.length;i++){
    if(max<a[i]){
        max=a[i];
    }
}
console.log(max);

//reduce method
let b=a.reduce((max,el)=>{
    if(max<el){
        return el;
    }else{
        return max;
    }
});
console.log(b);