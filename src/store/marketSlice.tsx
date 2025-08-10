import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { StockItem } from "@/modules/dashboards/Market/StockScrollBanner/types/stock";
import { AppDispatch } from "./store";

interface MarketDataState {
  loading: {
    prices: boolean;
    marketStatus: boolean ;
  };
  error: string | null;
  stocks: StockItem[];
  status: "Open" | "Close" | null;
}

const initialState: MarketDataState = {
  loading: {
    prices: false,
    marketStatus: false,
  },
  error: null,
  stocks: [],
  status: null,
};

export const fetchMarketPrices = createAsyncThunk(
  "market/fetchPrices",
  async (_, { rejectWithValue }) => {
    try {
      const pricesRes = await jwtAxios.get(
        "/api/market/prices/latest/?limit=1000"
      );

      const stocks: StockItem[] = pricesRes.data.results.map((item: any) => ({
        stock: {
          id: item.stock.id,
          name: item.stock.name,
          symbol: item.stock.symbol,
          logo: item.stock.logo,
        },
        open: item.open,
        close: item.close,
        low: item.low,
        high: item.high,
        volume: item.volume,
        percent_change: item.percent_change,
      }));

      return stocks;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch market prices");
    }
  }
);

export const fetchMarketStatus = createAsyncThunk(
  "market/fetchStatus",
  async (_, { rejectWithValue }) => {
    try {
      const statusRes = await jwtAxios.get("/api/market/status");
      return statusRes.data.status as "Open" | "Close";
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch market status");
    }
  }
);

export const fetchMarketData = () => (dispatch: AppDispatch) => {
  return Promise.all([
    dispatch(fetchMarketPrices()),
    dispatch(fetchMarketStatus()),
  ]);
};

const marketSlice = createSlice({
  name: "market",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    
      .addCase(fetchMarketPrices.pending, (state) => {
        state.loading.prices = true;
        state.error = null;
      })
      .addCase(fetchMarketPrices.fulfilled, (state, action) => {
        state.loading.prices = false;
        state.stocks = action.payload;
      })
      .addCase(fetchMarketPrices.rejected, (state, action) => {
        state.loading.prices = false;
        state.error = action.payload as string;
      })

      
      .addCase(fetchMarketStatus.pending, (state) => {
        state.loading.marketStatus = true;
        state.error = null;
      })
      .addCase(fetchMarketStatus.fulfilled, (state, action) => {
        state.loading.marketStatus = false;
        state.status = action.payload;
      })
      .addCase(fetchMarketStatus.rejected, (state, action) => {
        state.loading.marketStatus = false;
        state.error = action.payload as string;
      });
  },
});

export default marketSlice.reducer;
