import Buttons from '@components/Button';
import { Form } from 'antd';
import DatePickers from '@components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import Selects from '@components/SelectField';
import EnglishDatePicker from '@components/EnglishDatePicker/EnglishDatePicker';
import InputField from '@components/ReusableInputs/InputFieldProps';


interface ipoData {
    shareholder: string;
    company: string;
    date: string;
    quantity: string;
    rate: string;
    totalAmount: string;
}
const FPOForm = () => {
    const [form] = Form.useForm();
    const [ipoData, setIPOData] = useState<ipoData>({
        shareholder: '',
        company: '',
        date: '',
        quantity: '',
        rate: '',
        totalAmount: '',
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



    const handleIPODataChange = (field: string, value: string | number) => {
        setIPOData((prevData) => ({
            ...prevData,
            [field]: value,
        }));
    }


        useEffect(() => {
            const total = parseFloat(ipoData.quantity) * parseFloat(ipoData.rate);
            setIPOData((prevData) => ({
                ...prevData,
                totalAmount: isNaN(total) ? '' : total.toFixed(2),
            }));
        }, [ipoData.quantity, ipoData.rate]);


        const handleSelectChange = (field: string, value: string) => {
            const selectedField = field === 'shareholder' ? shareholder : company;
            const selectedOption = selectedField.find((option) => option.value === value);
            setIPOData((prevData) => ({
                ...prevData,
                [field]: selectedOption ? selectedOption.label : value,
            }));
        };
    



        const handleDateChange = (date: any) => {
            setIPOData((prevData) => ({
                ...prevData,
                date: date
            }));
        };


        const handleSubmit = () => {
            console.log(ipoData);
        };

        return (
            <div>
                <Form
                    form={form}
                    name='fpo_form'
                    layout='vertical'
                    onFinish={handleSubmit}
                    requiredMark={false}
                >
                    <div className='h-[400px]'>
                        <div className="grid grid-cols-3 gap-6">
                            <Form.Item
                                name='shareholder'
                                //label='Shareholder'
                                className='h-[40px]'
                                rules={Rules.shareholder}>

                                <Selects
                                    label='Shareholder'
                                    placeholder='select shareholder'
                                    value={ipoData.shareholder}
                                    onChange={value => handleSelectChange('shareholder', value)}
                                    options={shareholder}
                                    onAddNewOption={handleAddNewOption}
                                    showSearch={true}
                                    required
                                />
                            </Form.Item>
                            <Form.Item
                                className='h-[40px]'
                                name="company"
                              //  label="Company"
                                rules={Rules.company}
                            >
                                <Selects
                                    label="Company"
                                    placeholder="Select Company"
                                    value={ipoData.company}
                                    onChange={(value) => handleSelectChange('company', value)}
                                    options={company}
                                    onAddNewOption={handleAddNewOption}
                                    showSearch={true}
                                    required
                                />
                            </Form.Item>

                            <Form.Item
                                className='h-[40px]'
                                name="date"
                               // label="Date"
                                rules={Rules.date}
                            >
                                <EnglishDatePicker
                                    label='Remainder Date (AD)'
                                    value={ipoData.date}
                                    onChange={handleDateChange}
                                    required
                                />
                            </Form.Item>

                            {/* <Form.Item
                                name="quantity"
                                label="Quantity"
                                rules={Rules.quantity}
                            > */}
                                <InputField
                                    label='Quantity'
                                    name="quantity"
                                    type="number"
                                    //value={ipoData.quantity}
                                    onChange={(value) => handleIPODataChange('quantity', value)}
                                    placeholder="Enter Quantity"

                                />
                            {/* </Form.Item> */}

                            {/* <Form.Item
                                name="rate"
                                label="Rate"
                                rules={Rules.rate}
                            > */}
                                <InputField
                                label='Rate'
                                    name="rate"
                                    type="number"
                                    //value={ipoData.rate}
                                    onChange={(value) => handleIPODataChange('rate', value)}
                                    placeholder="Enter Rate"

                                />
                            {/* </Form.Item> */}

                            {/* <Form.Item
                                //name="totalAmount"
                                label="Total Amount"
                                rules={Rules.totalAmount}
                            > */}
                                <InputField
                                label='Total Amount'
                                    name="totalAmount"
                                    type="number"
                                    //value={ipoData.totalAmount}
                                   onChange={(value) => handleIPODataChange('totalAmount', value)}
                                    placeholder="Total Amount"

                                />
                            {/* </Form.Item> */}
                        </div>
                    </div>
                    <div className="flex justify-end ">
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