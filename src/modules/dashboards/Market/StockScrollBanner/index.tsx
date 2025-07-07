import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import jwtAxios from "@crema/services/auth/jwt-auth";
import MarqueeItems from "./MarqueeItems";
import StockDetail from "./StockDetail";
import { StockItem } from "./types/stock";

const StockScrollBanner = () => {
  const [stocks, setStocks] = useState<StockItem[]>([]);
  const [hoveredStock, setHoveredStock] = useState<StockItem | null>(null);
  const [hoverPosition, setHoverPosition] = useState<{
    left: number;
    top: number;
  } | null>(null);
  console.log("Stocks:", stocks);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchStocks = async () => {
      setLoading(true);
      try {
        const response = await jwtAxios.get(
          `/api/market/prices/latest/?limit=500`
        );
        setStocks(response.data.results);
      } catch (error) {
        console.error("Error fetching stock data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStocks();
  }, []);

  return (
    <div className="mb-4 relative">
      {loading ? (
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
