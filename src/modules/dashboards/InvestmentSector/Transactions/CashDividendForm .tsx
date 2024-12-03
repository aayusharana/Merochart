import Buttons from '../../../../shared/components/Button';
import { Form, Input, Select } from 'antd';
import DatePicker from '../../../../shared/components/DatePicker/DateRange';
import { useState } from 'react';
import dayjs from 'dayjs';
import { FaSave } from 'react-icons/fa';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';

interface CashDividendData {
    shareholder: string;
    receivedDate: string;
    company: string;
    cashDividend: string;
}

const CashDividendForm = () => {
    const [form] = Form.useForm();
    const [cashDividendData, setCashDividendData] = useState<CashDividendData>({
        shareholder: '',
        receivedDate: '',
        company: '',
        cashDividend: '',
    });
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (!name) return;
        setCashDividendData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleCompanyChange = (value: string) => {
        setCashDividendData((prevData) => ({
            ...prevData,
            company: value,
        }));
    };
    const handleShareholderChange = (value: string) => {
        setCashDividendData((prevData) => ({
            ...prevData,
            shareholder: value,
        }));
    };

    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setCashDividendData((prevData) => ({
            ...prevData,
            receivedDate: date ? date.format('YYYY-MM-DD') : '',
        }));
    };


    const handleSubmit = () => {
        console.log('Form Data:', cashDividendData);
    }

    return (
        <div>
            <Form
                form={form}
                name='cash_dividend_form'
                layout='vertical'
                onFinish={handleSubmit}

            >
                <div className='w-full my-[4px] py-[4px] h-[300px]'>
                    <div className="grid grid-cols-2 gap-6 ">
                        <Form.Item
                        className='h-[30px]'
                            rules={Rules.shareholder}>
                            <SelectWithCustomInput
                                value={cashDividendData.shareholder}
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
                                value={cashDividendData.company}
                                onChange={value => handleCompanyChange(value)}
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
                            name="receivedDate"
                            label="Received Date"
                            rules={Rules.receivedDate}
                        >
                            <DatePicker
                                pickerType="date"
                                value={cashDividendData.receivedDate ? dayjs(cashDividendData.receivedDate) : null}
                                onChange={handleDateChange}
                                placeholder="Select Date"
                            />
                        </Form.Item>

                        <Form.Item
                            name="cashDividend"
                            label="Cash Dividend (Rs.)"
                            rules={Rules.cashDividend}
                        >
                            <Input
                                name="cashDividend"
                                type="number"
                                value={cashDividendData.cashDividend}
                                onChange={handleInputChange}
                                placeholder="Enter Cash Dividend Amount"
                                required
                            />
                        </Form.Item>
                    </div>
                </div>
                <div className="flex justify-end p-4 m-2">
                    <Buttons
                        color="success"
                        label="Save Cash Dividend"
                        variant=""
                        htmlType='submit'
                        icon={<FaSave />}

                    />
                </div>

            </Form>

        </div>
    );
};

export default CashDividendForm;
