import { useEffect, useState } from "react";
import { ColumnsType } from "antd/es/table";
import { Modal } from "antd";
import jwtAxios from "@crema/services/auth/jwt-auth";
import ReusableTable from "@/shared/components/TableCompo";
import formatNumber from "@/utils/formatnumber";

interface BrokerData {
  broker: number;
  bought_quantity: number;
  bought_amount: number;
}

const TopBuyers: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<BrokerData[]>([]);
  const [visibleData, setVisibleData] = useState<BrokerData[]>([]);
  const [itemsToShow] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
        const response = await jwtAxios.get("/api/broker/top-broker?resolution=1D");
        const apiData = response.data;
        if (apiData?.top_buying?.length > 0) {
          setData(apiData.top_buying);
          setVisibleData(apiData.top_buying.slice(0, itemsToShow));
        }
      } catch (error) {
        console.error("Error fetching Nepse data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleViewMore = () => {
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="text-white bg-blue-400 font-thin text-lg mb-4">Top Buyer</div>

    
      <ReusableTable<BrokerData>
        columns={columns}
        data={visibleData}
        loading={loading}
        tableColor="pink-50"
        hoverColor
        pagination={false}
      />
      {data.length > itemsToShow && (
        <div className="flex justify-center mt-4">
          <span
            onClick={handleViewMore}
            className="text-blue-500 cursor-pointer hover:underline"
          >
            View More
          </span>
        </div>
      )}

      <Modal
        title="All Top Buyers"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={500}
      >
        <ReusableTable<BrokerData>
          columns={columns}
          data={data}
          loading={loading}
          tableColor="pink-50"
          hoverColor
          pagination={false}
        />
      </Modal>
    </div>
  );
};

export default TopBuyers;
