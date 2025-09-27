//import express from "express";

const express = require("express");
let server = express();

//create an api which returns hello world

server.get("/health",(req,res)=>{
    res.json("ok,server is you and running");
})

server.get("/shopify",(req,res)=>{
    res.sendFile(__dirname+"/index.html");
})


server.get("/phone",(req,res)=>{
    res.sendFile(__dirname+"/phone.html");
})


server.get("/mobile",(req,res)=>{
    res.sendFile(__dirname+"/mobile.html");
})

server.get("/watch",(req,res)=>{
    res.sendFile(__dirname+"/watch.html");
})

server.get("/airpods",(req,res)=>{
    res.sendFile(__dirname+"/airpods.html");
})

server.get("/computer",(req,res)=>{
    res.sendFile(__dirname+"/computer.html");
})


server.get("/shoes",(req,res)=>{
    res.sendFile(__dirname+"/shoes.html");
})

server.listen(4000,()=>{
    console.log("Server started on port 4000");
})


