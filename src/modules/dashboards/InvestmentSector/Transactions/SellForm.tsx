// import Buttons from '@components/Button';
// import { FaPlus, FaSave, FaTrash } from 'react-icons/fa';
// import { Form } from 'antd';
// import { useEffect, useState } from 'react';
// import dayjs from 'dayjs';
// import { Rules } from './Rules';
// import Selects from '@components/SelectField';
// import { convertNepaliToEnglishDigits } from '../../../../../src/utils/dateConversion';
// import EnglishDatePicker from '@components/EnglishDatePicker/EnglishDatePicker';
// import NepaliDatePicker from '@components/NepaliDatePicker/NepaliDatePicker';
// import InputField from '@components/ReusableInputs/InputFieldProps';
// import { ADToBS, BSToAD } from 'ad-bs-date-conversion';

// const SellForm = () => {
//     const [form] = Form.useForm();
//     const [sellDataList, setSellDataList] = useState([
//         {
//             shareholder: '',
//             sellDateAD: '',
//             sellDateBS: '',
//             company: '',
//             quantity: '',
//             rate: '',
//             totalAmount: '',
//         },
//     ]);

//     const [shareholders, setShareholders] = useState([
//         { value: '1', label: 'Shareholder A' },
//         { value: '2', label: 'Shareholder B' },
//     ]);

//     const [companies, setCompanies] = useState([
//         { value: '1', label: 'JBBL' },
//         { value: '2', label: 'NEFRA' },
//         { value: '3', label: 'HRL' },
//         { value: '4', label: 'UBSL' },
//         { value: '5', label: 'NFS' },
//         { value: '6', label: 'NIBLSF' },
//         { value: '7', label: 'NICADF' },
//         { value: '8', label: 'NMBSBFE' },
//     ]);

//     const handleSellDataChange = (index: number, e: any) => {
//         const { name, value } = e.target;
//         setSellDataList(prevData => {
//             const newData = [...prevData];
//             newData[index] = { ...newData[index], [name]: value };
//             return newData;
//         });
//     };

//     useEffect(() => {
//         setSellDataList(prevData =>
//             prevData.map(item => {
//                 const total = parseFloat(item.quantity) * parseFloat(item.rate);
//                 return {
//                     ...item,
//                     totalAmount: isNaN(total) ? '' : total.toFixed(2),
//                 };
//             })
//         );
//     }, [sellDataList]);

//     const handleAddMoreSell = () => {
//         setSellDataList(prevData => [
//             ...prevData,
//             {
//                 shareholder: '',
//                 sellDateAD: '',
//                 sellDateBS: '',
//                 company: '',
//                 quantity: '',
//                 rate: '',
//                 totalAmount: '',
//             },
//         ]);
//     };

//     const handleAddNewOption = (newOption: any) => {
//         setShareholders(prev => [...prev, { value: newOption, label: newOption }]);
//         setCompanies(prev => [...prev, { value: newOption, label: newOption }]);
//     };

//     const handleDeleteSell =(index: number) => {
//         setSellDataList(prevData => prevData.filter((_, i) => i !== index));
//     };

//     const handleSellDataSubmit = () => {
//         console.log(sellDataList);
//     };

//     const handleEnglishDateChange = (adDate: string)  => {
//         const dayjsDate = dayjs(adDate);
//         const formattedDate = dayjsDate.format('YYYY-MM-DD');
//         const bsDate = ADToBS(formattedDate);

//         setSellDataList(prevData => {
//             ...prevData,
//             sellDataAD: adDate,
//             sellDatadBS: bsDate, // Update BS date
//         }));
//         console.log("BS Date:", bsDate);
//     };
//     const handleNepaliDateChange = (index:any, bsDate:any) => {
//         const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
//         const adDate = BSToAD(convertedBSDate);

//         setSellDataList(prevData => {
//             const newData = [...prevData];
//             newData[index] = {
//                 ...newData[index],
//                 sellDateBS: bsDate,
//                 sellDateAD: adDate,
//             };
//             return newData;
//         });
//     };

