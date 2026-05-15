import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { axiosPrivate } from "../api/axios";
import { API_ENDPOINTS } from "../constants/apiConstants";


//create post
export const useCreatePost=()=>{
    const queryClient=useQueryClient();

    return useMutation({
        mutationFn:async(data)=>{
            try {
                
                const response=await axiosPrivate.post(
                    API_ENDPOINTS.CREATE_POST,
                    data,
                    {
                        withCredentials:true,
                        headers:{"Content-Type" : "multipart/form-data"}
                    },
                    
                );
                console.log(response);
                return response.data;

            } catch (error) {
                console.log(error);
                throw error;
            }
        },
        onSuccess:(data)=>{
            if(data.success){
                queryClient.invalidateQueries({queryKey:["posts"]});
            }
        }
    })
}

//get all posts
export const useGetAllPosts=()=>{
    
    return useQuery({
        queryKey:["posts"],
        queryFn:async ()=>{
            try {
                const response=await axiosPrivate.get(API_ENDPOINTS.GET_ALL_POST);
                return response.data.data;
            } catch (error) {
                console.log(error);
                throw error;
                
            }
        }
    })
}

