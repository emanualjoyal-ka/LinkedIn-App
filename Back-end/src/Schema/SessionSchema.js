import mongoose from "mongoose";


const Sessionschema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    tokenId:{
        type:String,
        required:true
    },
    refreshToken:{
        type:String
    },
    ipaddress:{
        type:String
    },
    userAgent:{
        type:String
    },
    valid:{
        type:Boolean,
        default:true
    },
    createdAt:{
        type:Date,
        default:Date.now()
    },
    lastUsedAt:{
        type:Date,
        default:Date.now()
    }
})

export default mongoose.model("Sessions",Sessionschema);