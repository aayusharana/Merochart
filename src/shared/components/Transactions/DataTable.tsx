import React from 'react';
import { Input } from 'antd';
import Buttons from '../Button';
import { FaSave, FaTrash } from 'react-icons/fa';
import DatePickers from '../DatePicker/DateRange';
import dayjs from 'dayjs';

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
    dataSource: TableRow[];
    onEdit: (id: number, field: string, value: string | number) => void;
    onDelete: (id: number) => void;
    onSave: (data: TableRow[]) => void; // New prop for saving data
}

const DataTable: React.FC<DataTableProps> = ({ dataSource, onEdit, onDelete, onSave }) => {
    return (
        <div>
            <table className="table-auto border-collapse border border-gray-300 w-full">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border border-gray-300 px-4 py-2">S.No</th>
                        <th className="border border-gray-300 px-4 py-2">Symbol</th>
                        <th className="border border-gray-300 px-4 py-2">BUY/SELL</th>
                        <th className="border border-gray-300 px-4 py-2">Date</th>
                        <th className="border border-gray-300 px-4 py-2">Quantity</th>
                        <th className="border border-gray-300 px-4 py-2">Rate</th>
                        <th className="border border-gray-300 px-4 py-2">Total Amount</th>
                        <th className="border border-gray-300 px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {dataSource.map((item, index) => (
                        <tr key={item.id} className="bg-white even:bg-gray-100">
                            <td className="border border-gray-300 px-4 py-2 text-center">{index + 1}</td>
                            <td className="border border-gray-300 px-4 py-2 text-center">
                                <Input
                                    type="text"
                                    value={item.symbol}
                                    onChange={(e) => onEdit(item.id, 'symbol', e.target.value)}
                                    className="border-none"
                                />
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center">
                                <Input
                                    type="text"
                                    value={item.buy_sell}
                                    onChange={(e) => onEdit(item.id, 'buy_sell', e.target.value)}
                                    className="border-none"
                                />
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center">
                                <DatePickers
                                    pickerType="date"
                                    value={dayjs(item.date)} 
                                    onChange={(date) => onEdit(item.id, 'date', date?.toString() || '')}
                                />
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center">
                                <Input
                                    type="number"
                                    value={item.quantity}
                                    onChange={(e) => onEdit(item.id, 'quantity', Number(e.target.value))}
                                    className="border-none"
                                />
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center">
                                <Input
                                    type="number"
                                    value={item.rate}
                                    onChange={(e) => onEdit(item.id, 'rate', Number(e.target.value))}
                                    className="border-none"
                                />
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center">
                                {item.total_amount.toFixed(2)}
                            </td>
                            <td className="border border-gray-300 px-4 py-2 text-center">
                                <div className="flex flex-row space-x-4">
                                    <Buttons
                                        color="danger"
                                        label="Delete"
                                        icon={<FaTrash />}
                                        onClick={() => onDelete(item.id)}
                                    />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="flex justify-end items-center my-4">
                <Buttons
                    color="success"
                    label="Save Data"
                    icon={<FaSave />}
                    onClick={() => onSave(dataSource)} 
                />
            </div>
        </div>
    );
};

export default DataTable;
