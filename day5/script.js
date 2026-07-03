// let a=9;
// let b="9";
// let c=a+90
// console.log(c)
// let d=b+"90";
// console.log(d)
// console.log(a==b)


// let a=[1,"g",90,true,"hello"]
// a[2]=808;
// console.log(a[2])

// let a=[1,"g",90,true,"hello"]
// a[a.length]="wolf"
// a.push("new value")
// let c=a.pop()
// console.log(c)

// let a=[1,"g",90,true,"hello"]
// let b=a;
// let c=1;
// let d=c;
// console.log(b===a); //this will be true

// let a=[1,"g",90,true,"hello"]
// let b=[1,"g",90,true,"hello"]
// console.log(b===a)// this will be false coz the memory loacation will be different


// let a=[1,"g",90,true,"hello"]
// a.unshift("end")
// console.log(a)

// let obj={
//     name:"dharani",
//     age:8,
//     ispassed:true
// }
// obj.name="rohan"
// obj.new="new value"
// console.log(obj)
// console.log(obj[name])

//unary operator,binary operator,tertiary operator
// a=10 //unary operator
// console.log(a++,a)
// console.log(++a,a)

// a=10//tertiary operator
// b=90
// let c=(a==b)?"hi":"hello"


// a=10
// b=20
// if(a>b){
//     console.log(false)
// }
// else{
//     console.log(true)
// }

// let age=Number(prompt("enter your age"));
// if(age==18){
//     console.log("cannot vote must be 18plus")
// }else if(age>18){
//     console.log("can vote")
// }else if(age<18){
//      console.log("can't vote")
// }else{
//     console.log("we need to check")
//  }

// console.log(9+"9")
// console.log("9"+9)
// console.log("9"-9)

// switch(day){
//     case 1:
//         console.log("monday");
//         break;
//     case 2:
//         console.log("tuesday");
//         break;
//     case 3:
//         console.log("wednesday");
//         break;
//     default:
//         console.log(day);
// }

// let age=Number(prompt("enter your age"));
// switch(age){
//     case age==18:
//         console.log("can't vote");
//         break;
//     case age>18:
//         console.log("can vote");
//         break;
//     case age<18:
//         console.log("can't vote");
//         break;
//     default:
//         console.log("need to recheck")
// }

// let arr=[4,5,"hello",99,true,false,"new here",12,56];
// let newArr=arr.slices(3,6)
// console.log(arr);
// console.log(newArr)
// arr.splice(3,2)
// console.log(arr)


// for(i=0;i<9;i++){
//     if(i==2){
//         continue; //skip
//     }
//     if(i==3){
//         break;
//     }
//     console.log(i)
// }

// let result=99
// user=Number(prompt("enter your choice"))
// while(user!== result){-
//     console.log("not true");
//     if(user<result){
//         console.log("less than result")
//     }
//     else if(user>res){
//         console.log("guess is more than the result")
//     }
//     else{
//         console.log("won")
//     }
// }
// console.log("won")

// let result=99
// user=Number(prompt("enter your choice"))
// if(user<result){
//     console.log("less than result")
// }
// else if(user>result){
//     console.log("more than result")
// }
// else{
//     console.log("")
// }

// console.log(2)

// setTimeout(() =>{console.log("here"),3000})

// console.log(4)

// function greet(){
//     console.log("Hello worls!");
// }
// greet()

// let a=function(){
//     console.log("hello")
// }
// a()

// const add=(a,b)=> {
//     console.log("here")
//     return a+b;
// };
// add(3,4)
// let a =()=>{


// }

// {()=>{
//     console.log("this fun will be executed immedialtely!")
// }}();

// (function(a,b){
//     console.log(a+b)
// })(5,6)

// function greet(name){
//     console.log("hello "+name+"how are you")
// }
// function hi(){
//     console.log("i am high")
// }
// greet(hi())//output be lyk i am high hello undifined how are you


// function greet(){
// return 1;
// }
// console.log(greet())

// function loginUser(username){
//     setTimedout(()=>{
//         console.log("user logged in",username);
//         return username+"here";
//     })

// }

// function  loginuser(username,usernameholder){
//     setTimeout{()=>{
//         console.log("fetched user data");
//         usernameholder((username))
//     }}
// }

// function loginUser(username,usernameHolder){
// setTimeout(()=>{
//     console.log("fetched user data");
//     usernameHolder({username})
// },1000)
// }

// loginUser("nitin",function(a){
// console.log(a)
// })

function loginuser(username,callback){
    setTimeout(()=>{
        console.log("user loggged in");
        callback((username));
    },1000);
};

function getuserprofile(user,callback){
    setTimeout(()=>{
        console.log("fetched user proflile")
        callback(user)
    },1000);
};

getuserprofile()