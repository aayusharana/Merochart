// import React, { useState } from 'react';
// import { Select, Input, Table } from 'antd';
// import Buttons from '../Button';
// import { FaEye } from 'react-icons/fa';
// import { FaDeleteLeft } from 'react-icons/fa6';
// import { MdDelete } from 'react-icons/md';

// const FormBrokerSMSForm = () => {
//     const [formData, setFormData] = useState({
//         shareholder: '',
//         message: '',
//     });

//     const [isTableVisible, setIsTableVisible] = useState(false); // State to manage table visibility

//     const handleSelectChange = (value: string) => {
//         setFormData((prev) => ({
//             ...prev,
//             shareholder: value,
//         }));
//     };

//     const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//         const { value } = e.target;
//         setFormData((prev) => ({
//             ...prev,
//             message: value,
//         }));
//     };

//     const dataSource = [
//         {
//             key: '1',
//             symbol: 'IBM',
//             buy_sell: 'BUY',
//             date: '2023-07-05',
//             quantity: '100',
//             rate: '100',
//             total_amount: '1000',
//         },
//         {
//             key: '2',
//             symbol: 'MSFT',
//             buy_sell: 'BUY',
//             date: '2023-07-05',
//             quantity: '100',
//             rate: '100',
//             total_amount: '1000',
//         },
//     ];

//     const columns = [
//         {
//             title: 'S.No',
//             dataIndex: 'key',
//             key: 'key',
//         },
//         {
//             title: 'Symbol',
//             dataIndex: 'symbol',
//             key: 'symbol',
//         },
//         {
//             title: 'BUY/SELL',
//             dataIndex: 'buy_sell',
//             key: 'buy_sell',
//         },
//         {
//             title: 'Date',
//             dataIndex: 'date',
//             key: 'date',
//         },
//         {
//             title: 'Quantity',
//             dataIndex: 'quantity',
//             key: 'quantity',
//         },
//         {
//             title: 'Rate',
//             dataIndex: 'rate',
//             key: 'rate',
//         },
//         {
//             title: 'Total Amount',
//             dataIndex: 'total_amount',
//             key: 'total_amount',
//         },
//         {
//             title: 'Action',
//             dataIndex: 'action',
//             key: 'action',
//             render: (text: any, record: any) => (
//                 <a href="javascript:void(0);">
//                     <Buttons
//                     label='view'
//                     variant=""
//                     icon={<FaEye/>}
//                     />
//                      <Buttons
//                     label='delete'
//                     variant=""
//                     // onClick={}
//                     icon={<MdDelete />}
//                     />
//                 </a>
//             ),
//         },
//     ];

//     const handlePreviewClick = () => {
//         setIsTableVisible(true); // Show the table when the button is clicked
//     };

//     return (
//         <div className="flex flex-col justify-start items-center w-full my-[4px] py-[4px] h-[400px] overflow-y-auto">
//             <div className="flex flex-col mb-4 w-1/2">
//                 <label className="block font-medium mb-2">Shareholder:</label>
//                 <Select
//                     placeholder="Select Share Holder"
//                     onChange={handleSelectChange}
//                     value={formData.shareholder}
//                 >
//                     <Select.Option value="Shareholder A">Shareholder A</Select.Option>
//                     <Select.Option value="Shareholder B">Shareholder B</Select.Option>
//                     <Select.Option value="Shareholder C">Shareholder C</Select.Option>
//                 </Select>
//             </div>

//             <div className="flex flex-col mb-4 w-1/2">
//                 <label className="block font-medium mb-2">Message:</label>
//                 <Input.TextArea
//                     placeholder="Sample Message: BNo.XX Purchased on 2023-07-05 (MKHC 50 kitta @ 227) - BAmt.11,422.10"
//                     rows={4}
//                     onChange={handleInputChange}
//                     value={formData.message}
//                     className="w-full"
//                 />
//             </div>

//             <div className="flex justify-center items-center">
//                 <Buttons
//                     color="success"
//                     label="Preview Transaction"
//                     icon={<FaEye />}
//                     className="bg-green-600 text-white p-2 rounded"
//                     onClick={handlePreviewClick}
//                 />
//             </div>

//             {isTableVisible && ( // Conditionally render the table
//                 <Table
//                     dataSource={dataSource}
//                     columns={columns}
//                     className="mt-4 w-full"
//                 />
//             )}
//         </div>
//     );
// };

// export default FormBrokerSMSForm;

