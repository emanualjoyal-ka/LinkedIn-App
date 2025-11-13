import mongoose from "mongoose";

const Experience=new mongoose.Schema({
     companyName:{
            type:String
        },
        designation:{
            type:String
        },
        joinDate:{
            type:String
        },
        endDate:{
            type:String,
            default:"Present"
        }
})


const Education=new mongoose.Schema({
     
        collegeName:{
            type:String
        },
        course:{
            type:String
        },
        startYear:{
            type:String
        },
        endYear:{
            type:String,
            default:"Present"
        }
    
})

const UserSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },
    userName:{
        type:String,
        trim:true
    },
    profileImage:{

        imageUrl:{
        type:String,
        default:"https://res.cloudinary.com/dv2iv6cag/image/upload/v1763062193/usericon_wunso3.png"
        },
        imageId:{
            type:String
        }
    },
    coverImage:{
        imageUrl:{
        type:String,
        default:"https://res.cloudinary.com/dv2iv6cag/image/upload/v1763062262/usericon_b9sk4m.png"
        },
        imageId:{
            type:String
        }
    },
    status:{
        type:String
    },
    about:{
        type:String
    },
    userPlace:{
        type:String
    },
    education:[Education],
    skills:[
        {type:String}
    ],
    certificates:[
        {
        certImage:{
            imageUrl:{
                type:String
            },
            imageId:{
                type:String
            }
        },
        courseName:{
            type:String
        },
        issueDate:{
            type:String
        },
        place:{
            type:String
        }
    }
],
    experience:[Experience]
},{
    timestamps:true
})


export default mongoose.model("User",UserSchema);