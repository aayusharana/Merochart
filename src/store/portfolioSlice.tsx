import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sector: null,
  company: null
};
export const dataSlice= createSlice({
    name:"data",
    initialState,
    reducers:{
        sectorSet:(state,action)=>{
            state.sector=action.payload.sector;
        },
        companySet:(state,action)=>{
            state.company=action.payload.company;
        }
    }
})
export const {sectorSet,companySet}=dataSlice.actions
export default dataSlice.reducer