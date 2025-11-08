import {Router} from "express";
import { GetAllUsers, RefreshToken, UserLogin, UserLogout, UserRegister } from "../Controller/AuthController.js";

const router=Router();


router.post("/signup",UserRegister);
router.post("/login",UserLogin);
router.post("/logout",UserLogout);
router.post("/refresh",RefreshToken);
router.get("/getallusers",GetAllUsers);


export default router;