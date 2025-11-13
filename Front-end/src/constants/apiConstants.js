export const API_BASE_URL=import.meta.env.VITE_DEV_BACKEND_URL;

export const API_ENDPOINTS={
    SIGN_UP:"/api/auth/signup",
    LOGIN:"/api/auth/login",
    LOGOUT:"/api/auth/logout",
    FORGOT_PASS:"/api/forgot-password/email",
    VERIFY_OTP:"/api/forgot-password/verifyotp",
    RESET_PASS:"/api/forgot-password/new-password",
    CREATE_POST:"/api/post/",
    GET_ALL_POST:"/api/post/"
}
