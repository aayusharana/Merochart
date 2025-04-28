import React from "react";
// import ReusableTable from "@components/ReusableTable";
import Buttons from "@/shared/components/Button";
import { AiOutlineEye } from "react-icons/ai";
import { FaTrash } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import ReusableTable from "@/shared/components/TableCompo";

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
    { title: "Received (A.D)", dataIndex: "adDate", key: "recivedAD" },
    { title: "Received (B.S)", dataIndex: "bsDate", key: "recivedBS" },
    {
      title: "Investor type",
      dataIndex: "chooseInvestors",
      key: "chooseInvestors",
    },
    {
      title: "Payment Method",
      dataIndex: "paymentMethod",
      key: "paymentMethod",
    },
    { title: "Payee Name", dataIndex: "payeeName", key: "payeeName" },
    {
      title: "Attachments",
      dataIndex: "file",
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
        <div className="flex flex-row gap-2">
          <Buttons
            color="success"
            icon={<AiOutlineEye />}
            onClick={() => onView(record)}
          />
          <Buttons
            color="success"
            icon={<FaPencil />}
            onClick={() => onEdit(record)}
          />
          <Buttons
            color="danger"
            icon={<FaTrash />}
            onClick={() => onDelete(record.key!)}
          />
        </div>
      ),
    },
  ];

  return (
    <ReusableTable
      columns={columns}
      data={data}
      pagination={{ pageSize: 5 }}
      hoverColor
    />
  );
};

export default IncomeTable;
