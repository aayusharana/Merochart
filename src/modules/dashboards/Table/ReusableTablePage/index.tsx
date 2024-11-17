import React, { useState } from "react";
import type { ColumnsType } from "antd/es/table";
import TableCompo from "@components/TableCompo";

type CustomerType = {
  id: number;
  name: string;
  email: string;
  lastItem: string;
  lastOrder: string;
  balance: string;
  address: string;
  joinDate: string;
};

const TableComponentPage = () => {
  const [loading, setLoading] = useState(false);

  const customers: CustomerType[] = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      lastItem: "Phone",
      lastOrder: "2023-10-01",
      balance: "$200",
      address: "123 Street, NY",
      joinDate: "2023-01-01",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      lastItem: "Laptop",
      lastOrder: "2023-09-15",
      balance: "$500",
      address: "456 Avenue, NY",
      joinDate: "2022-12-15",
    },
    {
      id: 3,
      name: "Jane Smith",
      email: "jane@example.com",
      lastItem: "Laptop",
      lastOrder: "2023-09-15",
      balance: "$500",
      address: "456 Avenue, NY",
      joinDate: "2022-12-15",
    },
    {
      id: 4,
      name: "Jane Smith",
      email: "jane@example.com",
      lastItem: "Laptop",
      lastOrder: "2023-09-15",
      balance: "$500",
      address: "456 Avenue, NY",
      joinDate: "2022-12-15",
    },
    {
      id: 5,
      name: "Jane Smith",
      email: "jane@example.com",
      lastItem: "Laptop",
      lastOrder: "2023-09-15",
      balance: "$500",
      address: "456 Avenue, NY",
      joinDate: "2022-12-15",
    },
    {
      id: 6,
      name: "Jane Smith",
      email: "jane@example.com",
      lastItem: "Laptop",
      lastOrder: "2023-09-15",
      balance: "$500",
      address: "456 Avenue, NY",
      joinDate: "2022-12-15",
    },
    
  ];

  const columns: ColumnsType<CustomerType> = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Last Item",
      dataIndex: "lastItem",
      key: "lastItem",
    },
    {
      title: "Last Order",
      dataIndex: "lastOrder",
      key: "lastOrder",
    },
    {
      title: "Wallet Balance",
      dataIndex: "balance",
      key: "balance",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Join Date",
      dataIndex: "joinDate",
      key: "joinDate",
    },
  ];

  const expandableContent = (record: CustomerType) => {
    return (
      <div
        style={{
          padding: "10px",
          backgroundColor: "#f9f9f9",
          display: "flex",
          gap: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
          alignItems: "center",
        }}
      >
        <p style={{ margin: 0 }}>
          <strong>Customer ID:</strong> {record.id}
        </p>
        <p style={{ margin: 0 }}>
          <strong>Phone Number:</strong> {record.lastItem}
        </p>
        <p style={{ margin: 0 }}>
          <strong>Additional Notes:</strong> {record.lastOrder}
        </p>
      </div>
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <TableCompo<CustomerType>
        columns={columns}
        data={customers}
        loading={loading}
        pagination={{ pageSize: 4 }}
        hoverColor="#7ae6e2"
        tableColor="#ffffff"
        expandableContent={expandableContent}
        rowKey="id"
        size="middle"
      />
    </div>
  );
};

export default TableComponentPage;

