import express from "express";
import dotenv from "dotenv";
import connectDb from "./src/db/db.js";
import cookieParser from "cookie-parser";
import router from "./src/routes/auth.routes.js";

dotenv.config(); // to load the variable from .env file

const app=express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",router);
const PORT=process.env.PORT;
app.get('/',(req,res)=>{
    res.status(200).json({
        "success":true,
        "message":"the campusKart server is running"
    })
})

connectDb();

app.listen(PORT,(req,res)=>{
    console.log(`server is running on the port:${PORT}`);
})