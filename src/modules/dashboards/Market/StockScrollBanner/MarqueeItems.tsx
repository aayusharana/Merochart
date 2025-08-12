import React, { useRef } from "react";
import { StockItem } from "./types/stock";

interface MarqueeItem {
  stock: {
    symbol: string;
  };
  percent_change: number;
}
const MarqueeItems = ({
  item,
  onHover,
  onLeave,
}: {
  item: StockItem & { percent_change: number };
  onHover: (item: StockItem & { percent_change: number }, rect: DOMRect) => void;
  onLeave: () => void;
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const handleMouseEnter = () => {
    if (itemRef.current) {
      const rect = itemRef.current.getBoundingClientRect();
      onHover(item, rect);
    }
  };

  return (
    <div
      ref={itemRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onLeave}
      className="mx-6 relative cursor-pointer"
    >
      {item.stock.symbol}:{" "}
      <span
        className={
          item.percent_change > 0
            ? "text-green-600"
            : item.percent_change < 0
              ? "text-red-600"
              : "text-gray-600"
        }
      >
        {item.percent_change}%
      </span>
    </div>
  );
};
export default MarqueeItems;