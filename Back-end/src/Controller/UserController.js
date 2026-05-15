import User from "../Schema/UserSchema.js";
import cloudinary from "../middleware/cloudinaryConfig/Cloudinary.js";


//user profile
export const UserProfile=async (req,res)=>{
    try {
        
        const userId=req.user.id;

        const {userName,status,about,userPlace}=req.body;
        
        
        const user=await User.findById(userId);

        if(!userName && !user.userName){
            return res.status(403).json({error:"Username required"})
        }

        if(!user){
            return res.status(404).json({error:"User not found"})
        }

        if(userName) user.userName=userName;
        if(status) user.status=status;
        if(about) user.about=about;
        if(userPlace) user.userPlace=userPlace;

        await user.save();

        res.status(201).json({success:true,data:user})

    } catch (error) {
        console.log(error);
        
        res.status(500).json({error:"SERVER ERROR"})
    }
}

//user education
export const Education=async (req,res)=>{
    try {
        const userId=req.user.id;
        const {collegeName,course,startYear,endYear}=req.body;

        const user =await User.findById(userId);

        if(!user){
            return res.status(404).json({error:"User not found"})
        }

        if(!collegeName || !course || !startYear){
          return res.status(403).json({success:false,error:"All field are required"})
        }

       const educationData={
        collegeName,
        course,
        startYear,
        endYear:endYear || "Present"
       }

       user.education.push(educationData);

        await user.save();

        res.status(201).json({success:true,data:user})


    } catch (error) {
        console.log(error);
        
        res.status(500).json({error:"SERVER ERROR"})
    }
}


//user skills
export const Skills=async (req,res)=>{
    try {

        const userId=req.user.id;
        const {skills}=req.body;

        const user=await User.findById(userId);

        if(!user){
            return res.status(404).json({error:"User not found"})
        }

        if(user.skills.includes(skills)){
            return res.status(403).json({error:"Skill already added"})
        }

        if(skills) user.skills.push(skills);

        await user.save();

        res.status(201).json({success:true,data:user})

    } catch (error) {
        res.status(500).json({error:"SERVER ERROR"})
    }
}


//Experience
export const Experience=async (req,res)=>{try {
    
    const userId=req.user.id;
    const {companyName,designation,joinDate,endDate}=req.body;

    const user=await User.findById(userId);

    if(!user){
        return res.status(404).json({error:"User not found"})
    }

    const experienceData={
        companyName,
        designation,
        joinDate,
        endDate:endDate || "Present"
    }

    user.experience.push(experienceData);

    await user.save();

    res.status(201).json({success:true,data:user})


} catch (error) {
    console.log(error);
    
    res.status(500).json({error:"SERVER ERROR"})
}}


//Profile Image
export const ProfileImage=async (req,res)=>{
    try {
        
        const userId=req.user.id;

        const user=await User.findById(userId);

        if(!user){
            return res.status(404).json({error:"User not found"})
        }

         let imgUrl = "";
    let imgId = "";
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "LinkedIn_profile_images" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        if (req.file && req.file.buffer) {
          stream.end(req.file.buffer);
        } else {
          reject(new Error("File buffer is missing"));
        }
      });

      imgUrl = result.secure_url;
      imgId = result.public_id;

      user.profileImage.imageUrl=imgUrl;
      user.profileImage.imageId=imgId;
    }



        await user.save();

        res.status(201).json({success:true,data:user})

    } catch (error) {
        console.log(error);
        
        res.status(500).json({error:"SERVER ERROR"})
    }
}



//Cover Image
export const CoverImage=async (req,res)=>{
    try {
        
        const userId=req.user.id;

        const user=await User.findById(userId);

        if(!user){
            return res.status(404).json({error:"User not found"})
        }

         let imgUrl = "";
    let imgId = "";
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "LinkedIn_Cover_images" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        if (req.file && req.file.buffer) {
          stream.end(req.file.buffer);
        } else {
          reject(new Error("File buffer is missing"));
        }
      });

      imgUrl = result.secure_url;
      imgId = result.public_id;

      user.coverImage.imageUrl=imgUrl;
      user.coverImage.imageId=imgId;
    }



        await user.save();

        res.status(201).json({success:true,data:user})

    } catch (error) {
        console.log(error);
        
        res.status(500).json({error:"SERVER ERROR"})
    }
}


//Certificates
export const Certificates=async (req,res)=>{
    try {
        
        const userId=req.user.id;

        const {courseName,issueDate,place}=req.body;

        const user=await User.findById(userId);

        if(!user){
            return res.status(404).json({error:"User not found"})
        }

          let imgUrl = "";
    let imgId = "";
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "LinkedIn_Certificate_images" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        if (req.file && req.file.buffer) {
          stream.end(req.file.buffer);
        } else {
          reject(new Error("File buffer is missing"));
        }
      });

      imgUrl = result.secure_url;
      imgId = result.public_id;

    }

        const certificateData={
            certImage:{
                imageUrl:imgUrl,
                imageId:imgId
            }, 
            courseName,
            issueDate,
            place
        }

        user.certificates.push(certificateData);

        await user.save();

        res.status(201).json({success:true,data:user})


    } catch (error) {
        console.log(error);
        res.status(500).json({error:"SERVER ERROR"})
        
    }
}