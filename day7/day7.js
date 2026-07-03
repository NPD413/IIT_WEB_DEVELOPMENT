// let arr=[2,3,4,6]
// arr.foreach((element,index,array)=>{
//     element=element*2;
//     console.log(index);
// });

// let students=[
//     {name:"aryan"},
//     {name:"keshav"},
//     {name:"shivasnsh"}
// ]
// students.foreach(
// (c,i)=>{
//     console.log(c.name)//foreach itreates through the list and fetches the value
// }
// )

// let c = [3, 4, 5, 6, 7];

// let d = c.map((element, index, array) => {
//     console.log(element);
//     return element *= 2;
// });

// console.log(d);


// let arr=[2,8,7,6,5,3,2,0];

// let d=arr.filter((c)=>{
//      return c%2===0;
// });
// console.log(d)

// cart=[{name:"tshirt",size:"m",price:20}]


// const p = document.createElement("img");

// p.setAttribute("src", "https://placehold.co/600x200");
// p.setAttribute("alt", "Placeholder Image");

// document.body.append(p);

// document.body.prepend(document.createElement("div").innerHTML="hello world")
// const heading=document.querySelector("h1");
// heading.after(p);
 
// const p =document.querySelector("#third");
// console.log(p);

// let p3=document.createElement("p");
// p3.innerText=3
// p.before(3)

const item=document.querySelector("#list");
console.log(item.children[1].textContent);

