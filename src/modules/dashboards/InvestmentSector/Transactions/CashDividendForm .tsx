import { Form } from 'antd';
import DatePicker from '@components/DatePicker/DateRange';
import { useState } from 'react';
import dayjs from 'dayjs';
import { FaSave } from 'react-icons/fa';
import Selects from '@components/SelectField';
import InputField from '@components/ReusableInputs/InputFieldProps';
import { Rules } from './Rules';
import Buttons from '@components/Button';
import EnglishDatePicker from '@components/EnglishDatePicker/EnglishDatePicker';
import { ADToBS } from 'ad-bs-date-conversion';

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
    ]);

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
    ]);

    const handleAddNewOption = (newOption: any) => {
        setShareholder((prev) => [...prev, { value: newOption, label: newOption }]);
        setCompany((prev) => [...prev, { value: newOption, label: newOption }]);
    };

    const handleInputChange = (field: string, value: any) => {
        setCashDividendData((prevData) => ({
            ...prevData,
            [field]: value,
        }));
    };

    const handleSelectChange = (field: string, value: string) => {
        const selectedField = field === 'shareholder' ? shareholder : company;
        const selectedOption = selectedField.find((option) => option.value === value);
        setCashDividendData((prevData) => ({
            ...prevData,
            [field]: selectedOption ? selectedOption.label : value,
        }));
    };

    const handleDateChange = (adDate: string) => {
               const dayjsDate = dayjs(adDate); 
                  const formattedDate = dayjsDate.format("YYYY-MM-DD");
              
                  const bsDate = ADToBS(formattedDate);
       
               setCashDividendData((prevData) => ({
                   ...prevData,
                   dateReceivedAD: adDate, // Update BS date
               }));
               console.log("BS Date:", bsDate);
           };

    const handleSubmit = () => {
        console.log('Form Data:', cashDividendData);
    };

    return (
        <div>
            <Form
                form={form}
                name="cash_dividend_form"
                layout="vertical"
                onFinish={handleSubmit}
            >
                <div className="h-[400px]">
                    <div className="grid grid-cols-2 gap-6">
                        <Form.Item
                            name="shareholder"
                            //label="Shareholder"
                            className="h-[30px]"
                            rules={Rules.shareholder}
                        >
                            <Selects
                                label="Shareholder"
                                placeholder="select shareholder"
                                value={cashDividendData.shareholder}
                                onChange={(value) => handleSelectChange('shareholder', value)}
                                options={shareholder}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                            />
                        </Form.Item>

                        <Form.Item
                            className="h-[40px]"
                            name="company"
                           // label="Company"
                            rules={Rules.company}
                        >
                            <Selects
                                label="Company"
                                placeholder="Select Company"
                                value={cashDividendData.company}
                                onChange={(value) => handleSelectChange('company', value)}
                                options={company}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                            />
                        </Form.Item>

                        <Form.Item
                            name="receivedDate"
                            //label="Received Date"
                            rules={Rules.receivedDate}
                        >
                             <EnglishDatePicker
                             label='Received Date (AD)'
                                value={cashDividendData.receivedDate}
                                onChange={handleDateChange}
                                required

                            />
                            
                        </Form.Item>

                        {/* <Form.Item
                            name="cashDividend"
                            label="Cash Dividend (Rs.)"
                            rules={Rules.cashDividend}
                        > */}
                            <InputField
                                label="Cash Dividend (Rs.)"
                                name="cashDividend"
                                type="text" // Changed type to text since we're passing a string
                                onChange={(value) => handleInputChange('cashDividend', value)}
                                placeholder="Enter Cash Dividend Amount"
                                required
                            />
                        {/* </Form.Item> */}
                    </div>
                </div>
                <div className="flex justify-end">
                    <Buttons
                        color="success"
                        label="Save Cash Dividend"
                        variant=""
                        htmlType="submit"
                        icon={<FaSave />}
                    />
                </div>
            </Form>
        </div>
    );
};

export default CashDividendForm;
