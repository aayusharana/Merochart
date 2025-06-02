import ReusableTable from "@/shared/components/TableCompo";
import { NepseDataType } from "@/utils/type";
import AppCard from "@crema/components/AppCard";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";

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
  const pageSize = 10;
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
        const response = await jwtAxios.get(
          `/api/market/prices/top-gainers/?limit=500`
        );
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
  }, []);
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
          pagination={{
            current: currentPage,
            pageSize: pageSize,
            onChange: (page) => {
              setCurrentPage(page);
            },
            showSizeChanger: false,
          }}
        />
      </div>
    </AppCard>
  );
};
export default TopGainers;
