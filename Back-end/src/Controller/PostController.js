import cloudinary from "../middleware/cloudinaryConfig/Cloudinary.js";
import Post from "../Schema/PostSchema.js";

//create a post
export const CreatePost = async (req, res) => {
  try {
    const { description } = req.body;
    const userId = req.user.id;

    let imgUrl = "";
    let imgId = "";
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "LinkedIn_images" },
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
    const post = await Post.create({
      userId: userId,
      description: description,
      imageUrl: imgUrl,
      imageId: imgId,
    });
    res.status(200).json({ success: true, data: post });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "SERVER ERROR" });
  }
};

//likes
export const Likes = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({ success: false, error: "Post not found" });
    }

    const userId = req.user.id;
    const alreadyLiked = post.likes.includes(userId);

    if (alreadyLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userId);

      await post.save();
      return res
        .status(200)
        .json({
          success: true,
          message: "Post unliked",
          likes: post.likes.length,
        });
    } else {
      post.likes.push(userId);

        await post.save();

      return res
        .status(200)
        .json({
          success: true,
          message: "Post liked",
          likes: post.likes.length,
        });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "SERVER ERROR" });
  }
};


//Comments
export const Comments=async (req,res)=>{
    try {

        const {id}=req.params;

        const {text}=req.body;

        if(!text){
            return res.status(400).json({error:"Comment is required"})
        }

        const post =await Post.findById(id);
        if(!post){
            return res.status(404).json({success:false,error:"Post not found"})
        }

        const userId=req.user.id;

        post.comments.push({
            userId:userId,
            text:text,
            createdAt:new Date()
        })

        await post.save();

        res.status(200).json({success:true,message:"Comment added",comment:post.comments})
        
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error:"SERVER ERROR"})
    }
}


//get all posts
export const GetAllPosts = async (req, res) => {
  try {
    const posts = await Post.find({}).sort({createdAt:-1}).populate("userId","userName profileImage status").populate("comments.userId", "userName profileImage");

    if (!posts || posts.length === 0) {
      return res
        .status(404)
        .json({ success: false, error: "No post available" });
    }

    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    console.log(error);

    res.status(500).json({ error: "SERVER ERROR" });
  }
};

//Get single post
export const GetPostById = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({ success: false, error: "No post found" });
    }

    res.status(200).json({ success: true, data: post });
  } catch (error) {
    console.log(error);

    res.status(500).json({ error: "SERVER ERROR" });
  }
};

//delete post
export const DeletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({ success: false, error: "Post not found" });
    }


    if(post.userId.toString() !== id){
      return res.status(403).json({errro:"Unauthorized user, can't delete this post"})
    }

    if (post.imageId) {
      await cloudinary.uploader.destroy(post.imageId);
    }

    await Post.findByIdAndDelete(id);

    res
      .status(200)
      .json({ success: true, message: "Post deleted Successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "SERVER ERROR" });
  }
};
