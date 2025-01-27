import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "https://nepse-trends.arjun.name.np/api/auth",
    withCredentials: true, 
    // headers: {
    //   'Accept': '*/*',
    //   'Content-Type': 'application/json',
    //   'Access-Control-Allow-Origin': '*',
    //   'mode': 'no-cors',
    //   'Cross-Origin-Opener-Policy': 'same-origin',
    //   'Referrer-Policy': 'same-origin',
    //   'X-Content-Type-Options': 'nosniff',
    //   'Vary': 'origin, Accept-Language',
    //   'Allow': 'POST, OPTIONS',
    //   'Server': 'localhost'
    // }
});

