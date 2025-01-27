import { createSlice } from '@reduxjs/toolkit'

const initialState = {
   isAuthenticated: false,
   accessToken: null,
   user: null,
   isLoading: true
}

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginRedux: (state, action) => { 
            // same as login with api
            // console.log({action})
            state.user = action.payload.user
            state.isAuthenticated = true
            state.isLoading = false
            state.accessToken = action.payload.access
        },
        logoutRedux: (state, action) => {
            state.user = null
            state.isAuthenticated = false
            state.isLoading = false
            localStorage.removeItem("token");
        },
        SignupRedux: (state, action) => {
            state.user = null
            state.isAuthenticated = false
            state.isLoading = false
            localStorage.removeItem("token");
        },
        
    }
})

export const { loginRedux, logoutRedux,SignupRedux} = authSlice.actions

export default authSlice.reducer