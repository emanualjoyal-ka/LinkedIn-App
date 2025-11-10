
//NOT USING(USE SendEmail.js)
// import nodemailer from "nodemailer";
// import dotenv from "dotenv"
// dotenv.config();


// console.log("EMAIL_ID:", process.env.SMTP_EMAIL);
// console.log("EMAIL_PASS:", process.env.SMTP_KEY ? "✅" : "❌");

// const transporter =nodemailer.createTransport({
//       host: "smtp-relay.brevo.com",
//   port: 587,
//   secure: false,
//     auth:{
//         user:process.env.SMTP_EMAIL,
//         pass:process.env.SMTP_KEY
//     }
// })


// export const sendEmail=async (email,otp)=>{
//     try {
//         const info=await transporter.sendMail({
//             from:`"LinkedIn App" <${process.env.EMAIL_ID}>`,
//             to:email,
//             subject:"Password Reset OTP",
//             text:`Your OTP for password reset is ${otp}.`
            
//         })
//         console.log("Email Sent Successfully" + info);
        
//     } catch (error) {
//         console.log("EMAIL SEND ERROR;",error.message);
        
//         console.log(error);

//            throw new Error("Email sending failed");
           
//     }
// }