import {Router} from "express";
import { NewPassword, SendOtp, VerifyOTP } from "../Controller/ForgotPasswordController.js";


const router=Router();

router.post("/email",SendOtp);
router.post("/verifyotp",VerifyOTP);
router.post("/new-password",NewPassword);


export default router;