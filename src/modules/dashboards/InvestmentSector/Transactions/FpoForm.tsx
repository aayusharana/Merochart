import Buttons from '../../../../shared/components/Button';
import { Form, Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';


interface fpoData {
    shareholder: string;
    company: string;
    date: string;
    quantity: string;
    rate: string;
    totalAmount: string;
}
const FPOForm = () => {
    const [form] = Form.useForm();
    const [fpoData, setFpoData] = useState<fpoData>({
        shareholder: '',
        company: '',
        date: '',
        quantity: '',
        rate: '',
        totalAmount: '',
    });

    const handleFPODataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFpoData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    

    useEffect(() => {
        const total = parseFloat(fpoData.quantity) * parseFloat(fpoData.rate);
        setFpoData((prevData) => ({
            ...prevData,
            totalAmount: isNaN(total) ? '' : total.toFixed(2),
        }));
    }, [fpoData.quantity, fpoData.rate]);


    const handleSelectChange = (name: string, value: string) => {
        setFpoData((prevData) => ({
            ...prevData,
            name: value,
        }));
    };

   


    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setFpoData((prevData) => ({
            ...prevData,
            date: date ? date.format('YYYY-MM-DD') : '',
        }));
    };


    const handleSubmit = () => {
        console.log(fpoData);
    };

    return (
        <div>
            <Form
                form={form}
                name='fpo_form'
                layout='vertical'
                onFinish={handleSubmit}
            >
                <div className='w-full my-[4px] py-[4px] h-[300px]'>
                    <div className="grid grid-cols-3 gap-6">
                        <Form.Item
                         className='h-[40px]'
                            rules={Rules.shareholder}>
                            <SelectWithCustomInput
                                value={fpoData.shareholder}
                                onChange={value=> handleSelectChange('shareholder', value)}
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
                                value={fpoData.company}
                                onChange={value=> handleSelectChange('company', value)}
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
                                value={fpoData.date ? dayjs(fpoData.date) : null}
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
                                value={fpoData.quantity}
                                onChange={handleFPODataChange}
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
                                value={fpoData.rate}
                                onChange={handleFPODataChange}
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
                                value={fpoData.totalAmount}
                                readOnly
                                placeholder="Total Amount"

                            />                            
                        </Form.Item>
                    </div>
                </div>
                <div className="flex justify-end p-4 m-2">
        <Buttons
            color="success"
            label="Save FPO Transaction"
            variant=""
            htmlType='submit'
            icon={<FiSave />}
           
        />
    </div>
            </Form>
            </div>
    )
}
export default FPOForm