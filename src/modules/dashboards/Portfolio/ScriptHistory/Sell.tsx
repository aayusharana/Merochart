import { ColumnsType } from "antd/es/table";
// import ReusableTable from "@components/ReusableTable";
import { useEffect, useState } from "react";
import jwtAxios from "@crema/services/auth/jwt-auth";
import ReusableTable from "@/shared/components/TableCompo";

interface SellStocksType {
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

const Sell: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<SellStocksType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const columns: ColumnsType<SellStocksType> = [
    {
      title: <span>SN</span>,
      key: "sn",
      render: (_: number, __: SellStocksType, index: number) => {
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
        const response = await jwtAxios.get("/api/portfolio/sell/?limit=100");
        console.log("Response:", response);

        const requiredData: ApiSellStockItem[] = response?.data?.results || [];
        const filteredData = requiredData
          .filter((item) => item.transaction_type === "SELL")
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
    <ReusableTable<SellStocksType>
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

export default Sell;
