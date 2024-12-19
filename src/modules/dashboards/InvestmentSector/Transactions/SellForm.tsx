import Buttons from '@components/Button'
import { FaPlus, FaSave, FaTrash } from 'react-icons/fa'
import { Form} from 'antd'
import DatePickers from '@components/DatePicker/DateRange'
import { useEffect, useState } from 'react';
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
            sellDateAD: '',
            sellDateBS: '',
            company: '',
            quantity: '',
            rate: '',
            totalAmount: '',
        }
    ]);

    const handleSellDataChange = (index: number, e: any) => {
        const { name, value } = e.target;
        setSellDataList(prevData => {
            const newData = [...prevData];
            newData[index] = { ...newData[index], [name]: value };
            return newData;
        });
    };
    useEffect(() => {
        setSellDataList((prevData) =>
            prevData.map((item) => {
                const total = parseFloat(item.quantity) * parseFloat(item.rate);
                return {
                    ...item,
                    totalAmount: isNaN(total) ? '' : total.toFixed(2),
                };
            })
        );
    }, [sellDataList]);


    const handleAddMoreSell = () => {
        setSellDataList([
            ...sellDataList,
            {
                shareholder: '',
                sellDateAD: '',
                sellDateBS: '',
                company: '',
                quantity: '',
                rate: '',
                totalAmount: '',
            }
        ]);
    };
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


    const handleDeleteSell = (index: number) => {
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
            dateReceivedAD: adDate,
            dateReceivedBS: bsDate, // Update BS date
        }));
        console.log("BS Date:", bsDate);
    };

    const handleNepaliDateChange = (bsDate: string) => {
      const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
      
        const adDate = BSToAD(convertedBSDate);
        console.log("AD Date:", adDate);
        setSellDataList((prevData) => ({
            ...prevData,
            dateReceivedBS: bsDate,
            dateReceivedAD: adDate, // Update AD date
        }));
    };
    return (
        <div>
            <Form
                form={form}
                name='sell_form'
                layout='vertical'
                onFinish={handleSellDataSubmit}
            >
                <div className='h-[400px] overflow-y-scroll scrollbar-none'>
                    <div className='grid grid-cols-3 gap-6 h-[70px]'>
                        <Form.Item
                            name='shareholder'
                            label='Shareholder'
                            rules={Rules.shareholder}>
                            <Selects
                                label='Shareholder'
                                placeholder='select shareholder'
                                value={sellDataList[0].shareholder}
                                onChange={(value) => handleSellDataChange(0, { target: { name: 'shareholder', value } })}
                                options={shareholder}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                            />
                        </Form.Item>

                        <Form.Item
                            name="sellDateAD"
                            label="Sell Date (AD)"
                            rules={Rules.sellDateAD}
                        >
                            <EnglishDatePicker
                                label='Received Date (AD)'
                                value={sellDataList[0].sellDateAD}
                                onChange={handleEnglishDateChange}

                            />
                        </Form.Item>

                        <Form.Item
                            //name="sellDateBS"
                            label="Sell Date (BS)"
                        //rules={Rules.sellDateBS}
                        >
                            < NepaliDatePicker
                                label="Received Date (BS)"
                                value={sellDataList[0].sellDateBS}
                                onChange={handleNepaliDateChange}
                            />
                        </Form.Item>
                    </div>
                    {sellDataList.map((sellData, index) => (
                        <div key={index} className="flex flex-row py-4 relative w-full">
                            <div className="flex flex-col">
                                <div className="grid grid-cols-4 gap-6 h-[70px]">
                                    <Form.Item
                                        className='h-[50px]'
                                        name={`company_${index}`}
                                        label="Company"
                                        rules={Rules.company}
                                    >

                                        <Selects
                                            label="Company"
                                            placeholder="Select Company"
                                            value={sellData.company}
                                            onChange={(value) => handleSellDataChange(index, { target: { name: 'company', value } })}
                                            options={company}
                                            onAddNewOption={handleAddNewOption}
                                            showSearch={true}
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
                                           // value={sellData.quantity}
                                            onChange={() => handleSellDataChange(index, sellData.quantity)}
                                            placeholder="Enter quantity"
                                            required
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
                                            onChange={() => handleSellDataChange(index, sellData.rate)}
                                            placeholder="Enter rate"
                                            required
                                        />
                                    </Form.Item>
                                    <Form.Item
                                        name={`totalAmount_${index}`}
                                        label="Total Amount"
                                        rules={Rules.totalAmount}
                                    >
                                        <InputField
                                        label='totalAmount'
                                            type="number"
                                            name="totalAmount"
                                            //value={sellData.totalAmount}
                                            onChange={() => handleSellDataChange(index, sellData.totalAmount)}
                                            placeholder="Enter Total Amount"
                                        />
                                    </Form.Item>
                                </div>
                                {index > 0 && (
                                    <Buttons
                                        icon={<FaTrash />}
                                        onClick={() => handleDeleteSell(index)}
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
                            type=""
                            label='Add more'
                            variant=""
                            icon={<FaPlus />}
                            onClick={handleAddMoreSell}
                            className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600'
                        />
                    </div>
                    <div>
                        <Buttons
                            color="success"
                            label="Save Sell Transaction"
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
export default SellForm
