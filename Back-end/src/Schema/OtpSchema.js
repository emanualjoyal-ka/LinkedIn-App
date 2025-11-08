import mongoose from "mongoose";




const OtpSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    resetOtp:{
        type:Number,
        default:null
    },
    expiresIn:{
        type:Date,
        default:null
    }
})


export default mongoose.model("resetPassword",OtpSchema);