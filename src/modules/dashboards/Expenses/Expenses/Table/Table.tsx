// import React from 'react';
// import type { TableProps } from 'antd';
// import TableCompo from '@components/TableCompo';
// import Buttons from '@components/Button';

// interface ExpensesReminder {
//   expensesTitle: string;
//   expensesAccount: string;
//   expensesCategory: string;
//   expensesAmount: string;
//   dateReceivedAD: string;
//   dateReceivedBS: string;
//   paymentMethod: string;
//   payeeName: string;
//   file: File | null;
//   remarks: string;
//   dateRemainderAD: string;
// }

// interface CustomTableProps extends TableProps<ExpensesReminder> {
//   data: ExpensesReminder[];
//   onView: (record: ExpensesReminder) => void;
//   onEdit: (record: ExpensesReminder) => void;
//   onDelete: (id: number) => void;
// }


//   const columns = [
//     {
//       title: 'Expenses Title',
//       dataIndex: 'expensesTitle',
//       key: 'expensesTitle',
//     },
//     {
//       title: 'Expenses Account',
//       dataIndex: 'expensesAccount',
//       key: 'expensesAccount',
//     },
//     {
//       title: 'Expenses Category',
//       dataIndex: 'expensesCategory',
//       key: 'expensesCategory',
//     },
//     {
//       title: 'Amount',
//       dataIndex: 'expensesAmount',
//       key: 'expensesAmount',
//     },
//     {
//       title: 'Date Received (AD)',
//       dataIndex: 'dateReceivedAD',
//       key: 'dateReceivedAD',
//     },
//     {
//       title: 'Date Received (BS)',
//       dataIndex: 'dateReceivedBS',
//       key: 'dateReceivedBS',
//     },
//     {
//       title: 'Payment Method',
//       dataIndex: 'paymentMethod',
//       key: 'paymentMethod',
//     },
//     {
//       title: 'Payee Name',
//       dataIndex: 'payeeName',
//       key: 'payeeName',
//     },
//     {
//       title: 'File',
//       dataIndex: 'file',
//       key: 'file',
//       render: (file: File | null) => (file?.name ? file.name : 'N/A'),
//     },
//     {
//       title: 'Remarks',
//       dataIndex: 'remarks',
//       key: 'remarks',
//     },
//     {
//       title: 'Reminder Date (AD)',
//       dataIndex: 'dateRemainderAD',
//       key: 'dateRemainderAD',
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (record: ExpensesReminder) => (
//         <div className="flex gap-2">
//           <Buttons
//             color="success"
//             label="View"
//             onClick={() => handleViewClick(ExpensesReminder)}
//           />
//           <Buttons
//             color="default"
//             label="Edit"
//             onClick={() => handleEditClick(ExpensesReminder)}
//           />
//           <Buttons
//             color="danger"
//             label="Delete"
//             onClick={() => handleDeleteClick(ExpensesReminder)}
//           />
//         </div>
//       ),
//     },
//   ];

//   return (
//     <TableCompo
//       columns={columns}
//       data={data}
//       pagination={{ pageSize: 5 }}
//       hoverColor
//       size="large"
//     />
//   );
// };

// export default ExpensesTable;
import React from "react";
import TableCompo from "@components/TableCompo";
import Buttons from "@components/Button";

interface ExpensesReminder {
  key:number;
  expensesTitle: string;
  expensesAccount: string;
  expensesCategory: string;
  expensesAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
}

interface CustomTableProps {
  data: ExpensesReminder[];
  onView: (record: ExpensesReminder) => void;
  onEdit: (record: ExpensesReminder) => void;
  onDelete: (id: number) => void;
}

const ExpensesTable: React.FC<CustomTableProps> = ({
  data,
  onView,
  onEdit,
  onDelete }) => {
  const handleViewClick = (record: ExpensesReminder) => onView(record);
  const handleEditClick = (record: ExpensesReminder) => onEdit(record);
  const handleDeleteClick = (record: ExpensesReminder) => {
    const id = data.indexOf(record); // Get the record's index as an ID (adjust as needed)
    onDelete(id);
  };

  const columns = [
    {
      title: "Expenses Title",
      dataIndex: "expensesTitle",
      key: "expensesTitle",
    },
    {
      title: "Expenses Account",
      dataIndex: "expensesAccount",
      key: "expensesAccount",
    },
    {
      title: "Expenses Category",
      dataIndex: "expensesCategory",
      key: "expensesCategory",
    },
    {
      title: "Amount",
      dataIndex: "expensesAmount",
      key: "expensesAmount",
    },
    {
      title: "Date Received (AD)",
      dataIndex: "dateReceivedAD",
      key: "dateReceivedAD",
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
    {
      title: "Payee Name",
      dataIndex: "payeeName",
      key: "payeeName",
    },
    {
      title: "File",
      dataIndex: "file",
      key: "file",
      render: (file: File | null) => (file?.name ? file.name : "N/A"),
    },
    {
      title: "Remarks",
      dataIndex: "remarks",
      key: "remarks",
    },
    {
      title: "Reminder Date (AD)",
      dataIndex: "dateRemainderAD",
      key: "dateRemainderAD",
    },
    {
      title: "Actions",
      key: "actions",
      render: (record: ExpensesReminder) => (
        <div className="flex gap-2">
          <Buttons
            color="success"
            label="View"
            onClick={() => handleViewClick(record)}
          />
          <Buttons
            color="default"
            label="Edit"
            onClick={() => handleEditClick(record)}
          />
          <Buttons
            color="danger"
            label="Delete"
            onClick={() => handleDeleteClick(record)}
          />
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
      size="large"
    />
  );
};

export default ExpensesTable;
