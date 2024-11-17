import React from "react";
import { Table } from "antd";
import type { TableProps } from "antd";

interface TablesProps<T> {
  columns: TableProps<T>["columns"];
  data: T[];
}

const Tables = <T extends object>({ columns, data }: TablesProps<T>) => {
  return (
    <div style={{ height: "100vh", width: "80vw", padding: "1rem", overflow: "auto" }}>
      <Table<T> columns={columns} dataSource={data} rowKey="key" />
    </div>
  );
};

const DataTables: React.FC<{ columns: any[]; data: any[] }> = ({ columns, data }) => {
  return <Tables columns={columns} data={data} />;
};

export default DataTables;
