import Buttons from '../../../../shared/components/Button';
import { Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';

const FPOForm = () => {
    const [fpoData, setFPOData] = useState({
        shareholder: '',
        company: '',
        date: '',
        quantity: '',
        rate: '',
        totalAmount: '',
    });

    // Handle changes in input fields
    const handleFpoDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFPOData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Automatically calculate total amount when quantity or rate changes
    useEffect(() => {
        const total = parseFloat(fpoData.quantity) * parseFloat(fpoData.rate);
        setFPOData((prevData) => ({
            ...prevData,
            totalAmount: isNaN(total) ? '' : total.toFixed(2),
        }));
    }, [fpoData.quantity, fpoData.rate]);

    // Handle Select component changes
    const handleCompanyChange = (value: string) => {
        setFPOData((prevData) => ({
            ...prevData,
            company: value,
        }));
    };

    // Handle DatePickers component changes
    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setFPOData((prevData) => ({
            ...prevData,
            date: date ? date.format('YYYY-MM-DD') : '',
        }));
    };

    // Submit the form data
    const handleSubmit = () => {
        console.log(fpoData);
    };

    return (
        <div className="w-full my-[4px] py-[4px] h-[400px] overflow-y-auto">
            <div className="grid grid-cols-3 gap-2">
                {/* Shareholder Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Shareholder</label>
                    <Input
                        name="shareholder"
                        type="text"
                        value={fpoData.shareholder}
                        readOnly
                        placeholder="Enter Shareholder Name"
                       
                    />
                </div>

                {/* Company Select Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Company</label>
                    <Select
                        value={fpoData.company}
                        onChange={handleCompanyChange}
                        placeholder="Select Company"
                       
                    >
                        <Select.Option value="jbbl">JBBL</Select.Option>
                        <Select.Option value="nefra">NEFRA</Select.Option>
                        <Select.Option value="hrl">HRL</Select.Option>
                        <Select.Option value="ubsl">UBSL</Select.Option>
                        <Select.Option value="nfs">NFS</Select.Option>
                    </Select>
                </div>

                {/* Date Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Date</label>
                    <DatePickers
                        pickerType="date"
                       
                        value={fpoData.date ? dayjs(fpoData.date) : null}
                        onChange={handleDateChange}
                        placeholder="Select Date"
                    />
                </div>

                {/* Quantity Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Quantity</label>
                    <Input
                        name="quantity"
                        type="number"
                        value={fpoData.quantity}
                        onChange={handleFpoDataChange}
                        placeholder="Enter Quantity"
                       
                    />
                </div>

                {/* Rate Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Rate</label>
                    <Input
                        name="rate"
                        type="number"
                        value={fpoData.rate}
                        onChange={handleFpoDataChange}
                        placeholder="Enter Rate"
                       
                    />
                </div>

                {/* Total Amount Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Total Amount</label>
                    <Input
                        name="totalAmount"
                        type="text"
                        value={fpoData.totalAmount}
                        readOnly
                        placeholder="Total Amount"
                        
                    />
                </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end p-4 m-2">
                <Buttons
                    color="success"
                    label="Save FPO Transaction"
                    icon={<FiSave />}
                    onClick={handleSubmit}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                />
            </div>
        </div>
    );
};

export default FPOForm;

