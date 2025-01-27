import {  FaTrash } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import Buttons from "@components/Button";
import TableCompo from "@components/TableCompo";
import dayjs from "dayjs";
import { AiOutlineEye } from "react-icons/ai";

interface FormData {
  key?: number;
  capitalType: string;
  source: string;
  amount: string;
  remarks: string;
  hasInterestRate: boolean;
  investorSectorType:string;
  interestRate:number;
  withInterest:boolean;

}

  interface CustomTableProps {
    data: any[];
    columnsType: "capital" | "investmentSector";
    onDelete: (id: number) => void;
    onEdit: (data: any) => void;
    onView: (data: any) => void;
  }

const DataTables: React.FC<CustomTableProps> = ({
  data,
  columnsType,
  onDelete,
  onEdit,
  onView,
}) => {
 
  const columnsForCapital = [
    {
      title: "S.No",
      dataIndex: "key",
      key: "key",
      render: (_: any, __: any, index: number) => index + 1,
    },
    { title: "Capital Type", dataIndex: "capitalType", key: "capitalType" },
    { title: "Source", dataIndex: "source", key: "source" },
    { title: "Amount", dataIndex: "amount", key: "amount" },
    {
      title: "Interest Rate",
      dataIndex: "hasInterestRate",
      key: "hasInterestRate",
      render: (hasInterestRate: boolean) => (hasInterestRate ? "Yes" : "No"),
    },
    { title: "Remarks", dataIndex: "remark", key: "remark" },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: FormData) => (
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

  const columnsForInvestmentSector = [
    {
      title: "S.No",
      dataIndex: "key",
      key: "key",
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: "Investment Sector Type",
      dataIndex: "investmentSectorType",
      key: "investmentSectorType",
    },
    { title: "Amount", dataIndex: "amount", key: "amount" },
    {
      title: "Interest %",
      dataIndex: "interestPercentage",
      key: "interestPercentage",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: FormData) => (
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
  const selectedColumns =
    columnsType === "capital" ? columnsForCapital : columnsForInvestmentSector;

  return (
    <TableCompo
      columns={selectedColumns}
      data={data}
      rowKey="key"
      pagination={{ pageSize: 4 }}
      size="large"
      tableColor="white"
    />
  );
};

export default DataTables;