//     return (
//         <div>
//             <Form
//                 form={form}
//                 name="sell_form"
//                 layout="vertical"
//                 onFinish={handleSellDataSubmit}
//             >
//                 <div className="h-[400px] overflow-y-scroll scrollbar-none">
//                     {sellDataList.map((sellData, index) => (
//                         <div key={index} className="py-4">
//                             <div className="grid grid-cols-4 gap-6">
//                                 <Form.Item
//                                     name={`shareholder_${index}`}
//                                     label="Shareholder"
//                                     rules={Rules.shareholder}
//                                 >
//                                     <Selects
//                                         placeholder="Select Shareholder"
//                                         value={sellData.shareholder}
//                                         onChange={value => handleSellDataChange(index, { target: { name: 'shareholder', value } })}
//                                         options={shareholders}
//                                         onAddNewOption={handleAddNewOption}
//                                     />
//                                 </Form.Item>

//                                 <Form.Item
//                                     name={`sellDateAD_${index}`}
//                                     label="Sell Date (AD)"
//                                     rules={Rules.sellDateAD}
//                                 >
//                                     <EnglishDatePicker
//                                         value={sellData.sellDateAD}
//                                         onChange={date => handleEnglishDateChange(index, date)}
//                                     />
//                                 </Form.Item>

//                                 <Form.Item
//                                     name={`sellDateBS_${index}`}
//                                     label="Sell Date (BS)"
//                                 >
//                                     <NepaliDatePicker
//                                         value={sellData.sellDateBS}
//                                         onChange={date => handleNepaliDateChange(index, date)}
//                                     />
//                                 </Form.Item>

//                                 <Form.Item
//                                     name={`company_${index}`}
//                                     label="Company"
//                                     rules={Rules.company}
//                                 >
//                                     <Selects
//                                         placeholder="Select Company"
//                                         value={sellData.company}
//                                         onChange={value => handleSellDataChange(index, { target: { name: 'company', value } })}
//                                         options={companies}
//                                         onAddNewOption={handleAddNewOption}
//                                     />
//                                 </Form.Item>

//                                 <Form.Item
//                                     name={`quantity_${index}`}
//                                     label="Quantity"
//                                     rules={Rules.quantity}
//                                 >
//                                     <InputField
//                                         type="number"
//                                         name="quantity"
//                                         //value={sellData.quantity}
//                                         onChange={e => handleSellDataChange(index, e)}
//                                         placeholder="Enter quantity"
//                                     />
//                                 </Form.Item>

//                                 <Form.Item
//                                     name={`rate_${index}`}
//                                     label="Rate"
//                                     rules={Rules.rate}
//                                 >
//                                     <InputField
//                                         type="number"
//                                         name="rate"
//                                         value={sellData.rate}
//                                         onChange={e => handleSellDataChange(index, e)}
//                                         placeholder="Enter rate"
//                                     />
//                                 </Form.Item>

//                                 <Form.Item
//                                     name={`totalAmount_${index}`}
//                                     label="Total Amount"
//                                     rules={Rules.totalAmount}
//                                 >
//                                     <InputField
//                                         type="text"
//                                         name="totalAmount"
//                                         value={sellData.totalAmount}
//                                         readOnly
//                                         placeholder="Total Amount"
//                                     />
//                                 </Form.Item>
//                             </div>
//                             {index > 0 && (
//                                 <Buttons
//                                     icon={<FaTrash />}
//                                     onClick={() => handleDeleteSell(index)}
//                                     className="mt-2 bg-red-500 text-white px-2 py-1 rounded"
//                                 >
//                                     Delete
//                                 </Buttons>
//                             )}
//                         </div>
//                     ))}
//                 </div>

//                 <div className="flex justify-between mt-4">
//                     <Buttons
//                         label="Add More"
//                         icon={<FaPlus />}
//                         onClick={handleAddMoreSell}
//                         className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
//                     />

