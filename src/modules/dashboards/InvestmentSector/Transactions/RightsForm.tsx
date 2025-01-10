import Buttons from '@components/Button';
import { Form} from 'antd';
import DatePickers from '@components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import Selects from '@components/SelectField';
import InputField from '@components/ReusableInputs/InputFieldProps';
import EnglishDatePicker from '@components/EnglishDatePicker/EnglishDatePicker';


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

    const handlerightsDataChange = (field: string, value: string | number) => {
        setrightsData((prevData) => ({
            ...prevData,
            [field]: value,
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


    const handleSelectChange = (field: string, value: string) => {
        const selectedField = field === 'shareholder' ? shareholder : company;
        const selectedOption = selectedField.find((option) => option.value === value);
        setrightsData((prevData) => ({
            ...prevData,
            [field]: selectedOption ? selectedOption.label : value,
        }));
    };



    const handleDateChange = (date: any) => {
        setrightsData((prevData) => ({
            ...prevData,
            date: date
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
                                value={rightsData.shareholder}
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
                            //label="Company"
                            rules={Rules.company}
                        >
                            <Selects
                                label="Company"
                                placeholder="Select Company"
                                value={rightsData.company}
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
                                    value={rightsData.date}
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
                               // value={rightsData.quantity}
                                onChange={(value) => handlerightsDataChange('quantity', value)}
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
                               // value={rightsData.rate}
                                onChange={(value) => handlerightsDataChange('rate', value)}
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
                               // value={rightsData.totalAmount}
                                onChange={(value) => handlerightsDataChange('totalAmount', value)}
                                placeholder="Total Amount"

                            />
                        {/* </Form.Item> */}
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