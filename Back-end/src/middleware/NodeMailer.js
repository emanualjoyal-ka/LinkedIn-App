import nodemailer from "nodemailer";
import dotenv from "dotenv"
dotenv.config();


console.log("EMAIL_ID:", process.env.EMAIL_ID);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "✅" : "❌");

const transporter =nodemailer.createTransport({
      host: "smtp.gmail.com",
  port: 465,
  secure: true,
    auth:{
        user:process.env.EMAIL_ID,
        pass:process.env.EMAIL_PASS
    }
})


export const sendEmail=async (email,otp)=>{
    try {
        const info=await transporter.sendMail({
            from:`"LinkedIn App" <${process.env.EMAIL_ID}>`,
            to:email,
            subject:"Password Reset OTP",
            text:`Your OTP for password reset is ${otp}.`
            
        })
        console.log("Email Sent Successfully" + info);
        
    } catch (error) {
        console.log(error);
           throw error;
           
    }
}