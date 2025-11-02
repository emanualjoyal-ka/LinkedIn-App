import axios from "axios"
import { API_BASE_URL } from "../constants/apiConstants";

//normal use
export default axios.create({
    baseURL:API_BASE_URL
})


//withecredentials means can pass cookies,used for login,logout
export const axiosPrivate=axios.create({
    baseURL:API_BASE_URL,
    withCredentials:true
});