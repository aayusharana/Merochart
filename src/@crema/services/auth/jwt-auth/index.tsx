import axios from '@crema/services/axios';
import type { AxiosResponse } from 'axios';

const jwtAxios = axios.create({
  baseURL: process.env.REACT_APP_API_URL ||'https://dev.nepsetrends.com', // YOUR_API_URL HERE
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

jwtAxios.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.data?.msg === 'Token is not valid') {
      console.log('Token is invalid or expired. Redirecting to login.');
      // Implement a logout action or token refresh if applicable
    }
    return Promise.reject(err);
  }
);
export const setAuthToken = (token?: string) => {
  console.log({token})
  if (token) {
    jwtAxios.defaults.headers.common.Authorization = `Bearer ${token}`;
    localStorage.setItem('token', token);
  } else {
    delete jwtAxios.defaults.headers.common.Authorization;
    localStorage.removeItem('token');
  }
};

// export const loginWithJwt = async (email: string, password: string) => {
//   try {
//     const response = await jwtAxios.post('/auth/login', { email, password });
//     const { token } = response.data;
//     setAuthToken(token); // Store token
//     return response.data; // Return data for further use
//   } catch (error) {
//     console.error('Login failed:', error);
//     throw error; // Re-throw error for caller to handle
//   }
// };

export default jwtAxios;


