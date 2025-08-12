import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import MarqueeItems from "./MarqueeItems";
import StockDetail from "./StockDetail";
import { StockItem } from "./types/stock";
import { AppDispatch, RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { fetchMarketData } from "@/store/marketSlice";


const StockScrollBanner = () => {
  const dispatch = useDispatch<AppDispatch>();
  const{stocks, loading} = useSelector((state: RootState) => state.market);
  const [hoveredStock, setHoveredStock] = useState<StockItem | null>(null);
  const [hoverPosition, setHoverPosition] = useState<{
    left: number;
    top: number;
  } | null>(null);
 
  useEffect(() => {
    dispatch(fetchMarketData());  
  }, []);
  return (
    <div className="mb-4 relative">
      {loading.prices ? (
        <div className="text-center py-4 text-gray-600">
          Loading stock data...
        </div>
      ) : (
        <Marquee
          speed={50}
          gradient={false}
          className="bg-white text-black p-2 rounded-lg shadow-md"
          style={{ fontSize: "0.9rem", fontWeight: "semibold" }}
          direction="left"
          pauseOnHover={true}
        >
          {stocks.map((item, index) => (
            <MarqueeItems
              key={index}
              item={item}
              onHover={(item, rect) => {
                setHoveredStock(item);
                setHoverPosition({
                  left: rect.left,
                  top: rect.bottom,
                });
              }}
              onLeave={() => {
                setHoveredStock(null);
                setHoverPosition(null);
              }}
            />
          ))}
        </Marquee>
      )}
      {hoveredStock && hoverPosition && (
        <div
          className="absolute z-50 bg-white border border-gray-300 rounded-lg shadow-md p-4 w-72"
          style={{
            position: "fixed",
            top: Math.min(hoverPosition.top + 15, window.innerHeight - 200),
            left: Math.min(hoverPosition.left, window.innerWidth - 300),
          }}
        >
          <StockDetail stockData={hoveredStock} />
        </div>
      )}
    </div>
  );
};
export default StockScrollBanner;