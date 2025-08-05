import { useEffect, useState } from "react";
import { Pagination } from "antd";
import { ColumnsType } from "antd/es/table";
import { NepseDataType } from "@/utils/type";
import jwtAxios from "@crema/services/auth/jwt-auth";
import ReusableTable from "@/shared/components/TableCompo";

interface TopTransactionData {
  stock: {
    symbol: string;
  };
  transaction: number;
  close: number;
}

const TransactionTable: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TopTransactionData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [count, setCount] = useState(0);

  const columns: ColumnsType<TopTransactionData> = [
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
      render: (stock) => stock.symbol,
    },
    {
      title: "Transaction",
      dataIndex: "transaction",
      key: "transaction",
      render: (value) =>
        typeof value === "number" ? value.toLocaleString() : value,
    },
    {
      title: "LTP",
      dataIndex: "close",
      key: "close",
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
          "/api/market/prices/top-transactions/",
          {
            params,
          }
        );

        setCount(response.data.pagination.count);

        const transformedData = response.data.results.map(
          (item: NepseDataType) => ({
            stock: item.stock,
            transaction: item.transaction,
            close: item.close,
          })
        );

        setData(transformedData);
      } catch (error) {
        console.error("Error fetching Nepse data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentPage, pageSize]);

  const handlePageChange = (current: number, size: number) => {
    setCurrentPage(current);
    setPageSize(size);
  };
  return (
    <>
      <div>
        <ReusableTable<TopTransactionData>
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
            total={count}
            showSizeChanger={false}
            onChange={handlePageChange}
          />
        </div>
      </div>
    </>
  );
};

export default TransactionTable;
