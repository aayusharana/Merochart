import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { GoDotFill } from "react-icons/go";
import { fetchMarketStatus } from "@/store/marketStatusSlice";
import { RootState } from "@/store/store";

const MarketStatusIcon = () => {
  const dispatch = useDispatch();
  const marketStatus = useSelector(
    (state: RootState) => state.marketStatus.status
  );

  useEffect(() => {
    dispatch(fetchMarketStatus());
  }, []);

  const colorClass =
    marketStatus === "Open"
      ? "text-green-500 animate-blink"
      : marketStatus === "Close"
        ? "text-gray-500"
        : "text-gray-400";

  return <GoDotFill className={`${colorClass}`} />;
};

export default MarketStatusIcon;
