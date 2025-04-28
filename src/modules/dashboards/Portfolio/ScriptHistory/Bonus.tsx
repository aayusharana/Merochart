import { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";
import jwtAxios from "@crema/services/auth/jwt-auth";
import ReusableTable from "@/shared/components/TableCompo";

interface BonusStocksType {
  transaction_type: string;
  stock: string;
  quantity: number;
  price: number;
  remarks: string;
}
interface ApiSellStockItem {
  transaction_type: string;
  stock: string;
  quantity: number;
  price: number;
  remarks?: string | null;
}

const Bouns: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<BonusStocksType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const columns: ColumnsType<BonusStocksType> = [
    {
      title: <span>SN</span>,
      key: "sn",
      render: (_: number, __: BonusStocksType, index: number) => {
        return <div>{(currentPage - 1) * pageSize + index + 1}</div>;
      },
    },
    {
      title: "Transaction Type",
      dataIndex: "transaction_type",
      key: "transaction_type",
    },
    { title: "Stock", dataIndex: "stock", key: "stock" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Price", dataIndex: "price", key: "price" },
    { title: "Remarks", dataIndex: "remarks", key: "remarks" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const response = await jwtAxios.get("/api/portfolio/bonus/?limit=100");

        const requiredData: ApiSellStockItem[] = response?.data?.results || [];
        const filteredData = requiredData
          .filter((item) => item.transaction_type === "BONUS")
          .map((item) => ({
            transaction_type: item.transaction_type,
            stock: item.stock,
            quantity: item.quantity,
            price: item.price,
            remarks: item.remarks || "-",
          }));

        setData(filteredData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <ReusableTable<BonusStocksType>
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
      }}
    />
  );
};

export default Bouns;
