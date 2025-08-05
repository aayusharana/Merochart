import ReusableTable from "@/shared/components/TableCompo";
import { NepseDataType } from "@/utils/type";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";
import { Pagination } from "antd";
interface TopGainerData {
  stock: string;
  close: number;
  difference: number;
  percent_change: number;
}
const TopGainers: React.FC = () => {
  const [data, setData] = useState<TopGainerData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const columns: ColumnsType<TopGainerData> = [
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
    },
    {
      title: "LTP",
      dataIndex: "close",
      key: "close",
    },
    {
      title: "Point Change",
      dataIndex: "difference",
      key: "difference",
    },
    {
      title: "% Change",
      dataIndex: "percent_change",
      key: "percent_change",
      render: (value: number) => `${value}%`,
    },
  ];
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const params = {
          page: currentPage,
          limit: pageSize,
        };
        const response = await jwtAxios.get(
          "/api/market/prices/top-gainers/?limit=500",
          { params }
        );
        setCount(response.data.pagination.count);
        const apiData = response.data;
        const transformedData = apiData.results.map((item: NepseDataType) => ({
          stock: item.stock.symbol,
          close: item.close,
          difference: item.difference,
          percent_change: item.percent_change,
        }));
        if (transformedData.length > 0) {
          setData(transformedData);
        }
      } catch (error) {
        console.error("Error fetching Nepse data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentPage, pageSize]);
  const handlePageChange = (current: number, pageSize: number) => {
    setCurrentPage(current);
    setPageSize(pageSize);
  };
  return (
    <>
      <div>
        <ReusableTable<TopGainerData>
          columns={columns}
          loading={loading}
          data={data}
          tableColor="pink-50"
          hoverColor
        />
        <div className="mt-4 flex justify-end">
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={count}
            showSizeChanger={false}
            onChange={handlePageChange}
          />
        </div>
      </div>
    </>
  );
};
export default TopGainers;
