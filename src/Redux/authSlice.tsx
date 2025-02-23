import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  accessToken: null,
  user: null,
  isLoading: true,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSet: (state, action) => {
      // same as login with api
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.accessToken = action.payload.access;
    },
    logoutSet: (state, action) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      localStorage.removeItem("token");
      // state.accessToken = null;
    },
    SignupSet: (state, action) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      localStorage.removeItem("token");

    },
  
  },
});

export const { loginSet, logoutSet, SignupSet, } = authSlice.actions;

export default authSlice.reducer;
