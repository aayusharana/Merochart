// import axios from '@crema/services/axios';
// import type {AxiosResponse} from 'axios';
// import {initializeApp} from 'firebase/app';

// const jwtAuthConfig = {
//   apiKey: 'AIzaSyAzL_2jiVBhmiIUFGs2z6-cDR-Hgoedh3k',
//   authDomain: 'crema-react.firebaseapp.com',
//   databaseURL: 'https://crema-react.firebaseio.com',
//   projectId: 'crema-react',
//   storageBucket: 'crema-react.appspot.com',
//   messagingSenderId: '369173776768',
//   appId: '1:369173776768:web:895ded916749deebd31965',
//   measurementId: 'G-976YVMRB4R',
// };

// const app = initializeApp(jwtAuthConfig);
// const auth = getAuth(app);

// const jwtAxios = axios.create({
//   baseURL: 'https://nepse-trends.arjun.name.np/api/auth/login', // YOUR_API_URL HERE
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });
// jwtAxios.interceptors.response.use(
//   (res: AxiosResponse<any, any>) => res,
//   (err: any) => {
//     if (err.response && err.response.data.msg === 'Token is not valid') {
//       console.log('Need to logout user');
//       // store.dispatch({type: LOGOUT});
//     }
//     return Promise.reject(err);
//   },
// );
// export const setAuthToken = (token?: string) => {
//   if (token) {
//     jwtAxios.defaults.headers.common.Authorization = `${token}`;
//     localStorage.setItem('token', token);
//   } else {
//     delete jwtAxios.defaults.headers.common.Authorization;
//     localStorage.removeItem('token');
//   }
// };

// export default jwtAxios;

import axios from 'axios';

const jwtAxios = axios.create({
  baseURL: 'https://nepse-trends.arjun.name.np/api/auth/login', // Root URL for API
  headers: {
    'Content-Type': 'application/json',
  },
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

export const setAuthToken = (token: string) => {
  if (token) {
    jwtAxios.defaults.headers.common.Authorization = `Bearer ${token}`;
    localStorage.setItem('token', token);
  } else {
    delete jwtAxios.defaults.headers.common.Authorization;
    localStorage.removeItem('token');
  }
};

export const loginWithJwt = async (email: string, password: string) => {
  try {
    const response = await jwtAxios.post('/auth/login', { email, password });
    const { token } = response.data;
    setAuthToken(token); // Store token
    return response.data; // Return data for further use
  } catch (error) {
    console.error('Login failed:', error);
    throw error; // Re-throw error for caller to handle
  }
};

export default jwtAxios;


