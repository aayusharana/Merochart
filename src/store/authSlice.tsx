import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
  isAuthenticated: boolean;
  user: object;
  token: string | null;
  refreshToken: string | null;
  isRememberMe: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: {},
  token: null,
  refreshToken: null,
  isRememberMe: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLogin: (state, { payload }) => {
      state.isRememberMe = payload.isRememberMe;
      state.isAuthenticated = true;
    },
    setUser: (state, { payload }) => {
      state.user = payload.user;
    },
    setToken: (state, { payload }) => {
      state.token = payload;
    },
    setRefreshToken: (state, { payload }) => {
      state.refreshToken = payload;
    },
    setLogout: () => initialState,
  },
});

export const { setLogin, setUser, setToken, setRefreshToken, setLogout } =
  authSlice.actions;

export default authSlice.reducer;
