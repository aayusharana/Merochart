import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { ColumnsType } from "antd/es/table";
import clsx from "clsx";
import AppCard from "@crema/components/AppCard";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { RootState } from "@/store/store";
import ReusableTable from "@/shared/components/TableCompo";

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
  sum: number;
}

const LiveMarket: React.FC = () => {
  const { status: marketStatus, isLoading } = useSelector(
    (state: RootState) => state.marketStatus
  );

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<LiveMarketProps[]>([]);
  const [allData, setAllData] = useState<LiveMarketProps[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const columns: ColumnsType<LiveMarketProps> = [
    {
      title: "Symbol",
      dataIndex: ["stock", "symbol"],
      key: "symbol",
      className: "font-semibold text-sm text-gray-700",
    },
    {
      title: "Point change",
      dataIndex: "difference",
      key: "difference",
    },
    {
      title: "High",
      dataIndex: "high",
      key: "high",
    },
    {
      title: "Low",
      dataIndex: "low",
      key: "low",
    },
    {
      title: "LTP",
      dataIndex: "close",
      key: "close",
    },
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
    {
      title: "Previous Close",
      dataIndex: "previous_close",
      key: "previous_close",
    },
  ];

  useEffect(() => {
    const fetchAllMarketData = async () => {
      setLoading(true);
      try {
        const response = await jwtAxios.get(
          `/api/market/prices/latest/?limit=500`
        );
        const apiData = response.data;
        const transformedData = apiData.results.map(
          (item: LiveMarketProps) => ({
            stock: { symbol: item.stock.symbol },
            high: item.high,
            low: item.low,
            close: item.close,
            volume: item.volume,
            percent_change: item.percent_change,
            difference: item.difference,
            previous_close: parseFloat(
              (item.close - item.difference).toFixed(2)
            ),
          })
        );

        setAllData(transformedData);
        setData(transformedData);
      } catch (error) {
        console.error("Error fetching market data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllMarketData();
  }, []);

  const rowClassName = (record: LiveMarketProps) =>
    clsx({
      "bg-green-600": record.difference > 0,
      "bg-red-600": record.difference < 0,
    });

  const handleSearch = (value: string) => {
    const searchTerm = value.toLowerCase();
    const filtered = allData.filter((item) =>
      item.stock.symbol.toLowerCase().includes(searchTerm)
    );
    setData(filtered);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div></div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search stocks"
            className="rounded px-4 py-2 text-sm focus:outline-none focus:ring-0 bg-white pr-8 shadow-none border-2 rou"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              handleSearch(e.target.value);
            }}
          />
          {searchTerm && (
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-800 hover:text-gray-700"
              onClick={() => {
                setSearchTerm("");
                setData(allData);
              }}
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
              {isLoading ? (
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
            data={data}
            loading={loading}
            rowClassName={rowClassName}
            tableColor="pink-50"
            hoverColor
            rowKey="stock.symbol"
          />
        </div>
      </AppCard>
    </div>
  );
};

export default LiveMarket;
