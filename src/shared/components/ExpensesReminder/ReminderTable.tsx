import React from 'react';
import { Table } from 'antd';
import type { TableProps } from 'antd';
import dayjs from 'dayjs';

interface ExpensesReminder {
  key?: number;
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
  isRecurring: boolean;
  expensesFrequency: string;
  withInterest: boolean;
  interestRate: string;
}

interface CustomTableProps extends TableProps<ExpensesReminder> {
  data: ExpensesReminder[];
}

const columns: TableProps<ExpensesReminder>['columns'] = [
  {
    title: 'S.No',
    key: 'index',
    render: (_: any, __: any, index: number) => index + 1,
  },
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
  

  // {
  //   title: 'Remarks',
  //   dataIndex: 'remarks',
  //   key: 'remarks',
    
  // },
  {
    title: 'Reminder Date (AD)',
    dataIndex: 'dateRemainderAD',
    key: 'dateRemainderAD',
    render: (date: string) => date ? dayjs(date).format('YYYY-MM-DD') : 'N/A',
  },
  // {
  //   title: 'Recurring',
  //   dataIndex: 'isRecurring',
  //   key: 'isRecurring',
  //   render: (isRecurring: boolean) => (isRecurring ? 'Yes' : 'No'),
    
  // },
  {
    title: 'Frequency',
    dataIndex: 'expensesFrequency',
    key: 'expensesFrequency',
    render: (frequency: string | undefined) => frequency || 'N/A',
    
  },
  // {
  //   title: 'With Interest',
  //   dataIndex: 'withInterest',
  //   key: 'withInterest',
  //   render: (withInterest: boolean) => (withInterest ? 'Yes' : 'No'),
    
  // },
  {
    title: 'Interest Rate (%)',
    dataIndex: 'interestRate',
    key: 'interestRate',
    render: (rate: string | undefined) => rate || 'N/A',
    
  },
];



const ReminderTable: React.FC<CustomTableProps> = ({ data, ...props }) => (
  
  <div className="w-50 h-[80vh]">
    <Table<ExpensesReminder>
      columns={columns}
      dataSource={data}
        rowKey={(record, index) => `${record.expensesTitle}-${index}`} // Unique rowKey
      pagination={false}
      // scroll={{
      //   y: 'calc(80vh - 100px)', 
      //   x: '1500px', 
      // }}
      {...props}
    />
  </div>
);

export default ReminderTable;


