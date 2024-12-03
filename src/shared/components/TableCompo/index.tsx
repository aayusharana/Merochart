import React from "react";
import type { TableProps, ColumnsType } from "antd/es/table";
import { StyledCustomerTable } from "./index.styled";

type ReusableTableProps<T> = {
  columns: ColumnsType<T>;
  data: T[];
  loading?: boolean;
  pagination?: TableProps<T>["pagination"];
  hoverColor?: string;
  expandableContent?: (record: T) => React.ReactNode;
  rowKey?: string;
  size?: "small" | "middle" | "large";
  tableColor?: string;
  rowSelection?: TableProps<T>["rowSelection"];
  customEmptyText?: string;
};

const TableCompo = <T extends object>({
  columns,
  data,
  loading = false,
  pagination = { pageSize: 10 },
  hoverColor = "#f0fdfa",
  expandableContent,
  rowKey = "id",
  size = "middle",
  tableColor = "black",
  rowSelection,
  customEmptyText = "No data available",
}: ReusableTableProps<T>) => {
  return (
    <div className={`rounded-lg border shadow-sm bg-${tableColor}`}>
      <StyledCustomerTable
        // columns={columns}
        // dataSource={data}
        // loading={loading}
        // rowKey={rowKey}
        //  pagination={pagination}
        // size={size}
        // rowSelection={rowSelection}
        // expandable={
        //   expandableContent
        //     ? {
        //         expandedRowRender: expandableContent,
        //       }
        //     : undefined
        // }
        // locale={{ emptyText: customEmptyText }}
        // rowClassName={() =>
        //   `hover:bg-${hoverColor} transition-colors duration-200`
        // }
        
        hoverColor
        columns={columns}
        dataSource={data}
        loading={loading}
        scroll={{ x: "auto" }}
        tableColor={tableColor}
        
        expandable={{
          expandedRowRender: expandableContent,
        }}
        pagination={pagination}
        
      />
    </div>
  );
};

export default TableCompo;
