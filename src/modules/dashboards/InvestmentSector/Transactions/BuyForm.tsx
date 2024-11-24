import Buttons from '../../../../shared/components/Button'
import { FaPlus, FaSave, FaTrash } from 'react-icons/fa'
import { Input, Select } from 'antd'
import DatePickers from '../../../../shared/components/DatePicker/DateRange'
import NepaliDate from 'nepali-date';
import { useState } from 'react';
import dayjs from 'dayjs';

const BuyForm = () => {
    
    const nepaliMonths = [
        'Baishakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
        'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'
    ];
    
    const convertToBS = (dateAD: any) => {
        const date = new Date(dateAD);
        const nepaliDate = new NepaliDate(date);
        const monthName = nepaliMonths[nepaliDate.getMonth()];
        return `${monthName} ${nepaliDate.getDate()}, ${nepaliDate.getYear()}`;
    };

    const convertToAD = (dateBS: any) => {
        const [year, month, day] = dateBS.split('-').map(Number);
        const nepaliDate = new NepaliDate(year, month - 1, day);
        const adDate = nepaliDate.toJsDate();
        return adDate.toISOString().split('T')[0];
    };

    const [buyDataList, setBuyDataList] = useState([
        {
            shareholder: '',
            purchaseDateAD: '',
            purchaseDateBS: '',
            company: '',
            quantity: '',
            rate: '',
            dpCharge: '',
            costPerShare: '',
            totalAmount: '',
        }
    ]);

    const handleBuyDataChange = (index: number, e: any) => {
        const { name, value } = e.target;
        setBuyDataList(prevData => {
            const newData = [...prevData];
            newData[index] = { ...newData[index], [name]: value };
            return newData;
        });
    };

    const handleAddMore = () => {
        setBuyDataList([
            ...buyDataList,
            {
                shareholder: '',
                purchaseDateAD: '',
                purchaseDateBS: '',
                company: '',
                quantity: '',
                rate: '',
                dpCharge: '',
                costPerShare: '',
                totalAmount: '',
            }
        ]);
    };

    const handleDelete = (index: number) => {
        setBuyDataList(buyDataList.filter((_, i) => i !== index));
    };

    const handleBuyDataSubmit = () => {
        console.log(buyDataList);
    };
    const handleEnglishDateChange = (index: number, date: any) => {
        setBuyDataList(prevData => {
            const newData = [...prevData];
            newData[index].purchaseDateAD = date;
            newData[index].purchaseDateBS = convertToBS(date);
            return newData;
        });
    };

    const handleNepaliDateChange = (index: number, e: any) => {
        const date = e.target.value;
        setBuyDataList(prevData => {
            const newData = [...prevData];
            newData[index].purchaseDateBS = date;
            newData[index].purchaseDateAD = convertToAD(date);
            return newData;
        });
    };
  return (
      <div className='w-full my-[4px] py-[4px] h-[400px] overflow-y-auto'>
                 <div className='grid grid-cols-3 gap-2'>
                    <div className="flex flex-col">
                        <label className="font-medium">Shareholder</label>
                       <Input
                       name='shareholder'
                            type="text"
                            // value={shareholder}
                            readOnly
                            placeholder='Shareholder Name'
                           
                            required
                        />
                    </div>
                    {/* Purchase Date (AD) */}
                    <div className="flex flex-col">
                        <label className="font-medium">Purchase Date (AD)</label>
                        <DatePickers
                            pickerType="date"
                            value={buyDataList[0].purchaseDateAD ? dayjs(buyDataList[0].purchaseDateAD) : null}
                            onChange={(data)=>handleEnglishDateChange(0,data)}
                            placeholder="Select Date"

                        />
                    </div>
                     {/* Purchase Date (BS) */}
                    <div className="flex flex-col">
                         <label className="font-medium">Purchase Date (BS)</label>
                         <Input
                         name='purchaseDateBS'
                            type="text"
                            value={buyDataList[0].purchaseDateBS}
                            onChange={(e) => handleNepaliDateChange(0, e)}
                            
                            placeholder="Enter BS Date"
                            required
                        />

                    </div>
                    </div>

                {buyDataList.map((buyData, index) => (
                    <div key={index} className="flex flex-row py-4 relative w-full">
                        <div className="flex flex-col">
                        <div className="grid grid-cols-6 gap-x-2 w-[1050px]">
                        <div className="flex flex-col">
                            <label className="font-bold">Company </label>
                            <Select
                                value={buyData.company}
                                onChange={value => handleBuyDataChange(index, { target: { name: 'company', value } })}
                                placeholder="Select Company"
                                className="w-full"
                            >
                                <Select.Option value="jbbl">JBBL</Select.Option>
                                <Select.Option value="nefra">NEFRA</Select.Option>
                                <Select.Option value="hrl">HRL</Select.Option>
                                <Select.Option value="ubsl">UBSL</Select.Option>
                                <Select.Option value="nfs">NFS</Select.Option>
                            </Select>
                        </div>
                        <div className="flex flex-col">
                            <label className="font-medium">Quantity</label>
                            <Input
                           
                                type="number"
                                name="quantity"
                                value={buyData.quantity}
                                onChange={e => handleBuyDataChange(index, e)}
                                placeholder="Enter quality"
                                required
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="font-medium">Rate</label>
                            <Input
                                type="number"
                                name="rate"
                                value={buyData.rate}
                                onChange={e => handleBuyDataChange(index, e)}
                                placeholder="Enter rate"
                                required
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="font-medium">DP Charge</label>
                            <Input
                                type="number"
                                name="dpCharge"
                                value={buyData.dpCharge}
                                onChange={e => handleBuyDataChange(index, e)}
                                placeholder="Enter DP Charge"
                                required
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="font-medium">Cost Per Share</label>
                            <Input
                                type="number"
                                name="costPerShare"
                                value={buyData.costPerShare}
                                onChange={e => handleBuyDataChange(index, e)}
                                placeholder="Enter Cost Per Share"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="font-medium">Total Amount</label>
                            <Input
                                type="text"
                                name="totalAmount"
                                value={buyData.totalAmount}
                                onChange={e => handleBuyDataChange(index, e)}
                                placeholder="Enter Total Amount"
                            />
                        </div>

                        </div>
                        {index > 0 && (
                            <Buttons
                            icon={<FaTrash />}
                                onClick={() => handleDelete(index)}
                                className="absolute top-10 right-0 bg-transparent border-none cursor-pointer"
                            >
                    
                            </Buttons>
                        )}
                        </div>
                    </div>
                ))}
                <div className="flex justify-between items-center mt-4">
                    <div className='mr-3'>
                        <Buttons
                            type=""
                            label='Add more'
                            variant=""
                            icon={<FaPlus />}
                            onClick={handleAddMore}
                            className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600'
                        />
                    </div>
                    <div>
                        <Buttons
                            color="success"
                            label="Save Buy Transaction"
                            variant=""
                            icon={<FaSave />}
                            onClick={handleBuyDataSubmit}
                            className="bg-green-600 text-white rounded-lg shadow-lg hover:bg-green-700"
                        />
                    </div>
                </div>
            </div>
 
  )
}

