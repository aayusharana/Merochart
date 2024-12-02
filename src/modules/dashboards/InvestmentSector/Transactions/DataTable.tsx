// import React from 'react';
// import { Input } from 'antd';
// import Buttons from '../Button';
// import { FaSave, FaTrash } from 'react-icons/fa';
// import DatePickers from '../DatePicker/DateRange';
// import dayjs from 'dayjs';

// interface TableRow {
//     id: number;
//     symbol: string;
//     buy_sell: string;
//     date: string;
//     quantity: number;
//     rate: number;
//     total_amount: number;
// }

// interface DataTableProps {
//     dataSource: TableRow[];
//     onEdit: (id: number, field: string, value: string | number) => void;
//     onDelete: (id: number) => void;
//     onSave: (data: TableRow[]) => void; // New prop for saving data
// }

// const DataTable: React.FC<DataTableProps> = ({ dataSource, onEdit, onDelete, onSave }) => {
//     return (
//         <div>
//             <table className="table-auto border-collapse border border-gray-300 w-full">
//                 <thead>
//                     <tr className="bg-gray-200">
//                         <th className="border border-gray-300 px-4 py-2">S.No</th>
//                         <th className="border border-gray-300 px-4 py-2">Symbol</th>
//                         <th className="border border-gray-300 px-4 py-2">BUY/SELL</th>
//                         <th className="border border-gray-300 px-4 py-2">Date</th>
//                         <th className="border border-gray-300 px-4 py-2">Quantity</th>
//                         <th className="border border-gray-300 px-4 py-2">Rate</th>
//                         <th className="border border-gray-300 px-4 py-2">Total Amount</th>
//                         <th className="border border-gray-300 px-4 py-2">Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {dataSource.map((item, index) => (
//                         <tr key={item.id} className="bg-white even:bg-gray-100">
//                             <td className="border border-gray-300 px-4 py-2 text-center">{index + 1}</td>
//                             <td className="border border-gray-300 px-4 py-2 text-center">
//                                 <Input
//                                     type="text"
//                                     value={item.symbol}
//                                     onChange={(e) => onEdit(item.id, 'symbol', e.target.value)}
//                                     className="border-none"
//                                 />
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2 text-center">
//                                 <Input
//                                     type="text"
//                                     value={item.buy_sell}
//                                     onChange={(e) => onEdit(item.id, 'buy_sell', e.target.value)}
//                                     className="border-none"
//                                 />
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2 text-center">
//                                 <DatePickers
//                                     pickerType="date"
//                                     value={dayjs(item.date)} 
//                                     onChange={(date) => onEdit(item.id, 'date', date?.toString() || '')}
//                                 />
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2 text-center">
//                                 <Input
//                                     type="number"
//                                     value={item.quantity}
//                                     onChange={(e) => onEdit(item.id, 'quantity', Number(e.target.value))}
//                                     className="border-none"
//                                 />
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2 text-center">
//                                 <Input
//                                     type="number"
//                                     value={item.rate}
//                                     onChange={(e) => onEdit(item.id, 'rate', Number(e.target.value))}
//                                     className="border-none"
//                                 />
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2 text-center">
//                                 {item.total_amount.toFixed(2)}
//                             </td>
//                             <td className="border border-gray-300 px-4 py-2 text-center">
//                                 <div className="flex flex-row space-x-4">
//                                     <Buttons
//                                         color="danger"
//                                         label="Delete"
//                                         icon={<FaTrash />}
//                                         onClick={() => onDelete(item.id)}
//                                     />
//                                 </div>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//             <div className="flex justify-end items-center my-4">
//                 <Buttons
//                     color="success"
//                     label="Save Data"
//                     icon={<FaSave />}
//                     onClick={() => onSave(dataSource)} 
//                 />
//             </div>
//         </div>
//     );
// };

// export default DataTable;




import React from 'react';
import { Table, Input, Button } from 'antd';
import { FaSave, FaTrash } from 'react-icons/fa';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import dayjs from 'dayjs';
import Buttons from '../../../../shared/components/Button';

interface TableRow {
    id: number;
    symbol: string;
    buy_sell: string;
    date: string;
    quantity: number;
    rate: number;
    total_amount: number;
}

interface DataTableProps {
    scroll?: any;
    dataSource: TableRow[];
    onEdit: (id: number, field: string, value: string | number) => void;
    onDelete: (id: number) => void;
    onSave: (data: TableRow[]) => void;
}

const DataTable: React.FC<DataTableProps> = ({ scroll, dataSource, onEdit, onDelete, onSave }) => {
  
    const columns = [
        {
            title: 'S.No',
            dataIndex: 'id',
            key: 'id',
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Symbol',
            dataIndex: 'symbol',
            key: 'symbol',
            render: (text: string, record: TableRow) => (
                <Input
                    value={text}
                    onChange={(e) => onEdit(record.id, 'symbol', e.target.value)}
                />
            ),
        },
        {
            title: 'BUY/SELL',
            dataIndex: 'buy_sell',
            key: 'buy_sell',
            render: (text: string, record: TableRow) => (
                <Input
                    value={text}
                    onChange={(e) => onEdit(record.id, 'buy_sell', e.target.value)}
                />
            ),
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            render: (text: string, record: TableRow) => (
                <DatePickers
                    pickerType="date"
                    value={dayjs(text)}
                    onChange={(date) => onEdit(record.id, 'date', date?.toString() || '')}
                />
            ),
        },
        {
            title: 'Quantity',
            dataIndex: 'quantity',
            key: 'quantity',
            render: (text: number, record: TableRow) => (
                <Input
                    type="number"
                    value={text}
                    onChange={(e) => onEdit(record.id, 'quantity', Number(e.target.value))}
                />
            ),
        },
        {
            title: 'Rate',
            dataIndex: 'rate',
            key: 'rate',
            render: (text: number, record: TableRow) => (
                <Input
                    type="number"
                    value={text}
                    onChange={(e) => onEdit(record.id, 'rate', Number(e.target.value))}
                />
            ),
        },
        {
            title: 'Total Amount',
            dataIndex: 'total_amount',
            key: 'total_amount',
            render: (text: number) => text.toFixed(2),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_: any, record: TableRow) => (
                <Buttons
                    color="danger"
                    label='Delete'
                    icon={<FaTrash />}
                    onClick={() => onDelete(record.id)}
                />
              
               
            ),
        },
    ];

    return (
        <div>
            <Table
                dataSource={dataSource}
                columns={columns}
                rowKey="id"
                pagination={false as const} // Explicitly typed as false
                bordered
            />

            <div className="flex justify-end items-center my-4">
                <Buttons
                    color='success'
                    label="Save Data"
                    icon={<FaSave />}
                    onClick={() => onSave(dataSource)}
                //className="bg-green-600 text-white p-2 rounded"


                />


            </div>
        </div>
    );
};

export default DataTable;
