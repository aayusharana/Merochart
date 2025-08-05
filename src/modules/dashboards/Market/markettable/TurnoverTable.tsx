import React, { useEffect, useState } from "react";
import { Pagination } from "antd";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { ColumnsType } from "antd/es/table";
import { NepseDataType } from "@/utils/type";
import formatNumber from "@/utils/formatnumber";
import ReusableTable from "@/shared/components/TableCompo";

interface TopTurnoverData {
  stock: {
    symbol: string;
  };
  turnover: number;
  close: number;
}

const TurnoverTable: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TopTurnoverData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [count, setCount] = useState(0);

  const columns: ColumnsType<TopTurnoverData> = [
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
      render: (stock) => stock.symbol,
    },
    {
      title: "Turnover",
      dataIndex: "turnover",
      key: "turnover",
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

        const response = await jwtAxios.get(
          "/api/market/prices/top-turnover/",
          { params }
        );

        setCount(response.data.pagination.count);

        const transformedData = response.data.results.map(
          (item: NepseDataType) => ({
            stock: item.stock,
            turnover: item.turnover,
            close: item.close,
          })
        );

        setData(transformedData);
      } catch (error) {
        console.error("Error fetching turnover data:", error);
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
        <ReusableTable<TopTurnoverData>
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

export default TurnoverTable;
