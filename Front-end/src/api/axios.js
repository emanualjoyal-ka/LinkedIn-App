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


//interceptors intercepts response from before it goes to react
// axiosPrivate.interceptors.response.use(
//   (response) => response, // if response is OK, just return that response
//   async (error) => {      //if error
//     const prevRequest = error.config;//this contains the axios errors details with the url and all we send check with below console log
//     console.log(error);//check all error details will be there
    

//     // If access token expired & request has not been retried
//     if (error.response?.status === 401 && !prevRequest._retry) {
//       prevRequest._retry = true;//check below the comments below the code to know about _retry
//       try {
//         // 🔄 Call refresh API (cookie sent automatically)
//         const res = await axios.post(
//           `${API_BASE_URL}/auth/refresh`,
//           {},
//           { withCredentials: true }
//         );

//         // No need to store in localStorage if backend sets cookie

//         return axiosPrivate(prevRequest);//resending the API request,prevrequest contains the url and all console log it to see.
//       } catch (refreshError) {
//         console.log("Token refresh failed:", refreshError);

//         // If refresh fails, force logout (Cant use usenavigate because interceptors cant be written with)
//         window.location.href = "/login";
//       }
//     }

//     return Promise.reject(error);//pass all errors to react ,because we only taking the 401 error,check line 26
//   }
// );





/* 

Request sent with old token → fails → error.response.status === 401

Check if _retry exists → it doesn’t → we proceed

Set _retry = true → now we know this request is being retried

Call refresh token API → get new access token

Retry original request using the updated token (axiosPrivate(prevRequest))

If this retry fails again → _retry === true, so we don’t try to refresh again 

*/