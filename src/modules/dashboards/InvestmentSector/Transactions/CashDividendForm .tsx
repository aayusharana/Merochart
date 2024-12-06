import Buttons from '../../../../shared/components/Button';
import { Form, Input, Select } from 'antd';
import DatePicker from '../../../../shared/components/DatePicker/DateRange';
import { useState } from 'react';
import dayjs from 'dayjs';
import { FaSave } from 'react-icons/fa';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';
import Selects from '../../../../shared/components/SelectField';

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
                <div className='h-[400px]'>
                    <div className="grid grid-cols-2 gap-6 ">
                        <Form.Item
                            name='shareholder'
                            label='Shareholder'
                            className='h-[30px]'
                            rules={Rules.shareholder}>
                            <Selects
                                label='Shareholder'
                                placeholder='select shareholder'
                                value={cashDividendData.shareholder}
                                onChange={value => handleShareholderChange(value)}
                                options={shareholder}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                            />
                        </Form.Item>

                        <Form.Item
                            className='h-[40px]'
                            name="company"
                            label="Company"
                            rules={Rules.company}
                        >
                            <Selects
                                label="Company"
                                placeholder="Select Company"
                                value={cashDividendData.company}
                                onChange={(value) => handleCompanyChange(value)}
                                options={company}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                            />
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
                <div className="flex justify-end ">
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
