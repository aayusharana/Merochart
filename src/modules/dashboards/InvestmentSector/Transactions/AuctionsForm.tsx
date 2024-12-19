import Buttons from '@components/Button';
import DatePickers from '@components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import Selects from '@components/SelectField';
import { Form } from 'antd';
import InputField from '@components/ReusableInputs/InputFieldProps';


interface auctionData {
    shareholder: string;
    company: string;
    date: string;
    quantity: string;
    rate: string;
    totalAmount: string;
}
const AuctionsForm = () => {
    const [form] = Form.useForm();
    const [auctionData, setAuctionData] = useState<auctionData>({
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



    const handleAuctionDataChange = (field: string, value: string | number) => {
        setAuctionData((prevData) => ({
            ...prevData,
            [field]: value,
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
                <div className='h-[400px]'>
                    <div className="grid grid-cols-3 gap-6">
                        <Form.Item
                            name='shareholder'
                            label='Shareholder'
                            className='h-[40px]'
                            rules={Rules.shareholder}>

                            <Selects
                                name='shareholder'
                                label='Shareholder'
                                placeholder='select shareholder'
                                value={auctionData.shareholder}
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
                                name='company'
                                label="Company"
                                placeholder="Select Company"
                                value={auctionData.company}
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
                            <InputField
                                label='Quantity'
                                name="quantity"
                                type="number"
                                onChange={() => handleAuctionDataChange('quantity', auctionData.quantity)}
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
                                onChange={() => handleAuctionDataChange('rate', auctionData.rate)}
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
                                type="text"
                                onChange={() => handleAuctionDataChange('totalAmount', auctionData.totalAmount)}
                                placeholder="Total Amount"

                            />
                        </Form.Item>
                    </div>
                </div>
                <div className="flex justify-end ">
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