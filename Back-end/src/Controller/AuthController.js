import User from "../Schema/UserSchema.js";
import bcrypt from "bcrypt";
import {
  LoginValidation,
  RegisterValidation,
} from "../Validations/UserValidation.js";
import Session from "../Schema/SessionSchema.js";
import { v4 as uuidv4 } from "uuid";
import jwt from "jsonwebtoken";


//User register
export const UserRegister = async (req, res) => {
  try {
    const { error } = RegisterValidation.validate(req.body);

    if (error) {
      return res.status(404).json({ message: error.details[0].message });
    }

    const { email, password } = req.body;

    const userExist = await User.findOne({ email });

    if (!email || !password) {
      return res.status(404).json({ error: "email and password are required" });
    }

    if (userExist) {
      return res.status(404).json({ error: "User already exist" });
    }

    const hashedPwd = await bcrypt.hash(password, 10);

    const userData = await User.create({
      email: email,
      password: hashedPwd,
    });

    res.status(201).json({ success: true, data: userData });
  } catch (error) {
    res.status(500).json({ error: "SERVER ERROR" });
  }
};


//Login
export const UserLogin = async (req, res) => {
  try {
    const { error } = LoginValidation.validate(req.body);
    if (error) {
      return res.status(404).json({ message: error.details[0].message });
    }

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(404).json({ error: "email and password are required" });
    }

    const UserExist = await User.findOne({ email });

    if (!UserExist && !error) {
      return res
        .status(404)
        .json({
          success: false,
          error: "Wrong email or password. Try again or create an acount.",
        });
    }

    const pwdMatch = await bcrypt.compare(password, UserExist.password);

    if (!pwdMatch && email === UserExist.email) {
      return res
        .status(404)
        .json({
          success: false,
          error: "Wrong email or password. Try again or create an acount.",
        });
    }

    await Session.updateMany({ userId: UserExist._id }, { valid: false });

    const tokenId = uuidv4();

    await Session.create({
      userId: UserExist._id,
      tokenId: tokenId,
      refreshToken: "",
      valid: true,
      ipaddress: req.ip,
      userAgent: req.headers["user-agent"],
      createdAt: new Date(),
      lastUsedAt: new Date(),
    });

    const accessToken = jwt.sign(
      { userId: UserExist._id, email: UserExist.email, jti: tokenId },
      process.env.JWT_SECRET,
      { expiresIn: process.env.ACCESS_TOKEN_EXPIRE || "5m" }
    );

    const refershToken = jwt.sign(
      { userId: UserExist._id, email: UserExist.email },
      process.env.REFRESH_TOKEN,
      { expiresIn: process.env.REFRESH_TOKEN_EXPIRE || "7d" }
    );

    await Session.updateOne(
      { userId: UserExist._id, tokenId: tokenId },
      { refreshToken: refershToken }
    );

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 5 * 60 * 1000,
    });

    res.cookie("refreshToken", refershToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      email: UserExist.email,
      accessToken: accessToken,
      message: "Login successfully",
    });
  } catch (error) {
    res.status(500).json({ error: "SERVER ERROR" });
  }
};


//Logout
export const UserLogout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
      const session = await Session.findOne({
        refreshToken: refreshToken,
        valid: true,
      });
      if (session) {
        session.refreshToken = ""; 
        session.valid = false;
        await session.save();
      }
    }

    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    res.json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ error: "SERVER ERROR" });
  }
};


//Refresh token 
export const RefreshToken = async (req, res) => {
  try {
    const  refershToken  = req.cookies.refershToken;
    if (!refershToken) {
       res.clearCookie("accessToken",{
                httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            });
      res.clearCookie("refreshToken", {
        httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      });
      return res
        .status(401)
        .json({ success: false, message: "Refresh token not found" });
    }

    const session = await Session.findOne({
      refreshToken: refershToken,
      valid: true,
    });

    if (!session) {
       res.clearCookie("accessToken",{
                httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            });
      res.clearCookie("refreshToken", {
        httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      });
      return res
        .status(403)
        .json({ success: false, message: "Expired session, Login again" });
    }

    jwt.verify(refershToken, process.env.REFRESH_TOKEN, (err, decode) => {
      if (err) {
        res.clearCookie("accessToken",{
                httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            });
      res.clearCookie("refreshToken", {
        httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      });
        return res
          .status(403)
          .json({ success: false, message: "Expired refresh token" });
      }

      const newAcessToken = jwt.sign(
        { userId: decode.id, email: decode.email, jti: session.tokenId },
        process.env.JWT_SECRET,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRE || "5m" }
      );

      res.cookie("accessToken", newAcessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        maxAge: 5 * 60 * 1000,
      });

      res.json({ success: true, accessToken: newAcessToken });
    });
  } catch (error) {
     res.clearCookie("accessToken",{
                httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            });
      res.clearCookie("refreshToken", {
        httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      });
    res.status(500).json({ error: "SERVER ERROR" });
  }
};

//Get all users
export const GetAllUsers = async (req, res) => {
  try {
    const user = await User.find().select("-password").sort({createdAt:-1});

    if (!user || user.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "NO users found" });
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ error: "SERVER ERROR" });
  }
};

//Get Logged in user details
export const GetUser=async (req,res)=>{
  try {
    const userId=req.user.id;

    const user=await User.findById(userId);

    if(!user){
      return res.status(404).json({success:false,error:"User not found"})
    }

    res.status(200).json({success:true,data:user})

  } catch (error) {
    res.status(500).json({error:"SERVER ERROR"})
  }
}

export const getCurrentUser = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = req.user;

    res.status(200).json({
      email: user.email,
      userName: user.userName,
    });
  } catch (error) {
    res.status(401).json({ message: "Not authenticated" });
  }
};