export default BuyForm


// import Buttons from '../Button'
// import { FaPlus, FaSave, FaTrash } from 'react-icons/fa'
// import { Input, Select } from 'antd'
// import DatePickers from '../DatePicker/DateRange'
// import NepaliDate from 'nepali-date'
// import { useState } from 'react'
// import dayjs from 'dayjs'
// import Toaster from '../Toaster' // Import Toaster component

// const BuyForm = () => {
//     const [showToaster, setShowToaster] = useState<boolean>(false)
//     const [toasterType, setToasterType] = useState<'success' | 'error'>('success')
//     const [toasterMessage, setToasterMessage] = useState<string>('')
//     const [toasterDescription, setToasterDescription] = useState<string>('')

//     const nepaliMonths = [
//         'Baishakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
//         'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'
//     ]

//     const convertToBS = (dateAD: any) => {
//         const date = new Date(dateAD)
//         const nepaliDate = new NepaliDate(date)
//         const monthName = nepaliMonths[nepaliDate.getMonth()]
//         return `${monthName} ${nepaliDate.getDate()}, ${nepaliDate.getYear()}`
//     }

//     const convertToAD = (dateBS: any) => {
//         const [year, month, day] = dateBS.split('-').map(Number)
//         const nepaliDate = new NepaliDate(year, month - 1, day)
//         const adDate = nepaliDate.toJsDate()
//         return adDate.toISOString().split('T')[0]
//     }

