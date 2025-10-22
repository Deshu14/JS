const stud={
    name:"Devanshu",
    age:20,
    phy:95,
    che:93,
    math:97,
    getAvg(){
        console.log(this);
        let avg=(this.phy+this.che+this.math)/3;
        //console.log(avg);
        console.log(`${this.name} got avg marks=${avg}`);
    }
}
console.log(stud.getAvg());