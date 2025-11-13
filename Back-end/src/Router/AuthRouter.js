import {Router} from "express";
import { GetAllUsers, RefreshToken, UserLogin, UserLogout, UserRegister } from "../Controller/AuthController.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";

const router=Router();


router.post("/signup",UserRegister);
router.post("/login",UserLogin);
router.post("/logout",UserLogout);
router.post("/refresh",RefreshToken);
router.get("/getallusers",GetAllUsers);
router.get("/check", AuthMiddleware, (req, res) => {//Check if the user is currently logged in by validating the access token stored in cookies,used for protected route in frontend
  res.json({ success: true, message: "User is logged in" });
});


export default router;