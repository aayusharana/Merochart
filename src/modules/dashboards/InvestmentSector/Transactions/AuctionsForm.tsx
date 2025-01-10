import Buttons from '@components/Button';
import DatePickers from '@components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import Selects from '@components/SelectField';
import { Form } from 'antd';
import InputField from '@components/ReusableInputs/InputFieldProps';
import EnglishDatePicker from '@components/EnglishDatePicker/EnglishDatePicker';
import { ADToBS } from 'ad-bs-date-conversion';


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

    const handleSelectChange = (field: string, value: string) => {
        const selectedField = field === 'shareholder' ? shareholder : company;
        const selectedOption = selectedField.find((option) => option.value === value);
        setAuctionData((prevData) => ({
            ...prevData,
            [field]: selectedOption ? selectedOption.label : value,
        }));
    };



     const handleEnglishDateChange = (adDate: string) => {
           const dayjsDate = dayjs(adDate); 
              const formattedDate = dayjsDate.format("YYYY-MM-DD");
          
              const bsDate = ADToBS(formattedDate);
   
           setAuctionData((prevData) => ({
               ...prevData,
               dateReceivedAD: adDate, // Update BS date
           }));
           console.log("BS Date:", bsDate);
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
                                name='shareholder'
                                label='Shareholder'
                                placeholder='select shareholder'
                                value={auctionData.shareholder}
                                onChange={value => handleSelectChange('shareholder', value)}
                                options={shareholder}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                            />
                        </Form.Item>
                        <Form.Item
                            className='h-[40px]'
                            name="company"
                            //label="Company"
                            rules={Rules.company}
                        >
                            <Selects
                                name='company'
                                label="Company"
                                placeholder="Select Company"
                                value={auctionData.company}
                                onChange={(value) => handleSelectChange('company', value)}
                                options={company}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                            />
                        </Form.Item>

                        <Form.Item
                            className='h-[40px]'
                            name="date"
                            //label="Date"
                            rules={Rules.date}
                        >
                            <EnglishDatePicker
                                label='Received Date (AD)'
                                value={auctionData.date}
                                onChange={handleEnglishDateChange}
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
                                onChange={(value) => handleAuctionDataChange('quantity', value)}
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
                                onChange={(value) => handleAuctionDataChange('rate', value)}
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
                                type="text"
                                onChange={() => handleAuctionDataChange('totalAmount', auctionData.totalAmount)}
                                placeholder="Total Amount"

                            />
                        {/* </Form.Item> */}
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