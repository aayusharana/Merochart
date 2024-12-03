import Buttons from '../../../../shared/components/Button';
import { Form, Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';


interface IPOData {
    shareholder: string;
    company: string;
    date: string;
    quantity: string;
    rate: string;
    totalAmount: string;
}
const IPOForm = () => {
    const [form] = Form.useForm();
    const [ipoData, setIPOData] = useState<IPOData>({
        shareholder: '',
        company: '',
        date: '',
        quantity: '',
        rate: '',
        totalAmount: '',
    });

    const handleIpoDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setIPOData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    const handleCompanyChange = (value: string) => {
        setIPOData((prevData) => ({
            ...prevData,
            company: value,
        }));
    };
    const handleShareholderChange = (value: string) => {
        setIPOData((prevData) => ({
            ...prevData,
            shareholder: value,
        }));
    };
    useEffect(() => {
        const total = parseFloat(ipoData.quantity) * parseFloat(ipoData.rate);
        setIPOData((prevData) => ({
            ...prevData,
            totalAmount: isNaN(total) ? '' : total.toFixed(2),
        }));
    }, [ipoData.quantity, ipoData.rate]);


    // const handleSelectChange = (name: string, value: string) => {
    //     setIPOData((prevData) => ({
    //         ...prevData,
    //         name: value,
    //     }));
    // };

   


    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setIPOData((prevData) => ({
            ...prevData,
            date: date ? date.format('YYYY-MM-DD') : '',
        }));
    };


    const handleSubmit = () => {
        console.log(ipoData);
    };

    return (
        <div>
            <Form
                form={form}
                name='ipo_form'
                layout='vertical'
                onFinish={handleSubmit}
            >
                <div className='w-full my-[4px] py-[4px] h-[300px]'>
                    <div className="grid grid-cols-3 gap-6 ">
                        <Form.Item
                        className='h-[40px]'
                            rules={Rules.shareholder}>
                            <SelectWithCustomInput
                                value={ipoData.shareholder}
                                onChange={value=> handleShareholderChange(value)}
                                options={["Sunita Shrestha", "John Doe"]}
                                placeholder="Select or input a shareholder"
                                name="shareholder"
                                rules={Rules.shareholder}
                            />
                        </Form.Item>
                        <Form.Item
                        className='h-[40px]'
                            name="company"
                            label="Company"
                            rules={Rules.company}
                        >
                            <Select
                                value={ipoData.company}
                                onChange={value=> handleCompanyChange(value)}
                                placeholder="Select Company"
                            >
                                <Select.Option value="jbbl">JBBL</Select.Option>
                                <Select.Option value="nefra">NEFRA</Select.Option>
                                <Select.Option value="hrl">HRL</Select.Option>
                                <Select.Option value="ubsl">UBSL</Select.Option>
                                <Select.Option value="nfs">NFS</Select.Option>
                            </Select>
                        </Form.Item>

                        <Form.Item
                        className='h-[40px]'
                            name="date"
                            label="Date"
                            rules={Rules.date}
                        >
                            <DatePickers
                                pickerType="date"
                                value={ipoData.date ? dayjs(ipoData.date) : null}
                                onChange={handleDateChange}
                                placeholder="Select Date"
                            />
                        </Form.Item>

                        <Form.Item
                        
                            name="quantity"
                            label="Quantity"
                            rules={Rules.quantity}
                        >
                            <Input
                                name="quantity"
                                type="number"
                                value={ipoData.quantity}
                                onChange={handleIpoDataChange}
                                placeholder="Enter Quantity"

                            />
                        </Form.Item>

                        <Form.Item
                            name="rate"
                            label="Rate"
                            rules={Rules.rate}
                        >
                            <Input
                                name="rate"
                                type="number"
                                value={ipoData.rate}
                                onChange={handleIpoDataChange}
                                placeholder="Enter Rate"

                            />
                        </Form.Item>

                        <Form.Item
                            //name="totalAmount"
                            label="Total Amount"
                            rules={Rules.totalAmount}
                        >
                            <Input
                                name="totalAmount"
                                type="text"
                                value={ipoData.totalAmount}
                                readOnly
                                placeholder="Total Amount"

                            />                            
                        </Form.Item>
                    </div>
                </div>
                <div className="flex justify-end p-4 m-2">
        <Buttons
            color="success"
            label="Save IPO Transaction"
            variant=""
            htmlType='submit'
            icon={<FiSave />}
           
        />
    </div>
            </Form>
            </div>
    )
}
export default IPOForm