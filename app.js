const express=require("express");
const path=require("path");
const app=express();
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"var","www","index.html"));
})
app.post("/upload",(req,res)=>{
    res.send("submitted,u are hacked now");
})

app.listen(3000,()=>{
    console.log("hell,its working");
})