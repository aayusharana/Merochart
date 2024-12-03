import React from 'react';
import { Table } from 'antd';
import type { TableProps } from 'antd';

interface ExpensesReminder {
  expensesTitle: string;
  expensesAccount: string;
  expensesCategory: string;
  expensesAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null ,
  remarks: string;
  dateRemainderAD: string;

  
}

interface CustomTableProps extends TableProps<ExpensesReminder> {
  data: ExpensesReminder[];
}

const columns: TableProps<ExpensesReminder>['columns'] = [
  {
    title: 'Expenses Title',
    dataIndex: 'ExpensesTitle',
    key: 'expensesTitle',
    
  },
  {
    title: 'Expenses Account',
    dataIndex: 'expensesAccount',
    key: 'expensesAccount',
  },
  {
    title: 'Expenses Category',
    dataIndex: 'expensesCategory',
    key: 'expensesCategory',
    
  },
  {
    title: 'Amount',
    dataIndex: 'ExpensesAmount',
    key: 'expensesAmount',
    
  },
  // {
  //   title: 'Date Received (AD)',
  //   dataIndex: 'dateReceivedAD',
  //   key: 'dateReceivedAD',
    
  // },
  // {
  //   title: 'Date Received (BS)',
  //   dataIndex: 'dateReceivedBS',
  //   key: 'dateReceivedBS',
   
  // },
  {
    title: 'Payment Method',
    dataIndex: 'paymentMethod',
    key: 'paymentMethod',
  
  },
  {
    title: 'Payee Name',
    dataIndex: 'payeeName',
    key: 'payeeName',
  
  },
  { title: 'File', 
    dataIndex: 'file',
     key: 'file', 
     render: (file: File) => file?.name || 'N/A' },
  

  {
    title: 'Remarks',
    dataIndex: 'remarks',
    key: 'remarks',
    
  },
  {
    title: 'Reminder Date (AD)',
    dataIndex: 'dateRemainderAD',
    key: 'dateRemainderAD',
   
  },
];

const ExpensesTable: React.FC<CustomTableProps> = ({ data, ...props }) => (
  <div className="w-full h-[80vh]">
    <Table<ExpensesReminder>
      columns={columns}
      dataSource={data}
      rowKey={(record) => record.expensesTitle}
      pagination={false}
      // scroll={{
      //   y: 'calc(80vh - 100px)', 
      //   x: '1500px', 
      // }}
      {...props}
    />
  </div>
);

export default ExpensesTable;
