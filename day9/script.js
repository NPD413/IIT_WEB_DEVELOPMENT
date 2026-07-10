const express=require("express");
const app=express();
const tasks=[]
let nextIndex=1;

app.use(express.json());


app.get("/",(req,res)=>{
    res.json({title:"water the plants",completed:true});
});

app.post("/",(req,res)=>{
    const title=req.body.title;
    tasks.push({id:nextIndex++,title,completed:false});
    console.log(tasks);
    res.json({message:"successfully created a task"});
});

app.listen(3001,()=>{
    console.log("server started on port 3001");
});