// import React, { useState } from 'react';
// import { Select, Input } from 'antd';
// import Buttons from '../Button';
// import { FaEdit, FaEye, FaSave, FaTrash } from 'react-icons/fa';
// import DatePickers from '../DatePicker/DateRange';

// const FormBrokerSMSForm = () => {
//     const [formData, setFormData] = useState({
//         shareholder: '',
//         message: '',
//     });

//     const [isTableVisible, setIsTableVisible] = useState(false);
//     const [dataSource, setDataSource] = useState([
//         {
//             id: 1,
//             symbol: 'IBM',
//             buy_sell: 'BUY',
//             date: '2023-07-05',
//             quantity: 100,
//             rate: 100,
//             total_amount: 10000,
//         },
//         {
//             id: 2,
//             symbol: 'JBBL',
//             buy_sell: 'SELL',
//             date: '2023-09-09',
//             quantity: 60,
//             rate: 100,
//             total_amount: 6000,
//         },
//     ]);

//     const handleSelectChange = (value: string) => {
//         setFormData((prev) => ({
//             ...prev,
//             shareholder: value,
//         }));
//     };

//     const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//         const { value } = e.target;
//         setFormData((prev) => ({
//             ...prev,
//             message: value,
//         }));
//     };

//     const handlePreviewClick = () => {
//         setIsTableVisible(true);
//     };

//     const handleInputEdit = (id: number, field: string, value: string | number) => {
//         setDataSource((prev) =>
//             prev.map((item) =>
//                 item.id === id
//                     ? {
//                           ...item,
//                           [field]: value,
//                           total_amount:
//                               field === 'quantity' || field === 'rate'
//                                   ? (field === 'quantity' ? Number(value) : item.quantity) *
//                                     (field === 'rate' ? Number(value) : item.rate)
//                                   : item.total_amount,
//                       }
//                     : item
//             )
//         );
//     };

//     const handleDeleteRow = (id: number) => {
//         setDataSource((prev) => prev.filter((item) => item.id !== id));
//     };

//     return (
//         <div className="flex flex-col justify-start items-center w-full my-4 py-4 h-auto overflow-y-auto">
//             <div className="flex flex-col mb-4 w-1/2">
//                 <label className="block font-medium mb-2">Shareholder:</label>
//                 <Select
//                     placeholder="Select Share Holder"
//                     onChange={handleSelectChange}
//                     value={formData.shareholder}
//                 >
//                     <Select.Option value="Shareholder A">Shareholder A</Select.Option>
//                     <Select.Option value="Shareholder B">Shareholder B</Select.Option>
//                     <Select.Option value="Shareholder C">Shareholder C</Select.Option>
//                 </Select>
//             </div>

//             <div className="flex flex-col mb-4 w-1/2">
//                 <label className="block font-medium mb-2">Message:</label>
//                 <Input.TextArea
//                     placeholder="Sample Message: BNo.XX Purchased on 2023-07-05 (MKHC 50 kitta @ 227) - BAmt.11,422.10"
//                     rows={4}
//                     onChange={handleInputChange}
//                     value={formData.message}
//                     className="w-full"
//                 />
//             </div>

//             <div className="flex justify-center items-center">
//                 <Buttons
//                     color="success"
//                     label="Preview Transaction"
//                     icon={<FaEye />}
//                     className="bg-green-600 text-white p-2 rounded"
//                     onClick={handlePreviewClick}
//                 />
//             </div>

