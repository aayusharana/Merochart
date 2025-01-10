import Buttons from '@components/Button';
import { Form} from 'antd';
import DatePickers from '@components/DatePicker/DateRange';
import { useState } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';
import { Rules } from './Rules';
import Selects from '@components/SelectField';
import InputField from '@components/ReusableInputs/InputFieldProps';
import EnglishDatePicker from '@components/EnglishDatePicker/EnglishDatePicker';
import { ADToBS } from 'ad-bs-date-conversion';

const SIPForm = () => {
    const [form] = Form.useForm();
    const [sipData, setSIPData] = useState({
        shareholder: '',
        receivedDate: '',
        mutualFund: '',
        action: '',
        shareQuantity: '',
    });
    const [shareholder, setShareholder] = useState([
        { value: '1', label: 'Shareholder A' },
        { value: '2', label: 'Shareholder B' },
    ])
    const [mutualFund, setMutualFund] = useState([
        { value: 'KSLY-Kumari Sunaulo Lagani Yojana', label: 'KSLY-Kumari Sunaulo Lagani Yojana' },
        { value: 'NFCF-Nabil Flexi Cap Fund', label: 'NFCF-Nabil Flexi Cap Fund' },
        { value: 'NIBLSF-NIBL Sahabhagita Fund', label: 'NIBLSF-NIBL Sahabhagita Fund' },
        { value: 'NICADF-NIC Asia Dynamic Dept Fund', label: 'NICADF-NIC Asia Dynamic Dept Fund' },
        { value: 'NMBSBFE-NMB Saral Bachat Fund-E', label: 'NMBSBFE-NMB Saral Bachat Fund-E' },

    ])
    const [action, setAction] = useState([
        { value: 'Buy', label: 'Buy' },
        { value: 'Sell', label: 'Sell' },
        { value: 'Bonus', label: 'Bonus' },

    ])


    // Handle changes in InputField fields
    const handleSipDataChange = (field: string, value: string | number) => {
        setSIPData((prevData) => ({
            ...prevData,
            [field]: value,
        }));
    }
       

      const handleDateChange = (adDate: string) => {
                   const dayjsDate = dayjs(adDate); 
                      const formattedDate = dayjsDate.format("YYYY-MM-DD");
                  
                      const bsDate = ADToBS(formattedDate);
           
                   setSIPData((prevData) => ({
                       ...prevData,
                       receivedDate: adDate, // Update BS date
                   }));
                   console.log("BS Date:", bsDate);
               };

    const handleSelectChange = (field: string, value: string) => {
        const selectedField = field === 'shareholder' ? shareholder : field === 'mutualFund' ? mutualFund : action;
        const selectedOption = selectedField.find((option) => option.value === value);
        setSIPData((prevData) => ({
            ...prevData,
            [field]: selectedOption ? selectedOption.label : value,
        }));
    };
    

    const handleAddNewOption = (newOption: any) => {
        setShareholder((prev) => [
            ...prev, { value: newOption, label: newOption }])

    }

   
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
                requiredMark={false}
            >
                <div className='h-[400px]'>
                    <div className="grid grid-cols-3 gap-6">
                        <Form.Item
                            name='shareholder'
                           // label='Shareholder'
                            className='h-[40px]'
                            rules={Rules.shareholder}>
                            <Selects
                                label='Shareholder'
                                placeholder='select shareholder'
                                value={sipData.shareholder}
                                onChange={value => handleSelectChange('shareholder', value)}
                                options={shareholder}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                                required
                            />

                        </Form.Item>
                        <Form.Item
                            className='h-[40px]'
                            name="receivedDate"
                            //label="Received Date"
                            rules={Rules.receivedDate}
                        >
                             <EnglishDatePicker
                                    label='Remainder Date (AD)'
                                    value={sipData.receivedDate}
                                    onChange={handleDateChange}
                                    required
                                />
                        </Form.Item>
                        <Form.Item
                            className='h-[40px]'
                            name="mutualFund"
                            //label="Mutual Fund"
                            rules={Rules.mutualFund}
                        >
                            <Selects
                                label="Mutual Fund"
                                placeholder="Select Mutual Fund"
                                value={sipData.mutualFund}
                                onChange={(value) => handleSelectChange('mutualFund', value)}
                                options={mutualFund}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                                required
                            />
                        </Form.Item>
                        <Form.Item
                            name="action"
                            //label="Action"
                            rules={Rules.action}
                        >
                            <Selects
                                label="Action"  
                                placeholder="Select Action"
                                value={sipData.action}
                                onChange={(value) => handleSelectChange('action', value)}
                                options={action}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}  
                                required                              
                            />  
                        </Form.Item>
                        {/* <Form.Item
                            name="shareQuantity"
                            label="Share Quantity"
                            rules={Rules.shareQuantity}
                        > */}
                            <InputField
                            label='Share Quantity'
                                name="shareQuantity"
                                type="number"
                                //value={sipData.shareQuantity}
                                onChange={(value) => handleSipDataChange('shareQuantity', value)}
                                placeholder="Enter Quantity"

                            />
                        {/* </Form.Item> */}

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
