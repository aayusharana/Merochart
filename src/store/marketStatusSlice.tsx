import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import jwtAxios from "@crema/services/auth/jwt-auth";

interface MarketStatusState {
  status: "Open" | "Close" | null;
  isLoading: boolean;
}

const initialState: MarketStatusState = {
  status: null,
  isLoading: false,
};

export const fetchMarketStatus = createAsyncThunk(
  "marketStatus/fetch",
  async () => {
    const response = await jwtAxios.get("/api/market/status");
    return response.data.status;
  }
);

const marketStatusSlice = createSlice({
  name: "marketStatus",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMarketStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMarketStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.status = action.payload;
      })
      .addCase(fetchMarketStatus.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export default marketStatusSlice.reducer;
