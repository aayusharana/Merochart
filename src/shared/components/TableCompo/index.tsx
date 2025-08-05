import React from "react";
import type { TableProps, ColumnsType } from "antd/es/table";
import { StyledTable } from "./index.styled";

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
  rowSelection?: TableProps<T>["rowSelection"];
  customEmptyText?: string;
  className?: string;
  rowClassName?: (record: T, index: number) => string;
};

const ReusableTable = <T extends object>({
  columns,
  data,
  className,
  loading = false,
  pagination = false,
  hoverColor = false,
  expandableContent,
  size = "small",
  tableColor,
  customEmptyText = "No Data",
  rowClassName,
  rowKey,
}: ReusableTableProps<T>) => {
  return (
    <div className={`rounded-lg border shadow-sm bg-${tableColor}`}>
      <StyledTable
        locale={{ emptyText: customEmptyText }}
        hoverColor={hoverColor}
        columns={columns}
        data={data}
        loading={loading}
        scroll={{ x: "auto" }}
        tableColor={tableColor}
        expandable={
          expandableContent
            ? {
                expandedRowRender: expandableContent,
              }
            : undefined
        }
        pagination={pagination}
        rowKey={rowKey}
        rowClassName={rowClassName}
        size={size}
        className={className}
      />
    </div>
  );
};

export default ReusableTable;
