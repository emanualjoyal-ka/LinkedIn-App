import joi from "joi";


export const emailValidation=joi.object({
    email:joi.string().email().required()
})

export const OtpValidation=joi.object({
    email:joi.string().email().required(),
    otp:joi.string().required().min(6)
})


export const resetPassValidation=joi.object({
    email:joi.string().email().required(),
    newPassword:joi.string().required().min(8),
    confirmPassword:joi.string().required().min(8)
})