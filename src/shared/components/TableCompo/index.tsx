import React from "react";
import { Table as AntTable } from "antd";
import type { TableProps, ColumnsType } from "antd/es/table";

type ReusableTableProps<T> = {
  columns: ColumnsType<T>;
  data: T[];
  loading?: boolean;
  pagination?: TableProps<T>["pagination"];
  hoverColor?: boolean;
  expandableContent?: (record: T) => React.ReactNode;
  rowKey?: string;
  size?: "small" | "middle" | "large";
  tableColor?: string;
};

const TableCompo = <T extends object>({
  columns,
  data,
  loading = false,
  pagination = { pageSize: 10 },
  hoverColor = false,
  expandableContent,
  rowKey = "id",
  size = "middle",
  tableColor,
}: ReusableTableProps<T>) => {
  return (
    <div
      style={{
        borderRadius: "8px",
        overflow: "hidden",
        border: `1px solid ${tableColor || "#FFFFFF"}`,
        backgroundColor: tableColor || "#FFFFFF",
      }}
    >
      <AntTable
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey={rowKey}
        pagination={pagination}
        size={size}
        expandable={
          expandableContent
            ? {
              expandedRowRender: expandableContent,
            }
            : undefined
        }
        rowClassName={(record, index) =>
          hoverColor ? "hover-row" : ""
        }
        style={{
          borderRadius: "8px",
          overflow: "hidden",
        }}
      />
      <style>
        {`
          .hover-row:hover {
            background-color: ${hoverColor ? "##c8f7f6" : "inherit"} !important;
          }
        `}
      </style>
    </div>
  );
};

export default TableCompo;
