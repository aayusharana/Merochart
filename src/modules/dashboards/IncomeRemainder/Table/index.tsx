// import { Table } from "antd";
// import { TableProps } from "antd/lib";
// import dayjs from "dayjs";

// interface IncomeFormProps {
//     key: number;
//     incomeTitle: string;
//     incomeAccount: string;
//     incomeCategory: string;
//     incomeAmount: string;
//     dateReceivedAD: string;
//     dateReceivedBS: string;
//     paymentMethod: string;
//     payeeName: string;
//     file: File | null;
//     remarks: string;
//     dateRemainderAD: string;
//     isRecurring: boolean;
//     incomeFrequency: string;
//     withInterest: boolean;
//     interestRate: string;
//   }
//   interface CustomTableProps extends TableProps<IncomeFormProps> {
//     data: IncomeFormProps[];
//   }
//   const columns = [
//     { title: 'Income Title', dataIndex: 'incomeTitle', key: 'incomeTitle' },
//     { title: 'Income Account', dataIndex: 'incomeAccount', key: 'incomeAccount' },
//     { title: 'Income Category', dataIndex: 'incomeCategory', key: 'incomeCategory' },
//     { title: 'Income Amount', dataIndex: 'incomeAmount', key: 'incomeAmount' },
//     { title: 'Date Received (AD)', dataIndex: 'dateReceivedAD', key: 'dateReceivedAD',
//       render: (date: string) => date ? dayjs(date).format('YYYY-MM-DD') : 'N/A',},
//     { title: 'Date Received (BS)', dataIndex: 'dateReceivedBS', key: 'dateReceivedBS' },
//     { title: 'Payment Method', dataIndex: 'paymentMethod', key: 'paymentMethod' },
//     { title: 'Payee Name', dataIndex: 'payeeName', key: 'payeeName' },
//    // { title: 'File', dataIndex: 'file', key: 'file', render: (file: File) => file?.name || 'N/A' },
//    // { title: 'Remarks', dataIndex: 'remarks', key: 'remarks' },
//     { 
//       title: 'Remainder Date (AD)', 
//       dataIndex: 'dateRemainderAD', 
//       key: 'dateRemainderAD',
//       render: (date: string) => date ? dayjs(date).format('YYYY-MM-DD') : 'N/A',
//     },    
//    // {title: 'Is Recurring', dataIndex: 'isRecurring', key: 'isRecurring',render: (isRecurring: boolean) => (isRecurring ? 'Yes' : 'No'), },
//     { title: 'Income Frequency', dataIndex: 'incomeFrequency', key: 'incomeFrequency' },
//    // {title: 'With Interest', dataIndex: 'withInterest', key: 'withInterest',render: (withInterest: boolean) => (withInterest ? 'Yes' : 'No'), },
//     { title: 'Interest Rate (%)', dataIndex: 'interestRate', key: 'interestRate' },
//   ];
// const IncomeRemainderTable:React.FC<CustomTableProps> = ({data, ...props}) => (
//     <div>
//       <Table<IncomeFormProps>
//               scroll={{ y: 400 }}
//               columns={columns}
//               dataSource={data}
//               rowKey="key"
//               {...props}
//             />
//     </div>
//   )

// export default IncomeRemainderTable




import { Table } from "antd";
import { TableProps } from "antd/lib";
import dayjs from "dayjs";
import { FaPen, FaTrash } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import Buttons from "../../../../shared/components/Button";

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
  interface CustomTableProps{
    dataSource: IncomeFormProps[];
    // onEdit: (id: number, field: string, value: string | number) => void;
    // onDelete: (id: number) => void;
    //onSave: (data: IncomeFormProps[]) => void;
  }
  
const IncomeRemainderTable:React.FC<CustomTableProps> = ({dataSource}) => {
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
        { title: 'Date Received (AD)', dataIndex: 'dateReceivedAD', key: 'dateReceivedAD',
         // render: (date: string) => date ? dayjs(date).format('YYYY-MM-DD') : 'N/A',
         },
        { title: 'Date Received (BS)', dataIndex: 'dateReceivedBS', key: 'dateReceivedBS' },
        { title: 'Payment Method', dataIndex: 'paymentMethod', key: 'paymentMethod' },
        { title: 'Payee Name', dataIndex: 'payeeName', key: 'payeeName' },
        { title: 'File', dataIndex: 'file', key: 'file', render: (file: File) => file?.name || 'N/A' },
       // { title: 'Remarks', dataIndex: 'remarks', key: 'remarks' },
        { 
          title: 'Remainder Date (AD)', 
          dataIndex: 'dateRemainderAD', 
          key: 'dateRemainderAD',
          //render: (date: string) => date ? dayjs(date).format('YYYY-MM-DD') : 'N/A',
        },    
       // {title: 'Is Recurring', dataIndex: 'isRecurring', key: 'isRecurring',render: (isRecurring: boolean) => (isRecurring ? 'Yes' : 'No'), },
        { title: 'Income Frequency', dataIndex: 'incomeFrequency', key: 'incomeFrequency' },
       // {title: 'With Interest', dataIndex: 'withInterest', key: 'withInterest',render: (withInterest: boolean) => (withInterest ? 'Yes' : 'No'), },
        { title: 'Interest Rate (%)', dataIndex: 'interestRate', key: 'interestRate' },
        // {
        //     title: 'Actions',
        //     key: 'actions',
        //     render: (_: any, record: IncomeFormProps) => (
        //         <Buttons
        //             color="danger"
        //             icon={<FaTrash />}
        //             onClick={() => onDelete(record.key!)}
        //         />
              
               
        //     ),
        // },
        // {
        //     title: 'Actions',
        //     key: 'actions',
        //     render: (_: any, record: IncomeFormProps) => (
        //         <Buttons
        //             type="sucess"
        //             label='Edit'
        //             icon={<FaPencil />}
        //             onClick={() => onEdit(record.key!, 'incomeTitle', record.incomeTitle)}
        //         />
              
               
        //     ),
        // },
      ];
      return(
    <div>
      <Table
              //scroll={{ y: 400 }}
              columns={columns}
              dataSource={dataSource}
              rowKey="key"
              pagination={{pageSize:4}}
              bordered={true}
            />
    </div>
  )
}

export default IncomeRemainderTable
