import { useState } from "react";
// import type { ColumnsType } from "antd/es/table";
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
      name: "Jay",
      email: "john@example.com",
      lastItem: "Phone",
      lastOrder: "2023-10-01",
      balance: "$200",
      address: "123 Street, NY",
      joinDate: "2023-01-01",
    },
    {
      id: 2,
      name: "Anil",
      email: "john@example.com",
      lastItem: "Phone",
      lastOrder: "2023-10-01",
      balance: "$200",
      address: "123 Street, NY",
      joinDate: "2023-01-01",
    },
    {
      id: 3,
      name: "Anoj",
      email: "john@example.com",
      lastItem: "Phone",
      lastOrder: "2023-10-01",
      balance: "$200",
      address: "123 Street, NY",
      joinDate: "2023-01-01",
    },
  ];

  const columns: ColumnsType<CustomerType> = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Last Item", dataIndex: "lastItem", key: "lastItem" },
    { title: "Last Order", dataIndex: "lastOrder", key: "lastOrder" },
    { title: "Wallet Balance", dataIndex: "balance", key: "balance" },
    { title: "Address", dataIndex: "address", key: "address" },
    { title: "Join Date", dataIndex: "joinDate", key: "joinDate" },
  ];

  const expandableContent = (record: CustomerType) => (
    <div className="p-4 bg-gray-100 rounded-md shadow-md flex flex-col gap-2">
      <p>
        <strong>Customer ID:</strong> {record.id}
      </p>
      <p>
        <strong>Phone Number:</strong> {record.lastItem}
      </p>
      <p>
        <strong>Additional Notes:</strong> {record.lastOrder}
      </p>
    </div>
  );

  return (
    <div className="p-6">
      
      <TableCompo<CustomerType>
        columns={columns}
        data={customers}
        loading={loading}
        pagination={{ pageSize: 2 }}
        tablecolor="green-500"
        hoverColor="blue-500"
        tableColor="white"
      
        expandableContent={expandableContent}
        rowKey="id"
        size="middle"
        customEmptyText="No customers found"
      />
    </div>
  );
};

export default TableComponentPage;
