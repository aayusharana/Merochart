import { createSlice } from "@reduxjs/toolkit";
import { CompanyType, SectorType } from "src/utils/type";
const initialState = {
  sector: [] as SectorType[],
  company: [] as CompanyType[],
  investor: "",
};
export const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    sectorSet: (state, action) => {
      state.sector = action.payload.sector;
    },
    companySet: (state, action) => {
      state.company = action.payload.company;
    },
    investorSet: (state, action) => {
      state.investor = action.payload.investor;
      console.log("Investor set:", action.payload.investor);
    },
  },
});
export const { sectorSet, companySet, investorSet } = dataSlice.actions;
export default dataSlice.reducer;
