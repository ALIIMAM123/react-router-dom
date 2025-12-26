
import axios from "axios";
const axiosInstance = axios.create({
    baseURL:"https://fakestoreapi.com",
    headers:{
        "Content-Type":"application/json",
    }
})

// Add Interceptor for token , logging , etc.

axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }   
     return config;
},(error) => Promise.reject(error)

)

export default axiosInstance;