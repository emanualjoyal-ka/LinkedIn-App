import User from "../Schema/UserSchema.js";
import bcrypt from "bcrypt"
import { LoginValidation, RegisterValidation } from "../Validations/UserValidation.js";
import Session from "../Schema/SessionSchema.js";
import {v4 as uuidv4} from "uuid";
import jwt from "jsonwebtoken";

export const UserRegister=async (req,res)=>{
    try {

        const {error}=RegisterValidation.validate(req.body);

        if(error){
           return res.status(404).json({message:error.details[0].message});
        }

        const {email,password}=req.body;

        const userExist=await User.findOne({email});

        if(!email || !password){
            return res.status(404).json({error:"email and password are required"})
        }
        
        if(userExist){
            return res.status(404).json({error:"User already exist"})
        }

        const hashedPwd=await bcrypt.hash(password,10);

        const userData=await User.create({
            email:email,
            password:hashedPwd
        })

        res.status(201).json({success:true,data:userData});
        
    } catch (error) {
        res.status(500).json({error:"SERVER ERROR"})
    }
}


export const UserLogin=async (req,res)=>{
    try {
        const {error}=LoginValidation.validate(req.body);
        if(error){
            return res.status(404).json({message:error.details[0].message})
        }

        const {email,password}=req.body;

        if(!email || !password){
            return res.status(404).json({error:"email and passwor required"});
        }

        const UserExist=await User.findOne({email});

        if(!UserExist){
            return res.status(404).json({success:false,message:"User not found"});
        }

        const pwdMatch=await bcrypt.compare(password,UserExist.password);
        if(!pwdMatch){
            return res.status(404).json({error:"Invalid password"});
        }

        await Session.updateMany({userId:UserExist._id},{valid:false});

        const tokenId=uuidv4();

        await Session.create({
            userId:UserExist._id,
            tokenId:tokenId,
            refreshToken:"",
            valid:true,
            ipaddress:req.ip,
            userAgent:req.headers["user-agent"],
            createdAt:new Date(),
            lastUsedAt:new Date()
        })

        const accessToken=jwt.sign(
            {userId:UserExist._id,email:UserExist.email,jti:tokenId},
            process.env.JWT_SECRET,
            {expiresIn:process.env.ACCESS_TOKEN_EXPIRE || "5m"}
        );

        const refershToken=jwt.sign(
            {userId:UserExist._id,email:UserExist.email},
            process.env.REFRESH_TOKEN,
            {expiresIn:process.env.REFRESH_TOKEN_EXPIRE || "7d"}
        )
        
        await Session.updateOne({userId:UserExist._id},{refreshToken:refershToken});

        res.cookie("accessToken",accessToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite:process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge:5*60*1000
        })

        res.cookie("refreshToken",refershToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite:process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge:7*24*60*60*1000
        })

        res.json({
            email:UserExist.email,
            accessToken:accessToken,
            message:"Login successfully"
        })

    } catch (error) {
        res.status(500).json({error:"SERVER ERROR"})
    }
}


export const UserLogout=async (req,res)=>{
    try {
        const refreshToken=req.cookies.refreshToken;

        if(refreshToken){
            const session=await Session.findOne({refreshToken:refreshToken,valid:true});
            if(session){
                session.refreshToken="",
                session.valid=false
                await session.save();
            }
        }

        res.clearCookie("accessToken",{
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite:process.env.NODE_ENV === "production" ? "none" : "strict"
        })
        
        res.clearCookie("refreshToken",{
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite:process.env.NODE_ENV === "production" ? "none" : "strict"
        })

        res.json({success:true,message:"Logged out successfully"})

    } catch (error) {
        res.status(500).json({erro:"SERVER ERROR"})
    }
}

export const RefreshToken=async (req,res)=>{
    try {
        const {refershToken}=req.cookie;
        if(!refershToken){
            return res.status(401).json({success:false,message:"Refresh token not found"})
        };

        const session=await Session.findOne({refreshToken:refershToken,valid:true});

        if(!session){
            return res.status(403).json({success:false,message:"Expired session, Login again"})
        }

        jwt.verify(refershToken,process.env.REFRESH_TOKEN,(err,decode)=>{
            if(err){
                return res.status(403).json({success:false,message:"Expired refresh token"})
            }

            const newAcessToken=jwt.sign(
                {userId:decode.id,email:decode.email,jti:session.tokenId},
                process.env.JWT_SECRET,
                {expiresIn:process.env.ACCESS_TOKEN_EXPIRE || "5m"}
            );

            res.cookie("accessToken",newAcessToken,{
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
                maxAge: 5 * 60 * 1000,
             })

             res.json({success:true,accessToken:newAcessToken});
             
        })

    } catch (error) {
        res.status(500).json({error:"SERVER ERROR"})
    }
}


export const GetAllUsers=async (req,res)=>{
    try {
        const users=await User.find().select("-password");
        if(!users || users.length === 0){
            return res.status(404).json({success:false,error:"Users not found or No users"})
        }

        res.status(200).json({success:true,data:users})


    } catch (error) {
        res.status(500).json({error:"SERVER ERROR"})
    }
}