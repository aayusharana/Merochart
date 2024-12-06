import Buttons from '../../../../shared/components/Button';
import { Form, Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';
import Selects from '../../../../shared/components/SelectField';

const SIPForm = () => {
    const [form] = Form.useForm();
    const [sipData, setSIPData] = useState({
        shareholder: '',
        receivedDate: '',
        mutualFund: '',
        action: '',
        shareQuantity: '',
    });

    // Handle changes in input fields
    const handleSipDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSIPData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setSIPData((prevData) => ({
            ...prevData,
            receivedDate: date ? date.format('YYYY-MM-DD') : '',
        }));
    };

    const handleSelectChange = (name: string, value: string) => {
        setSIPData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    const [shareholder, setShareholder] = useState([
        { value: '1', label: 'Shareholder A' },
        { value: '2', label: 'Shareholder B' },
    ])

    const handleAddNewOption = (newOption: any) => {
        setShareholder((prev) => [
            ...prev, { value: newOption, label: newOption }])

    }

    const handleShareholderChange = (value: string) => {
        setSIPData((prevData) => ({
            ...prevData,
            shareholder: value,
        }));
    };
    // Submit the form data
    const handleSubmit = () => {
        console.log(sipData);
    };

    return (
        <div>
            <Form
                form={form}
                name='sip_form'
                layout='vertical'
                onFinish={handleSubmit}
            >
                <div className='h-[400px]'>
                    <div className="grid grid-cols-3 gap-6">
                        <Form.Item
                            name='shareholder'
                            label='Shareholder'
                            className='h-[40px]'
                            rules={Rules.shareholder}>
                            <Selects
                                label='Shareholder'
                                placeholder='select shareholder'
                                value={sipData.shareholder}
                                onChange={value => handleShareholderChange(value)}
                                options={shareholder}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                            />

                        </Form.Item>
                        <Form.Item
                            className='h-[40px]'
                            name="receivedDate"
                            label="Received Date"
                            rules={Rules.receivedDate}
                        >
                            <DatePickers
                                pickerType="date"
                                value={sipData.receivedDate ? dayjs(sipData.receivedDate) : null}
                                onChange={handleDateChange}
                                placeholder="Select Date"
                            />
                        </Form.Item>
                        <Form.Item
                            className='h-[40px]'
                            name="mutualFund"
                            label="Mutual Fund"
                            rules={Rules.mutualFund}
                        >
                            <Select
                                value={sipData.mutualFund}
                                onChange={value => handleSelectChange('mutualFund', value)}
                                placeholder="Select Mutual Fund"
                            >
                                <Select.Option value="KSLY-Kumari Sunaulo Lagani Yojana">KSLY-Kumari Sunaulo Lagani Yojana</Select.Option>
                                <Select.Option value="NFCF-Nabil Flexi Cap Fund">NFCF-Nabil Flexi Cap Fund</Select.Option>
                                <Select.Option value="NIBLSF-NIBL Sahabhagita Fund">NIBLSF-NIBL Sahabhagita Fund</Select.Option>
                                <Select.Option value="NICADF-NIC Asia Dynamic Dept Fund">NICADF-NIC Asia Dynamic Dept Fund</Select.Option>
                                <Select.Option value="NMBSBFE-NMB Saral Bachat Fund-E">NMBSBFE-NMB Saral Bachat Fund-E</Select.Option>
                            </Select>
                        </Form.Item>
                        <Form.Item
                            name="action"
                            label="Action"
                            rules={Rules.action}
                        >
                            <Select
                                value={sipData.action}
                                onChange={value => handleSelectChange('action', value)}
                                placeholder="Select Action"
                            >
                                <Select.Option value="Buy">Buy</Select.Option>
                                <Select.Option value="Sell">Sell</Select.Option>
                                <Select.Option value="Bonus">Bonus</Select.Option>
                            </Select>
                        </Form.Item>
                        <Form.Item
                            name="shareQuantity"
                            label="Share Quantity"
                            rules={Rules.shareQuantity}
                        >
                            <Input
                                name="shareQuantity"
                                type="number"
                                value={sipData.shareQuantity}
                                onChange={handleSipDataChange}
                                placeholder="Enter Quantity"

                            />
                        </Form.Item>

                    </div>
                </div>
                <div className="flex justify-end ">
                    <Buttons
                        color="success"
                        label="Save SIP Transaction"
                        icon={<FiSave />}
                        htmlType='submit'
                        variant=""
                    />
                </div>
            </Form>
        </div>
    );
};

export default SIPForm;
