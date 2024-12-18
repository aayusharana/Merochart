import React from "react";
import TableCompo from "@components/TableCompo";

interface IncomeTableProps {
  data: any[];
  onView: (record: any) => void;
  onEdit: (record: any) => void;
  onDelete: (id: number) => void;
}

const IncomeTable: React.FC<IncomeTableProps> = ({
  data,
  onView,
  onEdit,
  onDelete,
}) => {
  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Income Title", dataIndex: "incomeTitle", key: "incomeTitle" },
    {
      title: "Income Account",
      dataIndex: "incomeAccount",
      key: "incomeAccount",
    },
    {
      title: "Income Category",
      dataIndex: "incomeCategory",
      key: "incomeCategory",
    },

    { title: "Income Amount", dataIndex: "incomeAmount", key: "incomeAmount" },
    { title: "Received (A.D)", dataIndex: "recivedAD", key: "recivedAD" },
    { title: "Received (B.S)", dataIndex: "recivedBS", key: "recivedBS" },
    {
      title: "Payment Method",
      dataIndex: "paymentMethod",
      key: "paymentMethod",
    },
    { title: "Payee Name", dataIndex: "payeeName", key: "payeeName" }, // Updated field name
    {
      title: "Attachments",
      dataIndex: "file", // Updated field name
      key: "file",
      render: (file: File | null) =>
        file ? (
          <a
            href={URL.createObjectURL(file)}
            target="_blank"
            rel="noopener noreferrer"
          >
            View File
          </a>
        ) : (
          "No Attachments"
        ),
    },
    { title: "Remarks", dataIndex: "remarks", key: "remarks" },
    {
      title: "Actions",
      key: "actions",
      render: (record: any) => (
        <div className="flex gap-2">
          <button
            onClick={() => {
              console.log("view button clicked for record:", record);
              onView(record);
            }}
            className="bg-green-400 hover:bg-green-500 text-white rounded-md p-2"
          >
            View
          </button>
          <button
            onClick={() => onEdit(record)}
            className="bg-blue-400 hover:bg-blue-500 text-white rounded-md p-2"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(record.id)}
            className="bg-red-400 hover:bg-red-500 text-white rounded-md p-2"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <TableCompo
      columns={columns}
      data={data}
      pagination={{ pageSize: 5 }}
      hoverColor
    />
  );
};

export default IncomeTable;
