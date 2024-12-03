import Buttons from '../../../../shared/components/Button';
import { Form, Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';


interface auctionData {
    shareholder: string;
    company: string;
    date: string;
    quantity: string;
    rate: string;
    totalAmount: string;
}
const AuctionsForm  = () => {
    const [form] = Form.useForm();
    const [auctionData, setAuctionData] = useState<auctionData>({
        shareholder: '',
        company: '',
        date: '',
        quantity: '',
        rate: '',
        totalAmount: '',
    });

    const handleAuctionDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setAuctionData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    useEffect(() => {
        const total = parseFloat(auctionData.quantity) * parseFloat(auctionData.rate);
        setAuctionData((prevData) => ({
            ...prevData,
            totalAmount: isNaN(total) ? '' : total.toFixed(2),
        }));
    }, [auctionData.quantity, auctionData.rate]);


    // const handleSelectChange = (name: string, value: string) => {
    //     setAuctionData((prevData) => ({
    //         ...prevData,
    //         name: value,
    //     }));
    // };

    const handleCompanyChange = (value: string) => {
        setAuctionData((prevData) => ({
            ...prevData,
            company: value,
        }));
    };
    const handleShareholderChange = (value: string) => {
        setAuctionData((prevData) => ({
            ...prevData,
            shareholder: value,
        }));
    };


    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setAuctionData((prevData) => ({
            ...prevData,
            date: date ? date.format('YYYY-MM-DD') : '',
        }));
    };


    const handleSubmit = () => {
        console.log(auctionData);
    };

    return (
        <div>
            <Form
                form={form}
                name='auction_form'
                layout='vertical'
                onFinish={handleSubmit}
            >
                <div className='w-full my-[4px] py-[4px] h-[300px]'>
                    <div className="grid grid-cols-3 gap-6">
                        <Form.Item
                         className='h-[40px]'
                            rules={Rules.shareholder}>
                            <SelectWithCustomInput
                                value={auctionData.shareholder}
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
                                value={auctionData.company}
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
                                value={auctionData.date ? dayjs(auctionData.date) : null}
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
                                value={auctionData.quantity}
                                onChange={handleAuctionDataChange}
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
                                value={auctionData.rate}
                                onChange={handleAuctionDataChange}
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
                                value={auctionData.totalAmount}
                                readOnly
                                placeholder="Total Amount"

                            />                            
                        </Form.Item>
                    </div>
                </div>
                <div className="flex justify-end p-4 m-2">
        <Buttons
            color="success"
            label="Save Auction Transaction"
            variant=""
            htmlType='submit'
            icon={<FiSave />}
           
        />
    </div>
            </Form>
            </div>
    )
}
export default AuctionsForm 