import ReusableTable from "@/shared/components/TableCompo";
import { NepseDataType } from "@/utils/type";
import AppCard from "@crema/components/AppCard";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";
import "../../Floorsheet/index.css";
import { Pagination } from "antd";

interface TopGainerData {
  stock: string;
  close: number;
  difference: number;
  volume: number;
  percent_change: number;
}
const TopGainers: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TopGainerData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [count, setCount] = useState(0);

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
      title: "Difference",
      dataIndex: "difference",
      key: "difference",
    },
    {
      title: "Volume",
      dataIndex: "volume",
      key: "volume",
    },
    {
      title: "Change",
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
          volume: item.volume,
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
    <AppCard>
      <div className="font-semibold text-xl mr-4 my-2 text-green-600">
        Top Gainers
      </div>
      <div>
        <ReusableTable<TopGainerData>
          columns={columns}
          data={data}
          loading={loading}
          tableColor="pink-50"
          hoverColor
        />
        <div className="mt-4 flex justify-end">
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            pageSizeOptions={["10", "20", "30"]}
            total={count}
            showSizeChanger={true}
            onChange={handlePageChange}
          />
        </div>
      </div>
    </AppCard>
  );
};
export default TopGainers;
