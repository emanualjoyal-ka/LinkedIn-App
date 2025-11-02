import { useMutation, useQueryClient } from "@tanstack/react-query"
import { axiosPrivate } from "../api/axios";
import { API_ENDPOINTS } from "../constants/apiConstants";




export const useRegisterUser=()=>{
    const queryClient=useQueryClient();


    return useMutation({
        mutationFn:async(userData)=>{
            try {
                const response=await axiosPrivate.post(
                    API_ENDPOINTS.SIGN_UP,
                    userData,
                    {
                        withCredentials:true,
                        headers:{"Content-Type":"application/json"}
                    }
                );
                
                return response.data;
                
            } catch (error) {
                console.error("Backend error",error.response?.data); 
                throw error
            }
        },
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["users"]})
        }
    })
}


export const useLoginUser=()=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async(loginData)=>{
            try {
                const response=await axiosPrivate.post(API_ENDPOINTS.LOGIN,
                    loginData,
                    {
                        withCredentials:true,
                        headers:{"Content-Type":"application/json"}
                    }
                );
                console.log(response);
                return response.data;
                
            } catch (error) {
                console.log("BACKEND ERROR",error.response?.data);
                throw error;
                
            }
        },
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["users"]})
        }
    })
}

export const useLogout=()=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async()=>{
           try {
            const response =await axiosPrivate.post(API_ENDPOINTS.LOGOUT,
                {},
                {
                    withCredentials:true,
                }
            );
            queryClient.clear();
            return response.data;
           } catch (error) {
            console.log("logout failed");
            
            throw error;
           }
        },
        onSuccess:()=>{
            console.log("logout success");
            
        },
        onError:()=>{
            console.error("logout error");
            
        }
    })
}