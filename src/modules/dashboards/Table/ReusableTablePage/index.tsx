import ReusableTable from "@/shared/components/TableCompo";
import { useState } from "react";
// import TableCompo from "@/shared/components/TableCompo";

type ColumnsType = {
  key: string;
  title: string;
  dataIndex: string;
};

type CustomerType = {
  id: number;
  name: string;
  email: string;
  lastItem: string;
  lastOrder: string;
  balance: string;
  address: string;
  joinDate: string;
  status: string;
  paymentStatus: string;
};

type paymentProps = {
  [key: string]: string;
};

const statusTypeColor: paymentProps = {
  Sell: "#F84E4E",
  Buy: "#43C888",
  default: "#E2A72E",
};

const paymentStatusColor: paymentProps = {
  Paid: "#F84E4E",
  Pennding: "#43C888",
  Processing: "#E2A72E",
  default: "#FFFF00",
};

const ReusableTablenentPage = () => {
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
      status: "Buy",
      paymentStatus: "Paid",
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
      status: "Sell",
      paymentStatus: "Pennding",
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
      status: "Buy",
      paymentStatus: "Processing",
    },
    {
      id: 4,
      name: "Jay",
      email: "john@example.com",
      lastItem: "Phone",
      lastOrder: "2023-10-01",
      balance: "$200",
      address: "123 Street, NY",
      joinDate: "2023-01-01",
      status: "Buy",
      paymentStatus: "Paid",
    },
    {
      id: 5,
      name: "Anil",
      email: "john@example.com",
      lastItem: "Phone",
      lastOrder: "2023-10-01",
      balance: "$200",
      address: "123 Street, NY",
      joinDate: "2023-01-01",
      status: "Sell",
      paymentStatus: "Pennding",
    },
    {
      id: 6,
      name: "Anoj",
      email: "john@example.com",
      lastItem: "Phone",
      lastOrder: "2023-10-01",
      balance: "$200",
      address: "123 Street, NY",
      joinDate: "2023-01-01",
      status: "Buy",
      paymentStatus: "Processing",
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
    {
      title: "Pament Status",
      dataIndex: "paymentStatus",
      key: "paymentStatus",
      render: (paymentStatus: string) => (
        <span
          style={{
            padding: "3px 10px",
            borderRadius: "10px",
            display: "inline-block",
            color:
              paymentStatusColor[paymentStatus] ||
              paymentStatusColor["default"],
            backgroundColor: paymentStatusColor[paymentStatus]
              ? paymentStatusColor[paymentStatus] + "44"
              : paymentStatusColor["default"] + "44",
          }}
        >
          {paymentStatus}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (statusType: string) => (
        <span
          style={{
            color: statusTypeColor[statusType] || statusTypeColor["default"],
          }}
        >
          {statusType}
        </span>
      ),
    },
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
      <ReusableTable<CustomerType>
        columns={columns}
        data={customers}
        loading={loading}
        pagination={{ pageSize: 5 }}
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

export default ReusableTablenentPage;
