import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ColumnsType } from "antd/es/table";
import clsx from "clsx";
import AppCard from "@crema/components/AppCard";
import { RootState, AppDispatch } from "@/store/store";
import ReusableTable from "@/shared/components/TableCompo";
import { fetchMarketData } from "@/store/marketSlice";


interface LiveMarketProps {
  stock: {
    symbol: string;
  };
  high: number;
  low: number;
  close: number;
  volume: number;
  percent_change: number;
  previous_close: number;
  difference: number;
}

const LiveMarket: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { status: marketStatus, loading, stocks } = useSelector(
    (state: RootState) => state.market
  );

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!stocks.length) {
      dispatch(fetchMarketData());
    }
  }, [dispatch, stocks.length]);

  const columns: ColumnsType<LiveMarketProps> = [
    { title: "Symbol", dataIndex: ["stock", "symbol"], key: "symbol", className: "font-semibold text-sm text-gray-700" },
    { title: "Point change", dataIndex: "difference", key: "difference" },
    { title: "High", dataIndex: "high", key: "high" },
    { title: "Low", dataIndex: "low", key: "low" },
    { title: "LTP", dataIndex: "close", key: "close" },
    {
      title: "Volume",
      dataIndex: "volume",
      key: "volume",
      render: (value) => value.toLocaleString(),
    },
    {
      title: "%Change",
      dataIndex: "percent_change",
      key: "percent_change",
      render: (value: number) => `${value.toFixed(2)}%`,
    },
    { title: "Previous Close", dataIndex: "previous_close", key: "previous_close" },
  ];

  const filteredData = stocks
    .map((item) => ({
      stock: { symbol: item.stock.symbol },
      high: item.high,
      low: item.low,
      close: item.close,
      volume: item.volume,
      percent_change: item.percent_change,
      difference: item.close - (item.close / (1 + item.percent_change / 100)),
      previous_close: item.close - (item.close - (item.close / (1 + item.percent_change / 100))),
    }))
    .filter((item) =>
      item.stock.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const rowClassName = (record: LiveMarketProps) =>
    clsx({
      "bg-green-500": record.difference > 0,
      "bg-red-500": record.difference < 0,
    });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div></div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search stocks"
            className="rounded px-4 py-2 text-sm focus:outline-none focus:ring-0 bg-white pr-8 shadow-none border-2"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-800 hover:text-gray-700"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
              type="button"
            >
              &#10005;
            </button>
          )}
        </div>
      </div>

      <AppCard>
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-thin flex items-center gap-2">
              {loading.marketStatus ? (
                <span className="text-xs text-gray-500 animate-pulse">
                  Loading status...
                </span>
              ) : (
                <>
                  <span
                    className={`inline-block w-2 h-2 rounded-full ${
                      marketStatus === "Open"
                        ? "bg-green-500 animate-blink-dot"
                        : "bg-red-400"
                    }`}
                  ></span>
                  <span
                    className={`rounded-full px-2 py-1 ${
                      marketStatus === "Open"
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    {marketStatus === "Open" ? "Live Market" : "Market Closed"}
                  </span>
                </>
              )}
            </h2>
          </div>

          <ReusableTable<LiveMarketProps>
            columns={columns}
            data={filteredData}
            loading={loading.prices}
            rowClassName={rowClassName}
            tableColor="pink-50"
            hoverColor
            rowKey={(record) => record.stock.symbol}
          />
        </div>
      </AppCard>
    </div>
  );
};

export default LiveMarket;

