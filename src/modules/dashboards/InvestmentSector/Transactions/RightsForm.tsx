import Buttons from '../../../../shared/components/Button';
import { Form, Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';
import Selects from '../../../../shared/components/SelectField';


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
                                value={rightsData.shareholder}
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
                                value={rightsData.company}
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
                <div className="flex justify-end ">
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