//             {isTableVisible && (
//                 <div className="mt-6 w-full px-6">
//                     <table className="table-auto border-collapse border border-gray-300 w-full">
//                         <thead>
//                             <tr className="bg-gray-200">
//                                 <th className="border border-gray-300 px-4 py-2">S.No</th>
//                                 <th className="border border-gray-300 px-4 py-2">Symbol</th>
//                                 <th className="border border-gray-300 px-4 py-2">BUY/SELL</th>
//                                 <th className="border border-gray-300 px-4 py-2">Date</th>
//                                 <th className="border border-gray-300 px-4 py-2">Quantity</th>
//                                 <th className="border border-gray-300 px-4 py-2">Rate</th>
//                                 <th className="border border-gray-300 px-4 py-2">Total Amount</th>
//                                 <th className="border border-gray-300 px-4 py-2">Action</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {dataSource.map((item, index) => (
//                                 <tr key={item.id} className="bg-white even:bg-gray-100">
//                                     <td className="border border-gray-300 px-4 py-2 text-center">
//                                         {index + 1}
//                                     </td>
//                                     <td className="border border-gray-300 px-4 py-2 text-center">
//                                         <Input
//                                             type="text"
//                                             value={item.symbol}
//                                             onChange={(e) =>
//                                                 handleInputEdit(item.id, 'symbol', e.target.value)
//                                             }
//                                         />
//                                     </td>
//                                     <td className="border border-gray-300 px-4 py-2 text-center">
//                                         <Input
//                                             type="text"
//                                             value={item.buy_sell}
//                                             onChange={(e) =>
//                                                 handleInputEdit(item.id, 'buy_sell', e.target.value)
//                                             }
//                                         />
//                                     </td>
//                                     <td className="border border-gray-300 px-4 py-2 text-center">
//                                         <DatePickers
//                                             pickerType="date"
//                                             placeholder="Select Date"
//                                         />
//                                     </td>
//                                     <td className="border border-gray-300 px-4 py-2 text-center">
//                                         <Input
//                                             type="number"
//                                             value={item.quantity}
//                                             onChange={(e) =>
//                                                 handleInputEdit(item.id, 'quantity', Number(e.target.value))
//                                             }
//                                         />
//                                     </td>
//                                     <td className="border border-gray-300 px-4 py-2 text-center">
//                                         <Input
//                                             type="number"
//                                             value={item.rate}
//                                             onChange={(e) =>
//                                                 handleInputEdit(item.id, 'rate', Number(e.target.value))
//                                             }
//                                         />
//                                     </td>
//                                     <td className="border border-gray-300 px-4 py-2 text-center">
//                                         {item.total_amount.toFixed(2)}
//                                     </td>
//                                     <td className="border border-gray-300 px-4 py-2 text-center">
//                                         <div className="flex flex-row space-x-4">
//                                             <Buttons
//                                                 color="success"
//                                                 label="Save"
//                                                 icon={<FaSave />}
//                                             />
//                                             <Buttons
//                                                 color="danger"
//                                                 label="Delete"
//                                                 icon={<FaTrash />}
//                                                 onClick={() => handleDeleteRow(item.id)}
//                                             />
//                                         </div>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default FormBrokerSMSForm;






// import React, { useState } from 'react';
// import { Select, Input } from 'antd';
// import Buttons from '../Button';
// import { FaEye } from 'react-icons/fa';
// import Toaster from '../Toaster'; // Make sure Toaster component is imported correctly

// const FormBrokerSMSForm = () => {
//     const [formData, setFormData] = useState({
//         shareholder: '',
//         message: '',
//     });

//     const [toasterType, setToasterType] = useState<"success" | "error">("success");
//     const [toasterMessage, setToasterMessage] = useState<string>("");
//     const [toasterDescription, setToasterDescription] = useState<string>("");

//     const handleSelectChange = (value: string) => {
//         setFormData((prev) => ({
//             ...prev,
//             shareholder: value,
//         }));
//     };

//     const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//         const { value } = e.target;
//         setFormData((prev) => ({
//             ...prev,
//             message: value,
//         }));
//     };

//     const handleSubmit = () => {
//         console.log('Form Data:', formData);

//         if (formData.shareholder && formData.message) {
//             // Show success toaster
//             setToasterType("success");
//             setToasterMessage("Transaction preview successful.");
//             setToasterDescription("Your data has been previewed successfully.");
//         } else {
//             // Show error toaster
//             setToasterType("error");
//             setToasterMessage("Error!");
//             setToasterDescription("Please fill out all fields.");
//         }
//     };

//     return (
//         <div className="flex flex-col justify-start items-center w-full my-[4px] py-[4px] h-[400px] overflow-y-auto">
//             <div className="flex flex-col mb-4 w-1/2">
//                 <label className="block font-medium mb-2 ">Shareholder: </label>
//                 <Select
//                     placeholder="Select Share Holder"
//                     onChange={handleSelectChange}
//                     value={formData.shareholder}
//                 >
//                     <Select.Option value="Shareholder A">Shareholder A</Select.Option>
//                     <Select.Option value="Shareholder B">Shareholder B</Select.Option>
//                     <Select.Option value="Shareholder C">Shareholder C</Select.Option>
//                 </Select>
//             </div>

