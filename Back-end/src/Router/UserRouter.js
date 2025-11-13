import {Router} from "express";
import { Certificates, CoverImage, Education, Experience, ProfileImage, Skills, UserProfile } from "../Controller/UserController.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import upload from "../middleware/multerConfig/Multer.js";

const router=Router();

router.post("/",AuthMiddleware,UserProfile);
router.post("/education",AuthMiddleware,Education);
router.post("/skills",AuthMiddleware,Skills);
router.post("/experience",AuthMiddleware,Experience);
router.post("/profile-image",AuthMiddleware,upload.single("image"),ProfileImage);
router.post("/cover-image",AuthMiddleware,upload.single("image"),CoverImage);
router.post("/certificates",AuthMiddleware,upload.single("image"),Certificates);


export default router;