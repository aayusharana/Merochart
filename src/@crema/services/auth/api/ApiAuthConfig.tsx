import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "http://192.168.1.75:8000/api/auth/",
  withCredentials: true, 
});

