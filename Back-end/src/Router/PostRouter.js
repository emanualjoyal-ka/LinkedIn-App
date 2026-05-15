import {Router} from "express";
import { Comments, CreatePost, DeletePost, GetAllPosts, GetPostById, Likes } from "../Controller/PostController.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import upload from "../middleware/multerConfig/Multer.js";


const router=Router();

router.post("/",AuthMiddleware,upload.single("image"),CreatePost);
router.get("/",AuthMiddleware,GetAllPosts);
router.get("/:id",GetPostById);
router.post("/:id",AuthMiddleware,DeletePost);
router.post("/:id/like",AuthMiddleware,Likes);
router.post("/:id/comment",AuthMiddleware,Comments);


export default router;