import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { fetchMarketData } from "@/store/marketSlice";

const LiveData = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (user) {
      dispatch(fetchMarketData()); 
    }
  }, [dispatch, user]);

  return null; 
};

export default LiveData;