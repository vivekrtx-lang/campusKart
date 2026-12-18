import express from "express";
import dotenv from "dotenv";
import connectDb from "./src/db/db.js";
import cookieParser from "cookie-parser";
import router from "./src/routes/auth.routes.js";
import productRouter from "./src/routes/product.routes.js";
import cors from "cors";

dotenv.config(); // to load the variable from .env file

const app=express();
// CORS Middleware: Frontend (port 5173) ko backend se baat karne ki permission deta hai
app.use(
  cors({
    origin: "http://localhost:5173", // Sirf apne React frontend ko allow karo ("*" mat lagana jab credentials true hon!)
    credentials: true, // Cookies (HttpOnly JWT token) ko frontend-backend ke beech aane-jaane ki permission
  })
);

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",router);
app.use("/api/product",productRouter);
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