//             <div className="flex flex-col mb-4 w-1/2">
//                 <label className="block font-medium mb-2">Message</label>
//                 <Input.TextArea
//                     placeholder="Sample Message : BNo.XX Purchased on 2023-07-05 (MKHC 50 kitta @ 227) - BAmt.11,422.10"
//                     rows={4}
//                     onChange={handleInputChange}
//                     value={formData.message}
//                     className="w-full"
//                 />
//             </div>
//             <div className='flex justify-center items-center'>
//                 <Buttons
//                     color="success"
//                     label=" Preview Transaction"
//                     icon={<FaEye />}
//                     className='bg-green-600 text-white p-2 rounded '
//                     onClick={handleSubmit}
//                 />
//             </div>

//             {/* Display Toaster notification */}
//             <Toaster
//                 text={`${toasterType === "success" ? "Success Toast" : "Error Toast"}`}
//                 type={toasterType}
//                 message={toasterMessage}
//                 description={toasterDescription}
//                 position="bottom-right"
//             />
//         </div>
//     );
// };

// export default FormBrokerSMSForm;







import React, { useState } from 'react';
import { Select, Input } from 'antd';
import Buttons from '../../../../shared/components/Button';
import { FaEye } from 'react-icons/fa';
import DataTable from './DataTable';

// Define the type for the data
interface DataSource {
    id: number;
    symbol: string;
    buy_sell: string;
    date: string;
    quantity: number;
    rate: number;
    total_amount: number;
}

const FormBrokerSMSForm = () => {
    const [formData, setFormData] = useState({
        shareholder: '',
        message: '',
    });

    const [isTableVisible, setIsTableVisible] = useState(false);

    const [dataSource, setDataSource] = useState<DataSource[]>([
        {
            id: 1,
            symbol: 'IBM',
            buy_sell: 'BUY',
            date: '2023-07-05',
            quantity: 100,
            rate: 100,
            total_amount: 10000,
        },
        {
            id: 2,
            symbol: 'JBBL',
            buy_sell: 'SELL',
            date: '2023-09-09',
            quantity: 60,
            rate: 100,
            total_amount: 6000,
        },
    ]);

    const handleSelectChange = (value: string) => {
        setFormData((prev) => ({ ...prev, shareholder: value }));
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const { value } = e.target;
        setFormData((prev) => ({ ...prev, message: value }));
    };

    const handleToggleTable = () => {
        setIsTableVisible((prev) => !prev);
    };

    const handleSaveData = (data: DataSource[]) => {
        console.log('Saving data:', data); // For debugging
    };

    const handleInputEdit = (id: number, field: string, value: string | number) => {
        setDataSource((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          [field]: value,
                          total_amount:
                              field === 'quantity' || field === 'rate'
                                  ? (field === 'quantity' ? Number(value) : item.quantity) *
                                    (field === 'rate' ? Number(value) : item.rate)
                                  : item.total_amount,
                      }
                    : item
            )
        );
    };

    const handleDeleteRow = (id: number) => {
        setDataSource((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <div className="flex flex-col justify-start items-center w-full my-4 py-4">
            <div className="flex flex-col mb-4 w-1/2">
                <label className="block font-medium mb-2">Shareholder:</label>
                <Select
                    placeholder="Select Share Holder"
                    onChange={handleSelectChange}
                    value={formData.shareholder}
                >
                    <Select.Option value="Shareholder A">Shareholder A</Select.Option>
                    <Select.Option value="Shareholder B">Shareholder B</Select.Option>
                    <Select.Option value="Shareholder C">Shareholder C</Select.Option>
                </Select>
            </div>

            <div className="flex flex-col mb-4 w-1/2">
                <label className="block font-medium mb-2">Message:</label>
                <Input.TextArea
                    placeholder="Sample Message: BNo.XX Purchased on 2023-07-05 (MKHC 50 kitta @ 227) - BAmt.11,422.10"
                    rows={4}
                    onChange={handleInputChange}
                    value={formData.message}
                    className="w-full"
                />
            </div>

            <div className="flex justify-center items-center">
                <Buttons
                    color="success"
                    label={isTableVisible ? 'Hide Transaction' : 'Preview Transaction'}
                    icon={<FaEye />}
                    className="bg-green-600 text-white p-2 rounded"
                    onClick={handleToggleTable}
                />
            </div>

            {isTableVisible && (
                <div className="mt-6 w-full px-6 ">
                    <DataTable
                        dataSource={dataSource}
                        onEdit={handleInputEdit}
                        onDelete={handleDeleteRow}
                        onSave={handleSaveData}
                    />
                </div>
            )}
        </div>
    );
};

export default FormBrokerSMSForm;