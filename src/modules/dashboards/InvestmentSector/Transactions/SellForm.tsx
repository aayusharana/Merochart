import Buttons from '../../../../shared/components/Button'
import { FaPlus, FaSave, FaTrash } from 'react-icons/fa'
import { Form, Input, Select } from 'antd'
import DatePickers from '../../../../shared/components/DatePicker/DateRange'
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { convertToAD, convertToBS } from '../../../../shared/components/DateConversion';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';
import Selects from '../../../../shared/components/SelectField';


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

    // const handleEnglishDateChange = (index: number, date: any) => {
    //     setSellDataList(prevData => {
    //         const newData = [...prevData];
    //         newData[index].sellDateAD = date;
    //         newData[index].sellDateBS = convertToBS(date);
    //         return newData;
    //     });
    // };

    // const handleNepaliDateChange = (index: number, e: any) => {
    //     const date = e.target.value;
    //     setSellDataList(prevData => {
    //         const newData = [...prevData];
    //         newData[index].sellDateBS = date;
    //         newData[index].sellDateAD = convertToAD(date);
    //         return newData;
    //     });
    // };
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
                            <DatePickers
                                pickerType="date"
                                value={sellDataList[0].sellDateAD ? dayjs(sellDataList[0].sellDateAD) : null}
                                //onChange={(date) => handleEnglishDateChange(0, date)}
                                placeholder="Select Date"

                            />
                        </Form.Item>

                        <Form.Item
                            //name="sellDateBS"
                            label="Sell Date (BS)"
                        //rules={Rules.sellDateBS}
                        >
                            <Input
                                name='sellDateBS'
                                type="text"
                                value={sellDataList[0].sellDateBS}
                                //onChange={(e) => handleNepaliDateChange(0, e.target.value)}
                                placeholder="Enter BS Date"
                                readOnly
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
                                        <Input
                                            type="number"
                                            name="quantity"
                                            value={sellData.quantity}
                                            onChange={e => handleSellDataChange(index, e)}
                                            placeholder="Enter quantity"
                                            required
                                        />
                                    </Form.Item>
                                    <Form.Item
                                        name={`rate_${index}`}
                                        label="Rate"
                                        rules={Rules.rate}
                                    >
                                        <Input
                                            type="number"
                                            name="rate"
                                            value={sellData.rate}
                                            onChange={e => handleSellDataChange(index, e)}
                                            placeholder="Enter rate"
                                            required
                                        />
                                    </Form.Item>
                                    <Form.Item
                                        name={`totalAmount_${index}`}
                                        label="Total Amount"
                                        rules={Rules.totalAmount}
                                    >
                                        <Input
                                            type="text"
                                            name="totalAmount"
                                            value={sellData.totalAmount}
                                            onChange={e => handleSellDataChange(index, e)}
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
