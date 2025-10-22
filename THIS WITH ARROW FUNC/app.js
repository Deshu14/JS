const stud={
    name:"Devanshu",
    marks:95,
    prop:this,  //global scope
    getName:function(){
        console.log(this);
        return this.name;
    },
    getMarks: ()=>{
        console.log(this);
        return this.marks;
    },
    getInfo1:function(){
        setTimeout(()=>{
            console.log(this);  //student
        },2000);
    },
    getInfo2:function(){
        setTimeout( function() {
            console.log(this);   //window
        },2000);
    },
};
console.log(stud);
console.log(stud.getName());
console.log(stud.getMarks());
console.log(stud.getInfo1());
console.log(stud.getInfo2());
