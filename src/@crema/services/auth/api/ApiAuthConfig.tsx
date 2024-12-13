import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "https://nepse-trends.arjun.name.np/api/auth/",
  withCredentials: true, // Important if CSRF token comes via cookies
});

// Add a request interceptor to include the CSRF token
axiosInstance.interceptors.request.use((config) => {
  const csrfToken = document.cookie
    .split("; ")
    .find((row) => row.startsWith("csrftoken="))
    ?.split("=")[1];

  if (csrfToken) {
    config.headers["X-CSRFToken"] = csrfToken;
  }
  console.log("CSRF Token:", csrfToken);

  return config;
});




// import axios from "@crema/services/axios";

//   const getCSRFToken = (): string | null => {
//     const cookieValue = document.cookie.split('; ').find(row => row.startsWith('csrftoken='));
//     return cookieValue ? cookieValue.split('=')[1] : null;
//   };
  
//   const csrfToken = getCSRFToken() || "";
//   console.log("CSRF Token:", csrfToken);
  
//   // Include CSRF token in headers
//  export const axiosInstance = axios.create({
//     baseURL: "https://nepse-trends.arjun.name.np/api/auth/",
//     timeout: 10000,
//     withCredentials: true, // Include cookies
//     headers: {
//       "X-CSRFToken": csrfToken,
//       "Content-Type": "application/json",
//     },
//   });
  
//   // Match Django defaults for CSRF
//   axiosInstance.defaults.xsrfCookieName = "csrftoken";
//   axiosInstance.defaults.xsrfHeaderName = "X-CSRFToken";

//   // Interceptor to dynamically add Authorization header
//   axiosInstance.interceptors.request.use(config => {
//     const token = localStorage.getItem("authToken");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     console.log("Request Headers:", config.headers); // Debugging
//     return config;
//   });