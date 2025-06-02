import dayjs from "dayjs";
import { useEffect, useState } from "react";

import ReusableTable from "@/shared/components/TableCompo";
import AppCard from "@crema/components/AppCard";

import jwtAxios from "@crema/services/auth/jwt-auth";

import { Stock } from "@/utils/type";
import { DatePicker, Pagination } from "antd";
import { ColumnsType } from "antd/es/table";

import './index.css'

interface FloorSheetData {
  stock: string;
  buyer: number;
  seller: number;
  rate: number;
  quantity: number;
  amount: number;
  date: string;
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
            start_datetime: dayjs(search.dateTimeRange[0]).format("YYYY-MM-DD HH:mm:ss"),
          }),
          ...(search?.dateTimeRange?.[1] && {
            end_datetime: dayjs(search.dateTimeRange[1]).format("YYYY-MM-DD HH:mm:ss"),
          }),
        };
        const res = await jwtAxios.get("/api/market/floorsheets", {
          params,
        });

        setReport({
          data: res.data.results,
          stats: {
            total_amount: res.data.stats.total_amount,
            total_quantity: res.data.stats.total_quantity,
          },
          totalItems: res.data.pagination.count,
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
        setStockList(response?.data?.results);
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
      <div className="mb-4 grid grid-cols-6 gap-4 items-end">
        <div>
          <select
            value={search.stockList}
            onChange={(e) =>
              setSearch({ ...search, stockList: e.target.value })
            }
            className="border rounded-md px-3 py-2 w-full h-[42px] text-sm focus:outline-none  focus:ring-blue-400 focus:border-blue-400 transition"
          >
            <option value="">Select Stock</option>
            {stockList.map((stock) => (
              <option key={stock.symbol} value={stock.symbol}>
                {stock.symbol}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={search.buyer}
            onChange={(e) => setSearch({ ...search, buyer: e.target.value })}
            className="border rounded-md px-3 py-2 w-full h-[42px] text-sm focus:outline-none  focus:ring-blue-400 focus:border-blue-400 transition"
          >
            <option value="">Select Buyer</option>
            {brokerList.map((broker) => (
              <option key={broker.id} value={broker.id}>
                {broker.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={search.seller}
            onChange={(e) => setSearch({ ...search, seller: e.target.value })}
            className="border rounded-md px-3 py-2 w-full h-[42px] text-sm focus:outline-none  focus:ring-blue-400 focus:border-blue-400 transition"
          >
            <option value="">Select Seller</option>
            {brokerList.map((broker) => (
              <option key={broker.id} value={broker.id}>
                {broker.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <input
            type="number"
            value={search.quantity}
            placeholder="Quantity >="
            onChange={(e) => setSearch({ ...search, quantity: e.target.value })}
            className="border rounded-md px-3 py-2 w-full h-[42px] text-sm placeholder-black focus:outline-none  focus:ring-blue-400 focus:border-blue-400 transition"
          />
        </div>

        <div className="col-span-2">
          <DatePicker.RangePicker
            className="w-full h-[42px]"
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
                <div className="text-xl font-bold text-blue-700">
                  Rs.{" "}
                  {report.stats.total_amount.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </div>
              </div>
              <div className="bg-gray-100 p-4 rounded shadow text-center">
                <div className="text-gray-600 font-medium">Total Quantity</div>
                <div className="text-xl font-bold text-green-600">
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
