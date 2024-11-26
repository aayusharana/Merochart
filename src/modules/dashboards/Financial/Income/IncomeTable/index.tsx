import React from "react";
import TableCompo from "@components/TableCompo";

interface IncomeTableProps {
    data: any[];
    onEdit: (record: any) => void;
    onDelete: (id: number) => void;
}

const IncomeTable: React.FC<IncomeTableProps> = ({ data, onEdit, onDelete }) => {
    
    const columns = [
        { title: 'ID', dataIndex: 'id', key: 'id' },
        { title: 'Income Title', dataIndex: 'incomeTitle', key: 'incomeTitle' },
        { title: 'Account', dataIndex: 'account', key: 'account' },
        { title: 'Catagory', dataIndex: 'catagory', key: 'catagory' },
        { title: 'Amount', dataIndex: 'amount', key: 'amount' },
        { title: 'Received (A.D)', dataIndex: 'recivedAD', key: 'recivedAD' },
        { title: 'Received (B.S)', dataIndex: 'recivedBS', key: 'recivedBS' },
        { title: 'Payment Method', dataIndex: 'paymentMethod', key: 'paymentMethod' },
        { title: 'Payer Name', dataIndex: 'payerName', key: 'payerName' },
        { title: 'Attachments', dataIndex: 'attachments', key: 'attachments' },
        {
            title: 'Actions',
            key: 'actions',
            render: (record: any) => (
                <span className="flex gap-2">
                    <button
                        onClick={() => onEdit(record)}
                        className="bg-green-400 hover:bg-green-500 text-white rounded-md p-2"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => onDelete(record.id)}
                        className="bg-red-400 hover:bg-red-200 text-white rounded-md p-2 "
                    >
                        Delete
                    </button>
                </span>
            ),
        },
    ];

    return (
        <TableCompo
            columns={columns}
            data={data}
            pagination={{ pageSize: 3 }}
        />
    );
};

export default IncomeTable;