//     const [buyDataList, setBuyDataList] = useState([
//         {
//             shareholder: '',
//             purchaseDateAD: '',
//             purchaseDateBS: '',
//             company: '',
//             quantity: '',
//             rate: '',
//             dpCharge: '',
//             costPerShare: '',
//             totalAmount: '',
//         }
//     ])

//     const handleBuyDataChange = (index: number, e: any) => {
//         const { name, value } = e.target
//         setBuyDataList(prevData => {
//             const newData = [...prevData]
//             newData[index] = { ...newData[index], [name]: value }
//             return newData
//         })
//     }

//     const handleAddMore = () => {
//         setBuyDataList([
//             ...buyDataList,
//             {
//                 shareholder: '',
//                 purchaseDateAD: '',
//                 purchaseDateBS: '',
//                 company: '',
//                 quantity: '',
//                 rate: '',
//                 dpCharge: '',
//                 costPerShare: '',
//                 totalAmount: '',
//             }
//         ])
//     }

//     const handleDelete = (index: number) => {
//         setBuyDataList(buyDataList.filter((_, i) => i !== index))
//     }

//     const handleBuyDataSubmit = () => {
//         console.log(buyDataList)
        
//         // Check if required fields are filled
//         if (buyDataList.every(data => data.shareholder && data.company && data.quantity && data.rate)) {
//             // Show success toaster
//             setToasterType('success')
//             setToasterMessage('Success!')
//             setToasterDescription('Buy data saved successfully!')
//             setShowToaster(true)

//             // Hide toaster and reset form after delay
//             setTimeout(() => {
//                 setBuyDataList([
//                     {
//                         shareholder: '',
//                         purchaseDateAD: '',
//                         purchaseDateBS: '',
//                         company: '',
//                         quantity: '',
//                         rate: '',
//                         dpCharge: '',
//                         costPerShare: '',
//                         totalAmount: '',
//                     }
//                 ])
//                 setShowToaster(false)
//             }, 3000)
//         } else {
//             // Show error toaster
//             setToasterType('error')
//             setToasterMessage('Error!')
//             setToasterDescription('Please fill in all required fields!')
//             setShowToaster(true)

//             setTimeout(() => setShowToaster(false), 3000)
//         }
//     }

//     const handleEnglishDateChange = (index: number, date: any) => {
//         setBuyDataList(prevData => {
//             const newData = [...prevData]
//             newData[index].purchaseDateAD = date
//             newData[index].purchaseDateBS = convertToBS(date)
//             return newData
//         })
//     }

//     const handleNepaliDateChange = (index: number, e: any) => {
//         const date = e.target.value
//         setBuyDataList(prevData => {
//             const newData = [...prevData]
//             newData[index].purchaseDateBS = date
//             newData[index].purchaseDateAD = convertToAD(date)
//             return newData
//         })
//     }

