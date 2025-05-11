import AppCard from "@crema/components/AppCard";
import React, { useState, useEffect } from "react";
import { Input } from "antd";
import ReusableTable from "@/shared/components/TableCompo";
// import ReusableTable from "@components/ReusableTable";

interface ScreenerTableProps {
  key: number;
  Stock: string;
  Sector: string;
  LTP: string;
}

const ScreenerTable: React.FC<{ data: any[] }> = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [tableData, setTableData] = useState<ScreenerTableProps[]>([]);

  useEffect(() => {
    const formattedData: ScreenerTableProps[] = data.map((item, index) => ({
      key: index + 1,
      Stock: item.symbol,
      Sector: item.sector,
      LTP: String(item.todayprice?.today_price || item.ltp),
    }));
    setTableData(formattedData);
  }, [data]);

  const filteredData = tableData.filter(
    (item) =>
      item.Stock.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.Sector.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.LTP.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      title: "S.No",
      dataIndex: "key",
      key: "key",
    },
    {
      title: "Stock",
      dataIndex: "Stock",
      key: "Stock",
    },
    {
      title: "Sector",
      dataIndex: "Sector",
      key: "Sector",
    },
    {
      title: "LTP",
      dataIndex: "LTP",
      key: "LTP",
    },
  ];

  return (
    <div className="mt-16">
      <AppCard>
        <div className="text-xl mb-4">Results</div>
        <Input
          placeholder="Search by Stock, Sector, or LTP"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          allowClear
          style={{ width: "100%", maxWidth: "250px" }}
        />
        <div className="mt-4">
          <ReusableTable
            columns={columns}
            data={filteredData}
            rowKey="key"
            pagination={{ pageSize: 5 }}
            size="large"
            locale={{ emptyText: "No results found" }}
          />
        </div>
      </AppCard>
    </div>
  );
};

export default ScreenerTable;
