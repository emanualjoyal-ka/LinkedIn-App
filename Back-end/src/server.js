import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import AuthRouter from "./Router/AuthRouter.js"
import ForgotPassRouter from "./Router/ForgotPassRoute.js";
import PostRouter from "./Router/PostRouter.js"
import UserRouter from "./Router/UserRouter.js"
import cookieParser from "cookie-parser";
import cors from "cors";



const app=express();

app.use(express.json());
app.use(cookieParser());
dotenv.config();
app.use(cors({
    origin:process.env.DEV_FRONTEND_URL,
    credentials:true
}))


mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("✅ Connected to MONGODB");
}).catch((err)=>{
    console.log("❌ Failed to connect to MONGODB");
})


app.use("/api/auth",AuthRouter);
app.use("/api/forgot-password",ForgotPassRouter);
app.use("/api/post",PostRouter);
app.use("/api/profile",UserRouter);
app.use("/api/health",(_,res)=>{
    res.json({status:"ok"})
})


app.listen(process.env.PORT,()=>{
    console.log(`✅ Server is running on http://localhost:${process.env.PORT}`);
})