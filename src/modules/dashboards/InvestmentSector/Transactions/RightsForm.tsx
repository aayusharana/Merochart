import Buttons from '../../../../shared/components/Button';
import { Form, Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';


interface rightsData {
    shareholder: string;
    company: string;
    date: string;
    quantity: string;
    rate: string;
    totalAmount: string;
}
const RightsForm = () => {
    const [form] = Form.useForm();
    const [rightsData, setrightsData] = useState<rightsData>({
        shareholder: '',
        company: '',
        date: '',
        quantity: '',
        rate: '',
        totalAmount: '',
    });

    const handlerightsDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setrightsData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    useEffect(() => {
        const total = parseFloat(rightsData.quantity) * parseFloat(rightsData.rate);
        setrightsData((prevData) => ({
            ...prevData,
            totalAmount: isNaN(total) ? '' : total.toFixed(2),
        }));
    }, [rightsData.quantity, rightsData.rate]);


    // const handleSelectChange = (name: string, value: string) => {
    //     setrightsData((prevData) => ({
    //         ...prevData,
    //         name: value,
    //     }));
    // };
    const handleCompanyChange = (value: string) => {
        setrightsData((prevData) => ({
            ...prevData,
            company: value,
        }));
    };
    const handleShareholderChange = (value: string) => {
        setrightsData((prevData) => ({
            ...prevData,
            shareholder: value,
        }));
    };
   


    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setrightsData((prevData) => ({
            ...prevData,
            date: date ? date.format('YYYY-MM-DD') : '',
        }));
    };


    const handleSubmit = () => {
        console.log(rightsData);
    };

    return (
        <div>
            <Form
                form={form}
                name='rights_form'
                layout='vertical'
                onFinish={handleSubmit}
            >
                <div className='w-full my-[4px] py-[4px] h-[300px]'>
                    <div className="grid grid-cols-3 gap-6">
                        <Form.Item
                         className='h-[40px]'
                            rules={Rules.shareholder}>
                            <SelectWithCustomInput
                                value={rightsData.shareholder}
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
                                value={rightsData.company}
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
                                value={rightsData.date ? dayjs(rightsData.date) : null}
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
                                value={rightsData.quantity}
                                onChange={handlerightsDataChange}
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
                                value={rightsData.rate}
                                onChange={handlerightsDataChange}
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
                                value={rightsData.totalAmount}
                                readOnly
                                placeholder="Total Amount"

                            />                            
                        </Form.Item>
                    </div>
                </div>
                <div className="flex justify-end p-4 m-2">
        <Buttons
            color="success"
            label="Save Rights Transaction"
            variant=""
            htmlType='submit'
            icon={<FiSave />}
           
        />
    </div>
            </Form>
            </div>
    )
}
export default RightsForm