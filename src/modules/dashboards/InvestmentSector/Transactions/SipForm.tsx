import Buttons from '../../../../shared/components/Button';
import { Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';

const SIPForm = () => {
    const [sipData, setSIPData] = useState({
        shareholder: '',
        receivedDate: '',
        mutualFund: '',
        action: '',
        shareQuantity: '',
    });

    // Handle changes in input fields
    const handleSipDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSIPData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Handle DatePickers component changes
    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setSIPData((prevData) => ({
            ...prevData,
            receivedDate: date ? date.format('YYYY-MM-DD') : '',
        }));
    };

    // Handle Select components
    const handleSelectChange = (name: string, value: string) => {
        setSIPData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Submit the form data
    const handleSubmit = () => {
        console.log(sipData);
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
                        value={sipData.shareholder}
                        placeholder="Enter Shareholder Name"
                       
                        onChange={handleSipDataChange}
                    />
                </div>

                {/* Date Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Received Date</label>
                    <DatePickers
                        pickerType="date"
                        
                        value={sipData.receivedDate ? dayjs(sipData.receivedDate) : null}
                        onChange={handleDateChange}
                        placeholder="Select Date"
                    />
                </div>

                {/* Mutual Fund Select Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Mutual Fund</label>
                    <Select
                        value={sipData.mutualFund}
                        onChange={(value) => handleSelectChange('mutualFund', value)}
                       
                        
                    >
                        <Select.Option value="KSLY-Kumari Sunaulo Lagani Yojana">KSLY-Kumari Sunaulo Lagani Yojana</Select.Option>
                        <Select.Option value="NFCF-Nabil Flexi Cap Fund">NFCF-Nabil Flexi Cap Fund</Select.Option>
                        <Select.Option value="NIBLSF-NIBL Sahabhagita Fund">NIBLSF-NIBL Sahabhagita Fund</Select.Option>
                        <Select.Option value="NICADF-NIC Asia Dynamic Dept Fund">NICADF-NIC Asia Dynamic Dept Fund</Select.Option>
                        <Select.Option value="NMBSBFE-NMB Saral Bachat Fund-E">NMBSBFE-NMB Saral Bachat Fund-E</Select.Option>
                    </Select>
                </div>

                {/* Action Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Action</label>
                    <Select
                        value={sipData.action}
                        onChange={(value) => handleSelectChange('action', value)}
                        
                    >
                        <Select.Option value="Buy">Buy</Select.Option>
                        <Select.Option value="Sell">Sell</Select.Option>
                        <Select.Option value="Bonus">Bonus</Select.Option>
                    </Select>
                </div>

                {/* Quantity Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Share Quantity</label>
                    <Input
                        name="shareQuantity"
                        type="number"
                        value={sipData.shareQuantity}
                        onChange={handleSipDataChange}
                        placeholder="Enter Quantity"
                        
                    />
                </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end p-4 m-2">
                <Buttons
                    color="success"
                    label="Save SIP Transaction"
                    icon={<FiSave />}
                    onClick={handleSubmit}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                />
            </div>
        </div>
    );
};

export default SIPForm;