//                     <Buttons
//                         label="Save Sell Transaction"
//                         icon={<FaSave />}
//                         htmlType="submit"
//                         className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
//                     />
//                 </div>
//             </Form>
//         </div>
//     );
// };

// export default SellForm;



import Buttons from '@components/Button'
import { FaPlus, FaSave, FaTrash } from 'react-icons/fa'
import { Form } from 'antd'
import DatePickers from '@components/DatePicker/DateRange'
import { useState } from 'react';
import dayjs from 'dayjs';
import { Rules } from './Rules';

import Selects from '@components/SelectField';
import {convertNepaliToEnglishDigits } from '../../../../../src/utils/dateConversion';
import EnglishDatePicker from '@components/EnglishDatePicker/EnglishDatePicker';
import NepaliDatePicker from '@components/NepaliDatePicker/NepaliDatePicker';
import InputField from '@components/ReusableInputs/InputFieldProps';
import { ADToBS, BSToAD } from 'ad-bs-date-conversion';


const SellForm = () => {
    const [form] = Form.useForm();
    const [sellDataList, setSellDataList] = useState([
        {
            shareholder: '',
            sellDataAD: '',
            sellDataBS: '',
            company: '',
            quantity: '',
            rate: '',
            totalAmount: '',
        }
    ]);
    const [shareholder, setShareholder] = useState([
        { value: '1', label: 'Shareholder A' },
        { value: '2', label: 'Shareholder B' },
    ])

    const [company, setCompany] = useState([
        { value: '1', label: 'JBBL' },
        { value: '2', label: 'NEFRA' },
        { value: '3', label: 'HRL' },
        { value: '4', label: 'UBSL' },
        { value: '5', label: 'NFS' },
        { value: '6', label: 'NIBLSF' },
        { value: '7', label: 'NICADF' },
        { value: '8', label: 'NMBSBFE' },
        { value: '9', label: 'NIBLSF' },
        { value: '10', label: 'NICADF' },
    ])

    const handleAddNewOption = (newOption: any) => {
        setShareholder((prev) => [
            ...prev, { value: newOption, label: newOption }])
        setCompany((prev) => [
            ...prev, { value: newOption, label: newOption }])
    }


    const handleSellDataChange = (index: number, e: any) => {
        const { name, value } = e.target;
        setSellDataList(prevData => {
            const newData = [...prevData];
            newData[index] = { ...newData[index], [name]: value };
            return newData;
        });
    };

    const handleSelectChange = (index: number, e: any) => {
        const { name, value } = e.target;
        setSellDataList((prevData) => {
            const newData = [...prevData];
            newData[index] = { ...newData[index], [name]: value };
            return newData;
        });
    };
 

    const handleAddMore = () => {
        setSellDataList([
            ...sellDataList,
            {
            shareholder: '',
            sellDataAD: '',
            sellDataBS: '',
            company: '',
            quantity: '',
            rate: '',
            totalAmount: '',
            }
        ]);
    };

    const handleDelete = (index: number) => {
        setSellDataList(sellDataList.filter((_, i) => i !== index));
    };

    const handleSellDataSubmit = () => {
        console.log(sellDataList);
    };
    const handleEnglishDateChange = (adDate: string) => {
        const dayjsDate = dayjs(adDate); 
           const formattedDate = dayjsDate.format("YYYY-MM-DD");
       
           const bsDate = ADToBS(formattedDate);

        setSellDataList((prevData) => ({
            ...prevData,
            sellDateAD: adDate,
            sellDateBS: bsDate, // Update BS date
        }));
        console.log("BS Date:", bsDate);
    };

    const handleNepaliDateChange = (bsDate: string) => {
       const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
       
         const adDate = BSToAD(convertedBSDate);
        console.log("AD Date:", adDate);
        setSellDataList((prevData) => ({
            ...prevData,
            sellDateBS: bsDate,
            sellDateAD: adDate, // Update AD date
        }));
    };

 

    return (
        <div>
            <Form
                form={form}
                name='buy_form'
                layout='vertical'
                onFinish={handleSellDataSubmit}
                requiredMark={false}
            >
                <div className='h-[400px] overflow-y-scroll scrollbar-none '>
                    <div className='grid grid-cols-3 gap-6 h-[70px] '>
                        <Form.Item
                            name='shareholder'
                            //label='Shareholder'
                            rules={Rules.shareholder}
                        >
                            <Selects
                                label='Shareholder'
                                placeholder='select shareholder'
                                value={sellDataList[0].shareholder}
                                onChange={(value) => handleSelectChange(0, { target: { name: 'shareholder', value } })}
                                options={shareholder}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                                required
                            />
                        </Form.Item>

                        <Form.Item
                            name="sellDataAD"
                            //label="Purchase Date (AD)"
                            rules={Rules.sellDateAD}
                        >
                            <EnglishDatePicker
                                label='Received Date (AD)'
                                value={sellDataList[0].sellDataAD}
                                onChange={handleEnglishDateChange}
                                required

                            />
                        </Form.Item>

                        <Form.Item
                            //label="Purchase Date (BS)"
                        //rules={Rules.sellDataBS}
                        >
                            < NepaliDatePicker
                                label="Received Date (BS)"
                                value={sellDataList[0].sellDataBS}
                                onChange={handleNepaliDateChange}
                            />
                        </Form.Item>
                    </div>


                    {sellDataList.map((buyData, index) => (
                        <div key={index} className="flex flex-row py-4 relative w-full">
                            <div className="flex flex-col">
                                <div className="grid grid-cols-4 gap-6 h-[70px]">
                                    <Form.Item

                                        name={`company_${index}`}
                                       // label="Company"
                                        rules={Rules.company}
                                    >
                                        <Selects
                                            label="Company"
                                            placeholder="Select Company"
                                            value={buyData.company}
                                            onChange={(value) => handleSelectChange(index, { target: { name: 'company', value } })}
                                            options={company}
                                            onAddNewOption={handleAddNewOption}
                                            showSearch={true}
                                            required
                                        />
                                    </Form.Item>
                                    {/* <Form.Item
                                        name={`quantity_${index}`}
                                        label="Quantity"
                                        rules={Rules.quantity}
                                    > */}
                                        <InputField
                                        label='quantity'
                                            type="number"
                                            name="quantity"
                                            //value={buyData.quantity}
                                            onChange={(value) => handleSellDataChange(index, value)}
                                            placeholder="Enter quality"
                                            required
                                        />
                                    {/* </Form.Item> */}
                                    {/* <Form.Item
                                        name={`rate_${index}`}
                                        label="Rate"
                                        rules={Rules.rate}
                                    > */}
                                        <InputField
                                            label='Rate'
                                            type="number"
                                            name="rate"
                                            onChange={(value) => handleSellDataChange(index,value)}
                                            placeholder="Enter rate"
                                            required
                                        />
                                    {/* </Form.Item> */}
                                    {/* <Form.Item
                                        name={`totalAmount_${index}`}
                                        label="Total Amount"
                                        rules={Rules.totalAmount}
                                    > */}
                                        <InputField
                                            label='totalAmount'
                                            type="number"
                                            name="totalAmount"
                                            //value={buyData.totalAmount}
                                            onChange={(value) => handleSellDataChange(index,value)}
                                            placeholder="Enter Total Amount"
                                        />
                                    {/* </Form.Item> */}
                                </div>
                                {index > 0 && (
                                    <Buttons
                                        icon={<FaTrash />}
                                        onClick={() => handleDelete(index)}
                                        className="absolute top-4 right-0 bg-transparent border-none cursor-pointer"
                                    >

                                    </Buttons>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between items-center ">
                    <div className='mr-3'>
                        <Buttons
                            color="primary"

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
                            color="primary"
                            label="Save Buy Transaction"
                            variant=""
                            icon={<FaSave />}
                            htmlType='submit'

                        />

                    </div>
                </div>

            </Form>




{/* <Form
                form={form}
                name="sell_form"
                layout="vertical"
                onFinish={handleSellDataSubmit}
            >
                <div className="h-[400px] overflow-y-scroll scrollbar-none">
                    {sellDataList.map((sellData, index) => (
                        <div key={index} className="py-4">
                            <div className="grid grid-cols-3 gap-6">
                                <Form.Item
                                    name={`shareholder_${index}`}
                                    label="Shareholder"
                                    rules={Rules.shareholder}
                                >
                                    <Selects
                                        placeholder="Select Shareholder"
                                        value={sellData.shareholder}
                                        onChange={value => handleSellDataChange(index, { target: { name: 'shareholder', value } })}
                                        options={shareholder}
                                        onAddNewOption={handleAddNewOption}
                                    />
                                </Form.Item>

                                <Form.Item
                                    name={`sellDateAD_${index}`}
                                    label="Sell Date (AD)"
                                    rules={Rules.sellDateAD}
                                >
                                    <EnglishDatePicker
                                        value={sellDataList[0].sellDataAD}
                                        onChange={handleEnglishDateChange}

                                    />
                                </Form.Item>

                                <Form.Item
                                    name={`sellDateBS_${index}`}
                                    label="Sell Date (BS)"
                                >
                                    <NepaliDatePicker
                                        value={sellDataList[0].sellDataBS}
                                        onChange={handleNepaliDateChange}
                                    />
                                </Form.Item>

                                <Form.Item
                                    name={`company_${index}`}
                                    label="Company"
                                    rules={Rules.company}
                                >
                                    <Selects
                                        placeholder="Select Company"
                                        value={sellData.company}
                                        onChange={value => handleSellDataChange(index, { target: { name: 'company', value } })}
                                        options={company}
                                        onAddNewOption={handleAddNewOption}
                                    />
                                </Form.Item>

                                <Form.Item
                                    name={`quantity_${index}`}
                                    label="Quantity"
                                    rules={Rules.quantity}
                                >
                                    <InputField
                                    label='quantity'
                                        type="number"
                                        name="quantity"
                                        //value={sellData.quantity}
                                        onChange={e => handleSellDataChange(index, e)}
                                        placeholder="Enter quantity"
                                    />
                                </Form.Item>

                                <Form.Item
                                    name={`rate_${index}`}
                                    label="Rate"
                                    rules={Rules.rate}
                                >
                                    <InputField
                                    label='Rate'
                                        type="number"
                                        name="rate"
                                        //value={sellData.rate}
                                        onChange={()=> handleSellDataChange(index, sellData.rate)}
                                        placeholder="Enter rate"
                                    />
                                </Form.Item>

                                <Form.Item
                                    name={`totalAmount_${index}`}
                                    label="Total Amount"
                                    rules={Rules.totalAmount}
                                >
                                    <InputField
                                    label='totalAmount'
                                        type="text"
                                        name="totalAmount"
                                       onChange={() => handleSellDataChange(index, sellData.totalAmount)}
                                        placeholder="Total Amount"
                                    />
                                </Form.Item>
                            </div>
                            {index > 0 && (
                                <Buttons
                                    icon={<FaTrash />}
                                    onClick={() => handleDelete(index)}
                                   className="absolute top-4 right-0 bg-transparent border-none cursor-pointer"
                                >
                                </Buttons>
                            )}
                        </div>
                    ))}
                </div>

                <div className="flex justify-between mt-4">
                    <Buttons
                        label="Add More"
                        color='primary'
                        icon={<FaPlus />}
                        onClick={handleAddMore}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    />

                    <Buttons
                        label="Save Sell Transaction"
                        icon={<FaSave />}
                        htmlType="submit"
                        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    />
                </div>
            </Form> */}
        </div>

    )
}
export default SellForm



