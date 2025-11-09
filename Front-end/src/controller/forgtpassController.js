import { useMutation, useQueryClient } from "@tanstack/react-query"
import { axiosPrivate } from "../api/axios";
import { API_ENDPOINTS } from "../constants/apiConstants";



export const UseGetEmail=()=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async(email)=>{
            try {
                const response=await axiosPrivate.post(
                    API_ENDPOINTS.FORGOT_PASS,
                    {email},
                    {
                        withCredentials:true,
                        headers:{"Content-Type":"application/json"}
                    }
                );
                console.log(response);
                return response.data;
                
            } catch (error) {
                console.log(error.response.data);
                throw error
            }
        }
    })
}


export const UseVerifyOtp=()=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async (data)=>{
            try {
                const response=await axiosPrivate.post(
                    API_ENDPOINTS.VERIFY_OTP,
                    data,
                    {
                        withCredentials:true,
                        headers:{"Content-Type":"application/json"}
                    }
                );
                console.log(response);
                return response.data;
            } catch (error) {
                console.log(error.response.data);
                throw error;
            }
        }
    })
}


export const UseResetPassword=()=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async (data)=>{
            try {
                const response=await axiosPrivate.post(API_ENDPOINTS.RESET_PASS,
                    data,
                    {
                        withCredentials:true,
                        headers:{"Content-Type":"application/json"}
                    }
                );
                console.log(response);
                return response.data;
            } catch (error) {
                console.log(error.response.data);
                throw error;
            }
        }
    })
}