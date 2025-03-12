import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  accessToken: null,
  user: null,
  isLoading: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginRequest: (state) => {
      state.isLoading = true;
    },
    loginSet: (state, action) => {
      // same as login with api
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.accessToken = action.payload.access;
    },
    setUserData: (state, action) => {
      console.log("ACTION", action.payload);
      state.user = action.payload;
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
    ForgetPasswordRedux: () => {},
  },
});

export const {
  loginSet,
  logoutSet,
  SignupSet,
  ForgetPasswordRedux,
  loginRequest,
  setUserData,
} = authSlice.actions;

export default authSlice.reducer;