//     return (
//         <div className='w-full my-[4px] py-[4px] h-[400px] overflow-y-auto'>
//             <div className='grid grid-cols-3 gap-2'>
//                 <div className="flex flex-col">
//                     <label className="font-medium">Shareholder</label>
//                     <Input
//                         name='shareholder'
//                         type="text"
//                         readOnly
//                         placeholder='Shareholder Name'
//                         required
//                     />
//                 </div>
//                 {/* Purchase Date (AD) */}
//                 <div className="flex flex-col">
//                     <label className="font-medium">Purchase Date (AD)</label>
//                     <DatePickers
//                         pickerType="date"
//                         value={buyDataList[0].purchaseDateAD ? dayjs(buyDataList[0].purchaseDateAD) : null}
//                         onChange={(data) => handleEnglishDateChange(0, data)}
//                         placeholder="Select Date"
//                     />
//                 </div>
//                 {/* Purchase Date (BS) */}
//                 <div className="flex flex-col">
//                     <label className="font-medium">Purchase Date (BS)</label>
//                     <Input
//                         name='purchaseDateBS'
//                         type="text"
//                         value={buyDataList[0].purchaseDateBS}
//                         onChange={(e) => handleNepaliDateChange(0, e)}
//                         placeholder="Enter BS Date"
//                         required
//                     />
//                 </div>
//             </div>

//             {buyDataList.map((buyData, index) => (
//                 <div key={index} className="flex flex-row py-4 relative w-full">
//                     <div className="flex flex-col">
//                         <div className="grid grid-cols-6 gap-x-2 w-[1050px]">
//                             <div className="flex flex-col">
//                                 <label className="font-bold">Company</label>
//                                 <Select
//                                     value={buyData.company}
//                                     onChange={value => handleBuyDataChange(index, { target: { name: 'company', value } })}
//                                     placeholder="Select Company"
//                                     className="w-full"
//                                 >
//                                     <Select.Option value="jbbl">JBBL</Select.Option>
//                                     <Select.Option value="nefra">NEFRA</Select.Option>
//                                     <Select.Option value="hrl">HRL</Select.Option>
//                                     <Select.Option value="ubsl">UBSL</Select.Option>
//                                     <Select.Option value="nfs">NFS</Select.Option>
//                                 </Select>
//                             </div>
//                             <div className="flex flex-col">
//                                 <label className="font-medium">Quantity</label>
//                                 <Input
//                                     type="number"
//                                     name="quantity"
//                                     value={buyData.quantity}
//                                     onChange={e => handleBuyDataChange(index, e)}
//                                     placeholder="Enter quantity"
//                                     required
//                                 />
//                             </div>
//                             <div className="flex flex-col">
//                                 <label className="font-medium">Rate</label>
//                                 <Input
//                                     type="number"
//                                     name="rate"
//                                     value={buyData.rate}
//                                     onChange={e => handleBuyDataChange(index, e)}
//                                     placeholder="Enter rate"
//                                     required
//                                 />
//                             </div>
//                             <div className="flex flex-col">
//                                 <label className="font-medium">DP Charge</label>
//                                 <Input
//                                     type="number"
//                                     name="dpCharge"
//                                     value={buyData.dpCharge}
//                                     onChange={e => handleBuyDataChange(index, e)}
//                                     placeholder="Enter DP Charge"
//                                     required
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             ))}

//             {/* Submit Button */}
//             <div className="flex justify-end p-4 m-2">
//                 <Buttons
//                     color="success"
//                     label="Save Data"
//                     icon={<FaSave />}
//                     onClick={handleBuyDataSubmit}
//                     className="bg-green-600 text-white p-2 rounded"
//                 />
//             </div>

//             {/* Toaster */}
//             {showToaster && (
//                 <Toaster
//                     text={`${toasterType === "success" ? "Success Toast" : "Error Toast"}`}
//                     type={toasterType}
//                     message={toasterMessage}
//                     description={toasterDescription}
//                     position="bottom-right"
//                 />
//             )}
//         </div>
//     )
// }

// export default BuyForm
