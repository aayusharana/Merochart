import axios from "@crema/services/axios";

import {
  setLogout,
  setRefreshToken,
  setToken,
  setUser,
} from "@/store/authSlice";
import { store } from "@/store/store";

const dispatch = store.dispatch;

const URL = import.meta.env.VITE_API_URL;
const jwtAxios = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}`,
  headers: {
    "Content-Type": "application/json",
  },
});
jwtAxios.interceptors.request.use(
  (config: any) => {
    const token = store.getState().auth.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: any) => {
    return Promise.reject(error);
  },
);

jwtAxios.interceptors.request.use(
  (config: any) => {
    const {
      auth: { token },
    } = store.getState();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: any) => {
    return Promise.reject(error);
  },
);

jwtAxios.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.data?.messages === "Token is not valid") {
      console.warn("Token is invalid or expired. Redirecting to login.");
      dispatch(setLogout());
      window.location.href = "/signin";
    }

    return Promise.reject(err);
  },
);

export const setAuthToken = (token?: string) => {
  if (token) {
    jwtAxios.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete jwtAxios.defaults.headers.common.Authorization;
  }
};

export const loginWithJwt = async (email: string, password: string) => {
  try {
    const response = await jwtAxios.post("api/auth/login/", {
      email,
      password,
    });
    const { user, access, refresh } = response.data;
    dispatch(setUser(user));
    dispatch(setToken(access));
    dispatch(setRefreshToken(refresh));
    setAuthToken(access);
    return response.data;
  } catch (error) {
    console.error("Login failed:", error);
    throw error; // Re-throw error for caller to handle
  }
};

export default jwtAxios;
