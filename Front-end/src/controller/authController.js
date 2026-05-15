import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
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

export const useGetLoggedUser=()=>{
    return useQuery({
        queryKey:["user"],
        queryFn:async ()=>{
            try {
                const response=await axiosPrivate.get(API_ENDPOINTS.GET_LOGGED_USER);
                return response.data.data;
            } catch (error) {
                console.log(error);
                throw error;
                
            }
        }
    })
}



