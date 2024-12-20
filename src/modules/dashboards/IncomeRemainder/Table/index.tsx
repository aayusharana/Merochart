
import { Table } from "antd";
import { FaEdit, FaPen, FaTrash } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import Buttons from "@components/Button";
import TableCompo from "@components/TableCompo";
<<<<<<< HEAD
=======
import dayjs from "dayjs";
>>>>>>> 7a0634f324e271207117de0203a637766191afa1

interface IncomeFormProps {
  key?: number;
  incomeTitle: string;
  incomeAccount: string;
  incomeCategory: string;
  incomeAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
  isRecurring: boolean;
  incomeFrequency: string;
  withInterest: boolean;
  interestRate: string;
}
interface CustomTableProps {
  dataSource: IncomeFormProps[];
  onEdit: (record: any) => void;
  onDelete: (id: number) => void;
  //onSave: (data: IncomeFormProps[]) => void;
}

const IncomeRemainderTable: React.FC<CustomTableProps> = ({ dataSource, onEdit, onDelete }) => {

  const truncateFileName = (name: string, maxLength: number = 10) => {
    if (name.length <= maxLength) return name;
    const extension = name.split('.').pop(); // Get the file extension
    const baseName = name.substring(0, maxLength - 3); // Adjust for ellipsis
    return `${baseName}...${extension}`;
  };
  const columns = [
    {
      title: 'S.No',
      dataIndex: 'key',
      key: 'key',
      render: (_: any, __: any, index: number) => index + 1,
    },
    { title: 'Income Title', dataIndex: 'incomeTitle', key: 'incomeTitle' },
    { title: 'Income Account', dataIndex: 'incomeAccount', key: 'incomeAccount' },
    { title: 'Income Category', dataIndex: 'incomeCategory', key: 'incomeCategory' },
    { title: 'Income Amount', dataIndex: 'incomeAmount', key: 'incomeAmount' },
    {
      title: 'Date Received (AD)', dataIndex: 'dateReceivedAD', key: 'dateReceivedAD',
      render: (date: string) => date ? dayjs(date).format('YYYY-MM-DD') : 'N/A',
    },
    { title: 'Date Received (BS)', dataIndex: 'dateReceivedBS', key: 'dateReceivedBS' },
    { title: 'Payment Method', dataIndex: 'paymentMethod', key: 'paymentMethod' },
    { title: 'Payee Name', dataIndex: 'payeeName', key: 'payeeName' },
    {
      title: 'File', dataIndex: 'file', key: 'file',
      render: (file: File | null) =>
        file ? truncateFileName(file.name) : 'N/A',
    },

    {
      title: 'Remainder Date (AD)',
      dataIndex: 'dateRemainderAD',
      key: 'dateRemainderAD',
      render: (date: string) => date ? dayjs(date).format('YYYY-MM-DD') : 'N/A',
    },
    // {title: 'Is Recurring', dataIndex: 'isRecurring', key: 'isRecurring',render: (isRecurring: boolean) => (isRecurring ? 'Yes' : 'No'), },
    { title: 'Income Frequency', dataIndex: 'incomeFrequency', key: 'incomeFrequency' },
    // {title: 'With Interest', dataIndex: 'withInterest', key: 'withInterest',render: (withInterest: boolean) => (withInterest ? 'Yes' : 'No'), },
    { title: 'Interest Rate (%)', dataIndex: 'interestRate', key: 'interestRate' },
    { title: 'Remarks', dataIndex: 'remarks', key: 'remarks' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: IncomeFormProps) => (
        <div className="flex flex-row gap-2">
          <Buttons
            color="danger"
            icon={<FaTrash />}
            onClick={() => onDelete(record.key!)}
          />
          <Buttons
            type="primary"
            icon={<FaEdit />}
            onClick={() => onEdit(record)}
          />
        </div>



      ),
    },

  ];
  return (
    <div>
      <TableCompo
        columns={columns}
        data={dataSource}
        rowKey="key"
        pagination={{ pageSize: 4 }}
        hoverColor="white"
        size="large"
        tableColor="white"
    
      />
    </div>
  )
}

export default IncomeRemainderTable
