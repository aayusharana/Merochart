import Buttons from '@components/Button';
import { Form} from 'antd';
import DatePickers from '@components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import Selects from '@components/SelectField';
import InputField from '@components/ReusableInputs/InputFieldProps';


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

    const handleIpoDataChange = (field: string, value: string | number) => {
        setIPOData((prevData) => ({
            ...prevData,
            [field]: value,
        }));
    }
        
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
                <div className='h-[400px]'>
                    <div className="grid grid-cols-3 gap-6 ">
                        <Form.Item
                            name='shareholder'
                            label='Shareholder'
                            className='h-[40px]'
                            rules={Rules.shareholder}>

                            <Selects
                                label='Shareholder'
                                placeholder='select shareholder'
                                value={ipoData.shareholder}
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
                                value={ipoData.company}
                                onChange={(value) => handleCompanyChange(value)}
                                options={company}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                            />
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
                            <InputField
                            label='Quantity'
                                name="quantity"
                                type="number"
                                //value={ipoData.quantity}
                                onChange={() => handleIpoDataChange('quantity', ipoData.quantity)}
                                placeholder="Enter Quantity"

                            />
                        </Form.Item>

                        <Form.Item
                            name="rate"
                            label="Rate"
                            rules={Rules.rate}
                        >
                            <InputField
                            label='Rate'
                                name="rate"
                                type="number"
                                //value={ipoData.rate}
                                onChange={() => handleIpoDataChange('rate', ipoData.rate)}
                                placeholder="Enter Rate"

                            />
                        </Form.Item>

                        <Form.Item
                            //name="totalAmount"
                            label="Total Amount"
                            rules={Rules.totalAmount}
                        >
                            <InputField
                            label='Total Amount'
                                name="totalAmount"
                                type="number"
                                //value={ipoData.totalAmount}
                                onChange={() => handleIpoDataChange('totalAmount', ipoData.totalAmount)}
                                placeholder="Total Amount"

                            />
                        </Form.Item>
                    </div>
                </div>
                <div className="flex justify-end ">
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