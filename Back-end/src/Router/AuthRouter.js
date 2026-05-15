import {Router} from "express";
import { GetAllUsers, getCurrentUser, GetUser, RefreshToken, UserLogin, UserLogout, UserRegister } from "../Controller/AuthController.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";

const router=Router();


router.post("/signup",UserRegister);
router.post("/login",UserLogin);
router.post("/logout",UserLogout);
router.post("/refresh",RefreshToken);
router.get("/getuser",AuthMiddleware,GetUser);
router.get("/getallusers",AuthMiddleware,GetAllUsers);
router.get("/me", AuthMiddleware,getCurrentUser);


export default router;