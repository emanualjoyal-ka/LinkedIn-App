import { sendEmail } from "../middleware/NodeMailer.js";
import OtpSchema from "../Schema/OtpSchema.js";
import User from "../Schema/UserSchema.js";
import bcrypt from "bcrypt";
import { emailValidation, OtpValidation, resetPassValidation } from "../Validations/ResetPassValidation.js";

export const SendOtp = async (req, res) => {
  try {

    const {error}=emailValidation.validate(req.body);

    if(error){
      return res.status(404).json({message:error.details[0].message })
    }

    const { email } = req.body;

    const UserExist = await User.findOne({ email });

    if (!UserExist) {
      return res.status(404).json({ error: "Email not found" });
    }

    const OTP = Math.floor(100000 + Math.random() * 900000).toString();

    await OtpSchema.deleteMany({ email });

    await OtpSchema.create({
      email: email,
      resetOtp: OTP,
      expiresIn: Date.now() + 10 * 60 * 1000,
    });

    await sendEmail(email, OTP);

    res
      .status(200)
      .json({ success:true, message: "OTP has been send to your email" });
  } catch (error) {
    res.status(500).json({ error: "SERVER ERROR" });
  }
};

export const VerifyOTP = async (req, res) => {
  try {


    const {error}=OtpValidation.validate(req.body);

    if(error){
      return res.status(404).json({message:error.details[0].message})
    }

    const { email, otp } = req.body;

    const UserExist = await OtpSchema.findOne({ email });

    if (!UserExist) {
      return res.status(404).json({ error: "User not found" });
    }

    if (UserExist.resetOtp.toString() !== otp || UserExist.expiresIn < Date.now()) {
      await OtpSchema.deleteMany({ email });
      return res.status(404).json({ error: "Invalid or OTP expired" });
    }

    await OtpSchema.deleteMany({email});

    res
      .status(200)
      .json({ success: true, message: "OTP verified successfully" });
  } catch (error) {
    res.status(500).json({ error: "SERVER ERROR" });
  }
};

export const NewPassword = async (req, res) => {
  try {

    const {error}=resetPassValidation.validate(req.body);

    if(error){
      return res.status(404).json({message:error.details[0].message})
    }

    const { email, newPassword, confirmPassword } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ error: "Password dont match" });
    }

    const hashedPwd = await bcrypt.hash(newPassword, 10);

    user.password = hashedPwd;

    await user.save();

    await OtpSchema.deleteMany({ email });

    res
      .status(200)
      .json({ success: true, message: "password changed Successfully" });
  } catch (error) {
    res.status(500).json({ error: "SERVER ERROR" });
  }
};
