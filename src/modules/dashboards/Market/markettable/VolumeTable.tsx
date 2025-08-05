import { useEffect, useState } from "react";
import { Pagination } from "antd";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { ColumnsType } from "antd/es/table";
import ReusableTable from "@/shared/components/TableCompo";
import formatNumber from "@/utils/formatnumber";
import { NepseDataType } from "@/utils/type";

interface TopvolumeData {
  stock: {
    symbol: string;
  };
  volume: number;
  close: number;
}

const VolumeTable: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TopvolumeData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [count, setCount] = useState(0);

  const columns: ColumnsType<TopvolumeData> = [
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
      render: (stock) => stock.symbol,
    },
    {
      title: "Volume",
      dataIndex: "volume",
      key: "volume",
      render: (value) => formatNumber(value),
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

        const response = await jwtAxios.get("/api/market/prices/top-volume/", {
          params,
        });

        setCount(response.data.pagination.count);

        const transformedData = response.data.results.map(
          (item: NepseDataType) => ({
            stock: item.stock,
            volume: item.volume,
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
        <ReusableTable<TopvolumeData>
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

export default VolumeTable;
