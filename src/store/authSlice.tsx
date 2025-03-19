import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  isAuthenticated: false,
  accessToken: null,
  user: null,
  isLoading: false,
  isRememberMe: false,
  sector: null,
  company: null
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginRequest: (state) => {
      state.isLoading = true;
    },
    loginCheck: (state) => {
      state.isLoading = false;
    },
    SignupRequest: (state) => {
      state.isLoading = true;
    },
    SignupCheck: (state) => {
      state.isLoading = false;
    },
    

    loginSet: (state, action) => {
      if (action.payload.rememberMe === true) {
        state.isRememberMe = true;
      }
      state.user = action.payload.data.user;
      state.isAuthenticated = true;
      state.isLoading = true;
      state.accessToken = action.payload.data.access;
    },

    setUserData: (state, action) => {
      state.user = action.payload;
    },
    logoutSet: (state) => {
   
      state.isAuthenticated = false;
      state.isLoading = false;
      localStorage.removeItem("token");
      // state.accessToken = null;
    },
    SignupSet: (state, action) => {
      state.user = null;
      state.isAuthenticated = true;
      state.isLoading = true;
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
  loginCheck,
  SignupCheck,
  SignupRequest
} = authSlice.actions;

export default authSlice.reducer;



