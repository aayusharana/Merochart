import React, { useState } from 'react';
import { Form } from 'antd';
import Buttons from '@components/Button';
import { FaEye } from 'react-icons/fa';
import DataTable from './DataTable';
import { Rules } from './Rules';
import Selects from '@components/SelectField';
import InputField from '@components/ReusableInputs/InputFieldProps';

// Define the type for the data
interface DataSource {
    id: number;
    symbol: string;
    buy_sell: string;
    date: string;
    quantity: number;
    rate: number;
    total_amount: number;
}

const FormBrokerSMSForm = () => {
    const [form] = Form.useForm();
    const [formData, setFormData] = useState({
        shareholder: '',
        message: '',
    });
    
    const [isTableVisible, setIsTableVisible] = useState(false);

    const [dataSource, setDataSource] = useState<DataSource[]>([
        {
            id: 1,
            symbol: 'IBM',
            buy_sell: 'BUY',
            date: '2023-07-05',
            quantity: 100,
            rate: 100,
            total_amount: 10000,
        },
        {
            id: 2,
            symbol: 'JBBL',
            buy_sell: 'SELL',
            date: '2023-09-09',
            quantity: 60,
            rate: 100,
            total_amount: 6000,
        },
    ]);
    const [shareholder, setShareholder] = useState([
        { value: '1', label: 'Shareholder A' },
        { value: '2', label: 'Shareholder B' },
    ])

    const handleAddNewOption = (newOption: any) => {
        setShareholder((prev) => [
            ...prev, { value: newOption, label: newOption }])

    }

    const handleShareholderChange = (value: string) => {
        const selectedShareholder = shareholder.find(option => option.value === value);
        setFormData((prevData) => ({
            ...prevData,
            shareholder: selectedShareholder ? selectedShareholder.label : value, // Store the label
        }));
    };

    const handleInputChange = (field: string, value: string | number) => {
        setFormData((prev) => ({ 
            ...prev, 
            [field]: value }));

        console.log("Form Data:", formData);
        };
         
    const handleToggleTable = () => {
        setIsTableVisible((prev) => !prev);
    };

    const handleSaveData = (data: DataSource[]) => {
        console.log('Saving data:', data); // For debugging
    };

    const handleInputFieldEdit = (id: number, field: string, value: string | number) => {
        setDataSource((prev) =>
            prev.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        [field]: value,
                        total_amount:
                            field === 'quantity' || field === 'rate'
                                ? (field === 'quantity' ? Number(value) : item.quantity) *
                                (field === 'rate' ? Number(value) : item.rate)
                                : item.total_amount,
                    }
                    : item
            )
        );
    };

    const handleDeleteRow = (id: number) => {
        setDataSource((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <div>
            <Form
                form={form}
                name='form_broker_sms_form'
                layout='vertical'
            // onFinish={handleSubmit}
                requiredMark={false}
            >
                <div className="flex flex-col w-full">
                    <Form.Item
                        name='shareholder'
                       // label='Shareholder'
                        className='h-[70px]'
                        rules={Rules.shareholder}>
                        <Selects
                            label='Shareholder'
                            placeholder='select shareholder'
                            value={formData.shareholder}
                            onChange={value => handleShareholderChange(value)}
                            options={shareholder}
                            onAddNewOption={handleAddNewOption}
                            showSearch={true}
                            required
                        />
                    </Form.Item>

                    {/* <Form.Item
                        className='h-[120px]'
                        name="message"
                        label="Message"
                    > */}
                        <InputField
                            label='Message'
                            name='message'
                            type="textarea"
                            placeholder="Sample Message: BNo.XX Purchased on 2023-07-05 (MKHC 50 kitta @ 227) - BAmt.11,422.10"
                            onChange={(value) => handleInputChange('message', value)}
                            //value={formData.message}
                        />
                    {/* </Form.Item> */}

                </div>
            </Form>

            <div className="flex justify-center items-center">
                <Buttons
                    color="success"
                    label={isTableVisible ? 'Hide Transaction' : 'Preview Transaction'}
                    icon={<FaEye />}
                    className="bg-green-600 text-white p-2 rounded"
                    onClick={handleToggleTable}
                />
            </div>

            {
                isTableVisible && (
                    <div className="mt-2 w-full px-2 h-[100px] overflow-y-scroll scrollbar-none">
                        <DataTable
                            scroll={{ y: 400 }}
                            dataSource={dataSource}
                            onEdit={handleInputFieldEdit}
                            onDelete={handleDeleteRow}
                            onSave={handleSaveData}
                        />
                    </div>
                )
            }
        </div>








    );
};

export default FormBrokerSMSForm;