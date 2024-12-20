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


const BuyForm = () => {
    const [form] = Form.useForm();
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


    const handleBuyDataChange = (index: number, e: any) => {
        const { name, value } = e.target;
        setBuyDataList(prevData => {
            const newData = [...prevData];
            newData[index] = { ...newData[index], [name]: value };
            return newData;
        });
    };

    const handleSelectChange = (index: number, e: any) => {
        const { name, value } = e.target;
        setBuyDataList((prevData) => {
            const newData = [...prevData];
            newData[index] = { ...newData[index], [name]: value };
            return newData;
        });
    };
    // const handleInputFieldChange = (e: React.ChangeEvent<HTMLInputFieldElement>) => {
    //     const { name, value } = e.target;
    //     if (!name) return;
    //     setBuyDataList((prevData) => ({
    //         ...prevData,
    //         [name]: value,
    //     }));
    // };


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
    const handleEnglishDateChange = (adDate: string) => {
        const dayjsDate = dayjs(adDate); 
           const formattedDate = dayjsDate.format("YYYY-MM-DD");
       
           const bsDate = ADToBS(formattedDate);

        setBuyDataList((prevData) => ({
            ...prevData,
            purchaseDateAD: adDate,
            purchaseDateBS: bsDate, // Update BS date
        }));
        console.log("BS Date:", bsDate);
    };

    const handleNepaliDateChange = (bsDate: string) => {
       const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
       
         const adDate = BSToAD(convertedBSDate);
        console.log("AD Date:", adDate);
        setBuyDataList((prevData) => ({
            ...prevData,
            purchaseDateBS: bsDate,
            purchaseDateAD: adDate, // Update AD date
        }));
    };

    // const handleSelectChange = (name: string, value: string) => {
    //     setBuyDataList((prevData) => ({
    //       ...prevData,
    //       name: value,
    //     }));
    //   };

    return (
        <div>
            <Form
                form={form}
                name='buy_form'
                layout='vertical'
                onFinish={handleBuyDataSubmit}
                requiredMark={false}
            >
                <div className='h-[400px] overflow-y-scroll scrollbar-none '>
                    <div className='grid grid-cols-3 gap-6 h-[70px] '>
                        <Form.Item
                            name='shareholder'
                           // label='Shareholder'
                            rules={Rules.shareholder}
                        >
                            <Selects
                                label='Shareholder'
                                placeholder='select shareholder'
                                value={buyDataList[0].shareholder}
                                onChange={(value) => handleSelectChange(0, { target: { name: 'shareholder', value } })}
                                options={shareholder}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                                required
                            />
                        </Form.Item>

                        <Form.Item
                            name="purchaseDateAD"
                            //label="Purchase Date (AD)"
                            rules={Rules.purchaseDateAD}
                        >
                            <EnglishDatePicker
                                label='Received Date (AD)'
                                value={buyDataList[0]?.purchaseDateAD}
                                onChange={handleEnglishDateChange}
                                required

                            />
                        </Form.Item>

                        <Form.Item
                           // label="Purchase Date (BS)"
                        //rules={Rules.purchaseDateBS}
                        >
                            < NepaliDatePicker
                                label="Received Date (BS)"
                                value={buyDataList[0]?.purchaseDateBS}
                                //onChange={(e) => handleNepaliDateChange(0, e)
                                onChange={handleNepaliDateChange}

                                
                            />
                        </Form.Item>
                    </div>


                    {buyDataList.map((buyData, index) => (
                        <div key={index} className="flex flex-row py-4 relative w-full">
                            <div className="flex flex-col">
                                <div className="grid grid-cols-6 gap-6 h-[70px]">
                                    <Form.Item

                                        name={`company_${index}`}
                                        //label="Company"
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
                                            onChange={(value) => handleBuyDataChange(index, value)}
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
                                            onChange={(value) => handleBuyDataChange(index,value)}
                                            placeholder="Enter rate"
                                            required
                                        />
                                    {/* </Form.Item> */}
                                    {/* <Form.Item
                                        name={`dpCharge_${index}`}
                                        label="DP Charge"
                                        rules={Rules.dpCharge}
                                    > */}
                                        <InputField
                                            label='dpCharge'
                                            type="number"
                                            name="dpCharge"
                                            onChange={() => handleBuyDataChange(index, buyData.dpCharge)}
                                            placeholder="Enter DP Charge"
                                            required
                                        />
                                    {/* </Form.Item> */}
                                    {/* <Form.Item
                                        name={`costPerShare_${index}`}
                                        label="Cost Per Share"
                                        rules={Rules.costPerShare}
                                    > */}
                                        <InputField
                                            label='costPerShare'
                                            type="number"
                                            name="costPerShare"
                                            //value={buyData.costPerShare}
                                            onChange={(value) => handleBuyDataChange(index, value)}
                                            placeholder="Enter Cost Per Share"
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
                                            onChange={(value) => handleBuyDataChange(index, value)}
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
        </div>

    )
}
export default BuyForm



