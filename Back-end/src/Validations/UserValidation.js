import joi from "joi"


export const RegisterValidation=joi.object({
    email:joi.string().email().required(),
    password:joi.string().required().min(6)
})

export const LoginValidation=joi.object({
    email:joi.string().email().required(),
    password:joi.string().required().min(6)
})