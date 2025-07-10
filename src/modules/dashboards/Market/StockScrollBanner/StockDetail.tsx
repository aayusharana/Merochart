import React from "react";
import { StockItem } from "./types/stock";

type StockDetailProps = {
  stockData: StockItem;
};

const StockDetail: React.FC<StockDetailProps> = ({ stockData }) => {
  return (
    <div className="">
      <div className="flex items-center gap-3 mb-3 ">
        <img
          src={stockData?.stock?.logo}
          alt={stockData?.stock?.name}
          className="w-10 h-10 object-contain rounded"
        />
        <p className="font-semibold text-sm">{stockData.stock.name}</p>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <p className="text-sm">
            Open: <span className="font-medium">{stockData.open}</span>
          </p>
          <p className="text-sm">
            Close: <span className="font-medium">{stockData.close}</span>
          </p>
          <p className="text-sm">
            High: <span className="font-medium">{stockData.high}</span>
          </p>
          <p className="text-sm">
            Low: <span className="font-medium">{stockData.low}</span>
          </p>
          <p className="text-sm col-span-2">
            Volume: <span className="font-medium">{stockData.volume}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StockDetail;
