import { useEffect, useState } from "react";
import { ColumnsType } from "antd/es/table";
import jwtAxios from "@crema/services/auth/jwt-auth";
import ReusableTable from "@/shared/components/TableCompo";
import formatNumber from "@/utils/formatnumber";
interface BrokerData {
  broker: number;
  bought_quantity: number;
  bought_amount: number;
}

const MarketTable: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<BrokerData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const columns: ColumnsType<BrokerData> = [
    {
      title: "Broker",
      dataIndex: "broker",
      key: "broker",
    },
    {
      title: "Buy",
      dataIndex: "bought_quantity",
      key: "bought_quantity",
      render: (value: number) => formatNumber(value),
    },
    {
      title: "Total",
      dataIndex: "bought_amount",
      key: "bought_amount",
      render: (value: number) => formatNumber(value),
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await jwtAxios.get(
          "/api/broker/top-broker?resolution=1D"
        );
        const apiData = response.data;
        if (apiData?.top_buying?.length > 0) {
          setData(apiData.top_buying);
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
    <div>
      <div className="text-white bg-blue-400 font-thin text-lg mb-4">Top Buyer</div>
      <ReusableTable<BrokerData>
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
  );
};

export default MarketTable;
