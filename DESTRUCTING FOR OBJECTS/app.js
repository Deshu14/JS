const stud={
    name:"Devanshu",
    age:20,
    class:"SY",
    subjects:["phy","che","maths"],
    username:"devanshu",
    password:"abcd",
};
/*let username=stud.username;
let password=stud.password;
console.log(username);*/
//this method is not suitable for large no of variables


/*let {username,password}=stud;
console.log(username);
*/


let {username:user,password,city="Mumbai"}=stud;
console.log(user);
console.log(city);
console.log(username);
