import {Router} from "express";
import { RefreshToken, UserLogin, UserLogout, UserRegister } from "../Controller/AuthController.js";

const router=Router();


router.post("/signup",UserRegister);
router.post("/login",UserLogin);
router.post("/logout",UserLogout);
router.post("/refresh",RefreshToken);


export default router;