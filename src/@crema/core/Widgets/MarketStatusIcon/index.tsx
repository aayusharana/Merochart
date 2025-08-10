import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { GoDotFill } from "react-icons/go";
import { fetchMarketData } from "@/store/marketSlice";


const MarketStatusIcon = () => {
  const dispatch = useDispatch<AppDispatch>();

  const marketStatus = useSelector((state: RootState) => state.market.status);

  useEffect(() => {
    dispatch(fetchMarketData());
  }, [dispatch]);

  const colorClass =
    marketStatus === "Open"
      ? "text-green-500 animate-blink"
      : marketStatus === "Close"
        ? "text-gray-500"
        : "text-gray-400";

  return <GoDotFill className={`${colorClass}`} />;
};
export default MarketStatusIcon;