const express=require("express");
const mongoose=require("mongoose");
const taskroutes=require("./Routes/Routes.js");
const Cors =require('cors')
require("dotenv").config();
const app=express()

app.use(Cors())
app.use(express.json());
app.use(express.urlencoded({extended:true}));

mongoose.connect(process.env.MONGODB_URI)
.then(()=>{console.log('DB Connected...')})
.then(()=>{app.listen(process.env.PORT,()=>{console.log('server starts')})})
.catch((err)=>{console.log(err)})


app.use("/api",taskroutes)
