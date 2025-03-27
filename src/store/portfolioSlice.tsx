import { createSlice } from "@reduxjs/toolkit";
import { CompanyType, SectorType } from "src/utils/type";
const initialState = {
  sector:[] as SectorType[],
  company:[] as CompanyType[],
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