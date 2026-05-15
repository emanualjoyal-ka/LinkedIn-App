import axios from "axios"
import { API_BASE_URL, API_ENDPOINTS } from "../constants/apiConstants";

//normal use
export default axios.create({
    baseURL:API_BASE_URL
})


//withecredentials means can pass cookies,used for login,logout
export const axiosPrivate=axios.create({
    baseURL:API_BASE_URL,
    withCredentials:true
});


// INTERCEPTOR → runs before every request
axiosPrivate.interceptors.request.use((config) => {
  return config; //allows the request to go through
});

// INTERCEPTOR → runs when response comes
axiosPrivate.interceptors.response.use(
  (response) => response, //allows the response to come through
  async (error) => {
    const originalRequest = error.config; //config contains details of the original request that failed,like url, method, headers,response etc.

    // If access token expired → try refresh (but NOT on auth-check or refresh endpoints)
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes(API_ENDPOINTS.REFRESH_TOKEN) &&
      !originalRequest.url?.includes(API_ENDPOINTS.CHECK_AUTH)
    ) {
      originalRequest._retry = true;

      try {
        // Call refresh token API
        await axiosPrivate.post(API_ENDPOINTS.REFRESH_TOKEN); //this will set new access token in cookies if refresh is successful

        // Retry original request
        return axiosPrivate(originalRequest);
      } catch (err) {
        // If refresh also fails → logout user
        window.location.replace("/");//cant use router.push here because we are outside of react components,so we use window.location.href to redirect to login page
      }
    }

    return Promise.reject(error);
  },
);