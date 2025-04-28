import { FaTrash } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import Buttons from "@/shared/components/Button";
// import ReusableTable from "@components/ReusableTable";
import dayjs from "dayjs";
import { AiOutlineEye } from "react-icons/ai";
import ReusableTable from "@/shared/components/TableCompo";

interface ExpenseFormProps {
  key?: number;
  expenseTitle: string;
  expenseAccount: string;
  expenseCategory: string;
  expenseAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
  isRecurring: boolean;
  expenseFrequency: string;
  withInterest: boolean;
  interestRate: string;
}
interface CustomTableProps {
  dataSource: ExpenseFormProps[];
  onDelete: (id: number) => void;
  onEdit: (data: any) => void;
  onView: (data: any) => void;
}

const ExpenseRemainderTable: React.FC<CustomTableProps> = ({
  dataSource,
  onDelete,
  onEdit,
  onView,
}) => {
  const truncateFileName = (name: string, maxLength: number = 10) => {
    if (name.length <= maxLength) return name;
    const extension = name.split(".").pop(); // Get the file extension
    const baseName = name.substring(0, maxLength - 3);
    return `${baseName}...${extension}`;
  };
  const columns = [
    {
      title: "S.No",
      dataIndex: "key",
      key: "key",
      render: (_: any, __: any, index: number) => index + 1,
    },
    { title: "Expense Title", dataIndex: "expenseTitle", key: "expenseTitle" },
    {
      title: "Expense Account",
      dataIndex: "expenseAccount",
      key: "expenseAccount",
    },
    {
      title: "Expense Category",
      dataIndex: "expenseCategory",
      key: "expenseCategory",
    },
    {
      title: "Expense Amount",
      dataIndex: "expenseAmount",
      key: "expenseAmount",
    },
    {
      title: "Date Received (AD)",
      dataIndex: "dateReceivedAD",
      key: "dateReceivedAD",
      render: (date: string) =>
        date ? dayjs(date).format("YYYY-MM-DD") : "N/A",
    },
    {
      title: "Date Received (BS)",
      dataIndex: "dateReceivedBS",
      key: "dateReceivedBS",
    },
    {
      title: "Payment Method",
      dataIndex: "paymentMethod",
      key: "paymentMethod",
    },
    { title: "Payee Name", dataIndex: "payeeName", key: "payeeName" },

    {
      title: "Remainder Date (AD)",
      dataIndex: "dateRemainderAD",
      key: "dateRemainderAD",
      render: (date: string) =>
        date ? dayjs(date).format("YYYY-MM-DD") : "N/A",
    },

    {
      title: "Expense Frequency",
      dataIndex: "expenseFrequency",
      key: "expenseFrequency",
    },

    {
      title: "Interest Rate (%)",
      dataIndex: "interestRate",
      key: "interestRate",
    },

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
      render: (_: any, record: ExpenseFormProps) => (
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
    <div>
      <ReusableTable
        columns={columns}
        data={dataSource}
        rowKey="key"
        pagination={{ pageSize: 4 }}
        size="large"
        tableColor="white"
      />
    </div>
  );
};

export default ExpenseRemainderTable;
