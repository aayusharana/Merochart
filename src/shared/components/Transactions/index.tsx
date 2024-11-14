import React, { useState, useEffect } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import Buttons from '../Button';
import TransactionModel from '../TransactionModel';
import CustomTabs from '../Tabs';
import { NepaliDatePicker } from 'nepali-datepicker-reactjs';
import 'nepali-datepicker-reactjs/dist/index.css';
import dayjs from 'dayjs';
import DatePickers from '../DatePicker/DateRange';
import NepaliDate from 'nepali-date-converter'

const Transaction = () => {
    const [isAddTransactionModelOpen, setIsAddTransactionModelOpen] = useState(false);
    const [nepaliDate, setNepaliDate] = useState<string>('');
    const [englishDate, setEnglishDate] = useState<string>('');

    const handleOk = () => setIsAddTransactionModelOpen(false);
    const handleCancel = () => setIsAddTransactionModelOpen(false);

    const handleNepaliDateChange = (value: string) => {
        // const formattedDate = value ? value.format('YYYY-MM-DD') : '';
        setNepaliDate(value);
       
        // console.log("Nepali date set:", value, "English date converted:", convertedEnglishDate);
        const englishDate = NepaliDate.fromBS(value).format('YYYY-MM-DD');
        console.log(englishDate);
        setEnglishDate(englishDate)
    };

    const handleEnglishDateChange = (date: any) => {
        const formattedDate = date ? date.format('YYYY-MM-DD') : '';
        setEnglishDate(formattedDate);
    
        const englishDate = date.format('YYYY-MM-DD');
        const nDate = new NepaliDate(englishDate).toAD().format('YYYY-MM-DD') 
    
        setNepaliDate(nDate);
        console.log("Converted Nepali date:", nDate);
    };

    useEffect(() => {
        console.log("Dates updated:", { nepaliDate, englishDate });
    }, [nepaliDate, englishDate]);

    const items = [
        { key: '1', label: 'Buy', content: <div>Buy</div> },
        { key: '2', label: 'Sell', content: <div>Sell</div> },
        { key: '3', label: 'CashDividend', content: <div>CashDividend</div> },
        { key: '4', label: 'IPO', content: <div>IPO</div> },
        { key: '5', label: 'Bonus', content: <div>Bonus</div> },
        { key: '6', label: 'FPO', content: <div>FPO</div> },
        { key: '7', label: 'Mutual Funds', content: <div>Mutual Funds</div> },
        { key: '8', label: 'Rights', content: <div>Rights</div> },
        { key: '9', label: 'SMS', content: <div>SMS</div> },
    ];

    return (
        <div>
            <div className="w-full">
                <div className="flex flex-col justify-center">
                    <h2 className="flex my-4 justify-center">Please Add some stocks to get started</h2>
                    <div className="flex flex-row space-x-4 justify-center">
                        <Buttons
                            color="success"
                            label="Add Transaction"
                            icon={<PlusOutlined />}
                            variant=""
                            onClick={() => setIsAddTransactionModelOpen(true)}
                        />
                        <Buttons color="success" label="Import Portfolio" variant="" />
                    </div>
                </div>
            </div>

            <TransactionModel
                isOpen={isAddTransactionModelOpen}
                onClose={() => setIsAddTransactionModelOpen(false)}
                onSubmit={handleOk}
                onCancel={handleCancel}
            >
                <h3>Add Transaction here</h3>
                <div className="flex flex-col space-y-6 ">
                    <CustomTabs items={items} />
                    <div className="flex space-x-3">
                        <div className="flex flex-row">
                            <p>Date (B.S):</p>
                            <NepaliDatePicker
                                inputClassName="form-control"
                                value={nepaliDate}
                                onChange={handleNepaliDateChange}
                                options={{ calenderLocale: 'ne', valueLocale: 'en' }}
                            />
                        </div>

                        <div className="flex flex-row">
                            <p>Date (A.D):</p>
                            <DatePickers
                                pickerType="date"
                                size="small"
                                value={englishDate ? dayjs(englishDate) : null}
                                onChange={handleEnglishDateChange}
                                placeholder="Select Date"
                            />
                        </div>
                    </div>
                </div>
            </TransactionModel>
        </div>
    );
};

export default Transaction;
