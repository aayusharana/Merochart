import { Button, DatePicker, Pagination } from "antd";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { FiRefreshCcw } from "react-icons/fi";

import Selects from "@/shared/components/SelectField";
import ReusableTable from "@/shared/components/TableCompo";
import AppCard from "@crema/components/AppCard";

import jwtAxios from "@crema/services/auth/jwt-auth";

import { Stock } from "@/utils/type";
import { ColumnsType } from "antd/es/table";

import "./index.css";

interface FloorSheetData {
  stock: string;
  buyer: number;
  seller: number;
  rate: number;
  quantity: number;
  amount: number;
  timestamp: string;
}

const FloorSheets: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [stockList, setStockList] = useState<Stock[]>([]);
  const [brokerList, setBrokerList] = useState<any[]>([]);

  const [report, setReport] = useState<{
    data: FloorSheetData[];
    stats: { total_amount: number; total_quantity: number };
    totalItems: number;
  }>({
    data: [],
    stats: { total_amount: 0, total_quantity: 0 },
    totalItems: 0,
  });

  const [search, setSearch] = useState({
    buyer: "",
    seller: "",
    stockList: "",
    quantity: "",
    dateTimeRange: null as null | [dayjs.Dayjs, dayjs.Dayjs],
  });

  const handleSearchChange = (name: string, value: any) => {
    setSearch((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setSearch({
      buyer: "",
      seller: "",
      stockList: "",
      quantity: "",
      dateTimeRange: null,
    });
    setCurrentPage(1);
  };

  const columns: ColumnsType<FloorSheetData> = [
    {
      title: <span>SN</span>,
      key: "sn",
      render: (_: number, __: FloorSheetData, index: number) => {
        return <div>{(currentPage - 1) * pageSize + index + 1}</div>;
      },
    },
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
      render: (stock) => stock?.symbol || "-",
    },
    {
      title: "Buyer",
      dataIndex: "buyer",
      key: "buyer",
    },
    {
      title: "Seller",
      dataIndex: "seller",
      key: "seller",
    },
    {
      title: "Rate (Rs)",
      dataIndex: "rate",
      key: "rate",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
  ];

  useEffect(() => {
    const fetchFloorSheets = async () => {
      setLoading(true);
      try {
        const params = {
          page: currentPage,
          limit: pageSize,
          ...(search?.stockList && { stock: search.stockList }),
          ...(search?.buyer && { buyer: search.buyer }),
          ...(search?.seller && { seller: search.seller }),
          ...(search?.quantity && { quantity_gte: search.quantity }),
          ...(search?.dateTimeRange?.[0] && {
            start_datetime: dayjs(search.dateTimeRange[0]).format(
              "YYYY-MM-DD HH:mm:ss",
            ),
          }),
          ...(search?.dateTimeRange?.[1] && {
            end_datetime: dayjs(search.dateTimeRange[1]).format(
              "YYYY-MM-DD HH:mm:ss",
            ),
          }),
        };
        const response = await jwtAxios.get("/api/market/floorsheets", {
          params,
        });
        console.log({ response });
        setReport({
          data: response.data.results,
          stats: {
            total_amount: response.data.stats.total_amount,
            total_quantity: response.data.stats.total_quantity,
          },
          totalItems: response?.data?.pagination?.count,
        });
      } catch (error) {
        console.error("Failed to fetch floor sheets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFloorSheets();
  }, [currentPage, pageSize, search]);

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const response = await jwtAxios.get("/api/stock/?limit=880");
        setStockList(
          response?.data?.results.filter((stock: Stock) => stock?.is_tradeable),
        );
      } catch (error) {
        console.error("Error fetching stock data:", error);
      }
    };
    fetchStocks();
  }, []);

  useEffect(() => {
    const fetchBrokers = async () => {
      try {
        const response = await jwtAxios.get("/api/broker/");
        setBrokerList(response.data);
      } catch (error) {
        console.error("Error fetching broker data:", error);
      }
    };
    fetchBrokers();
  }, []);

  const handlePageChange = (current: number, pageSize: number) => {
    setCurrentPage(current);
    setPageSize(pageSize);
  };

  return (
    <div className="mb-32">
      {report.data.length > 0 && (
        <div className="text-left text-base font-semibold text-green-700 mb-4">
          Last Updated:{" "}
          <div className="font-bold text-gray-500">
            {dayjs(report.data[0].timestamp).format("YYYY-MM-DD HH:mm:ss")}
          </div>
        </div>
      )}
      {report.stats && (
        <div className="mb-4 grid grid-cols-2 gap-4">
          {/* ... rest of your stats display ... */}
        </div>
      )}
      <div className="mb-4 flex flex-col sm:flex-row gap-4 items-end justify-between">
        <div className="w-full">
          <Selects
            label="Stock"
            placeholder="Select Stock"
            value={search.stockList || undefined}
            onChange={(value) => handleSearchChange("stockList", value)}
            options={stockList.map((stock) => ({
              label: stock.symbol,
              value: stock.symbol,
            }))}
            showSearch={true}
          />
        </div>

        <div className="w-full">
          <Selects
            label="Buyer"
            placeholder="Select Buyer"
            value={search.buyer || undefined}
            onChange={(value) => handleSearchChange("buyer", value)}
            options={brokerList.map((broker) => ({
              label: broker.name,
              value: broker.id,
            }))}
            showSearch={true}
          />
        </div>

        <div className="w-full">
          <Selects
            label="Seller"
            placeholder="Select Seller"
            value={search.seller || undefined}
            onChange={(value) => handleSearchChange("seller", value)}
            options={brokerList.map((broker) => ({
              label: broker.name,
              value: broker.id,
            }))}
            showSearch={true}
          />
        </div>

        <div className="w-full">
          <label className="block text-sm font-medium text-black mb-1">
            Quantity {">"}=
          </label>
          <input
            type="number"
            min={0}
            value={search.quantity}
            placeholder="Enter Quantity"
            onChange={(e) => {
              const value = e.target.value;
              if (Number(value) < 0) return;
              setSearch({ ...search, quantity: value });
            }}
            className="border rounded-md px-3 py-2 w-full h-[36.5px] text-sm placeholder-gray-300 text-black focus:outline-none focus:ring-blue-400 focus:border-blue-400 transition"
          />
        </div>

        <div className="w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date & Time Range
          </label>
          <DatePicker.RangePicker
            className="border rounded-md px-3 py-2 w-full h-[35px] text-sm placeholder-black focus:outline-none  focus:ring-blue-400 focus:border-blue-400 transition"
            showTime
            format="YYYY-MM-DD HH:mm"
            value={search.dateTimeRange as [dayjs.Dayjs, dayjs.Dayjs] | null}
            onChange={(dates) =>
              setSearch({
                ...search,
                dateTimeRange: dates
                  ? (dates as [dayjs.Dayjs, dayjs.Dayjs])
                  : null,
              })
            }
          />
        </div>

        <div className="w-full">
          <Button
            onClick={handleReset}
            className="bg-red-500 text-white text-sm px-4 py-2 rounded hover:bg-red-600 transition flex items-center gap-2"
          >
            <FiRefreshCcw className="text-base" />
            Reset
          </Button>
        </div>
      </div>

      <AppCard>
        <div>
          <div className="text-center font-semibold text-2xl mb-4 text-gray-600 uppercase m-2">
            FLOORSHEETS
          </div>
          {report.stats && (
            <div className="mb-4 grid grid-cols-2 gap-4">
              <div className="bg-gray-100 p-4 rounded shadow text-center">
                <div className="text-gray-600 font-medium">Total Amount</div>
                <div className="text-base md:text-xl font-bold text-blue-700 break-words">
                  Rs.{" "}
                  {report.stats.total_amount.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </div>
              </div>
              <div className="bg-gray-100 p-4 rounded shadow text-center">
                <div className="text-gray-600 font-medium">Total Quantity</div>
                <div className="text-base md:text-xl font-bold text-green-600 break-words">
                  {report.stats.total_quantity.toLocaleString()}
                </div>
              </div>
            </div>
          )}
          <ReusableTable<FloorSheetData>
            columns={columns}
            data={report?.data}
            loading={loading}
            tableColor="pink-50"
            hoverColor
          />
          <div className="mt-4 flex justify-end">
            <Pagination
              current={currentPage}
              pageSize={pageSize}
              pageSizeOptions={["10", "20", "50", "100", "500"]}
              total={report.totalItems}
              showSizeChanger={true}
              onChange={handlePageChange}
            />
          </div>
        </div>
      </AppCard>
    </div>
  );
};

export default FloorSheets;
