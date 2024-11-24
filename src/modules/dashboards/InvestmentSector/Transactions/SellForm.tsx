import Buttons from '../../../../shared/components/Button'
import { FaPlus, FaSave, FaTrash } from 'react-icons/fa'
import { Input, Select } from 'antd'
import DatePickers from '../../../../shared/components/DatePicker/DateRange'
import NepaliDate from 'nepali-date';
import { useState } from 'react';
import dayjs from 'dayjs';

const SellForm = () => {
    const nepaliMonths = [
        'Baishakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
        'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'
    ];
    
    const convertToBS = (dateAD: any) => {
        const date = new Date(dateAD);
        const nepaliDate = new NepaliDate(date);
        const monthName = nepaliMonths[nepaliDate.getMonth()];
        return `${monthName} ${nepaliDate.getDate()}, ${nepaliDate.getYear()}`;
    };

    const convertToAD = (dateBS: any) => {
        const [year, month, day] = dateBS.split('-').map(Number);
        const nepaliDate = new NepaliDate(year, month - 1, day);
        const adDate = nepaliDate.toJsDate();
        return adDate.toISOString().split('T')[0];
    };

    const [sellDataList, setSellDataList] = useState([
        {
            shareholder: '',
            sellDateAD: '',
            sellDateBS: '',
            company: '',
            quantity: '',
            rate: '',
            totalAmount: '',
        }
    ]);

    const handleSellDataChange = (index: number, e: any) => {
        const { name, value } = e.target;
        setSellDataList(prevData => {
            const newData = [...prevData];
            newData[index] = { ...newData[index], [name]: value };
            return newData;
        });
    };

    const handleAddMoreSell = () => {
        setSellDataList([
            ...sellDataList,
            {
                shareholder: '',
                sellDateAD: '',
                sellDateBS: '',
                company: '',
                quantity: '',
                rate: '',
                totalAmount: '',
            }
        ]);
    };

    const handleDeleteSell = (index: number) => {
        setSellDataList(sellDataList.filter((_, i) => i !== index));
    };

    const handleSellDataSubmit = () => {
        console.log(sellDataList);
    };

    const handleEnglishDateChange = (index: number, date: any) => {
        setSellDataList(prevData => {
            const newData = [...prevData];
            newData[index].sellDateAD = date;
            newData[index].sellDateBS = convertToBS(date);
            return newData;
        });
    };

    const handleNepaliDateChange = (index: number, e: any) => {
        const date = e.target.value;
        setSellDataList(prevData => {
            const newData = [...prevData];
            newData[index].sellDateBS = date;
            newData[index].sellDateAD = convertToAD(date);
            return newData;
        });
    };
  return (
    <div className='w-full my-[4px] py-[4px] h-[400px] overflow-y-auto'>
    <div className='grid grid-cols-3 gap-2'>
    <div className="flex flex-col">
        <label className="font-medium">Shareholder</label>
       <Input
            type="text"
            // value={shareholder}
            readOnly
            placeholder='Shareholder Name'
            required
        />
    </div>
    
    <div className="flex flex-col">
        <label className="font-medium">Sell Date (AD)</label>
        <DatePickers
            pickerType="date"
            value={sellDataList[0].sellDateAD ? dayjs(sellDataList[0].sellDateAD) : null}
            onChange={(data)=>handleEnglishDateChange(0,data)}
            placeholder="Select Date"

        />
    </div>

    <div className="flex flex-col">
         <label className="font-medium">Sell Date (BS)</label>
         <Input
         name='sellDateBS'
            type="text"
            value={sellDataList[0].sellDateBS}
            onChange={(e) => handleNepaliDateChange(0, e)}
            placeholder="BS Date"
            required
        />

    </div>
    </div>
    {sellDataList.map((sellData, index) => (
            <div key={index} className="flex flex-row my-2 py-4 relative w-full">
                <div className="flex flex-col ">
                <div className="grid grid-cols-4 gap-x-2 w-[1050px]">
                <div className="flex flex-col">
                    <label className="font-bold">Company </label>
                    <Select
                        value={sellData.company}
                        onChange={value => handleSellDataChange(index, { target: { name: 'company', value } })}
                        placeholder="Select Company"
                       
                    >
                        <Select.Option value="jbbl">JBBL</Select.Option>
                        <Select.Option value="nefra">NEFRA</Select.Option>
                        <Select.Option value="hrl">HRL</Select.Option>
                        <Select.Option value="ubsl">UBSL</Select.Option>
                        <Select.Option value="nfs">NFS</Select.Option>
                    </Select>
                </div>
                <div className="flex flex-col">
                    <label className="font-medium">Quantity</label>
                    <Input
                        type="number"
                        name="quantity"
                        value={sellData.quantity}
                        onChange={e => handleSellDataChange(index, e)}
                        placeholder="Enter a quantity"
                        required
                    />
                </div>
                <div className="flex flex-col">
                    <label className="font-medium">Rate</label>
                    <Input
                        type="number"
                        name="rate"
                        value={sellData.rate}
                        onChange={e => handleSellDataChange(index, e)}
                        placeholder="Enter a rate"
    
                        required
                    />
                </div>
               
                <div className="flex flex-col">
                    <label className="font-medium">Total Amount</label>
                    <Input
                        type="text"
                        name="totalAmount"
                        readOnly
                        value={sellData.totalAmount}
                        onChange={e => handleSellDataChange(index, e)}
                        placeholder="total amount"
                    />
                </div>
                </div>
                {index > 0 && (
                    <Buttons
                    icon={<FaTrash />}
                        onClick={() => handleDeleteSell(index)}
                        className="absolute top-10 right-0 bg-transparent border-none cursor-pointer"
                    >
            
                    </Buttons>
                )}
                </div>
            </div>
        ))}
        <div className="flex justify-between items-center mt-4">
            <div className='mr-3'>
                <Buttons
                    type=""
                    label='Add more'
                    variant=""
                    icon={<FaPlus />}
                    onClick={handleAddMoreSell}
                    className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600'
                />
            </div>
            <div>
                <Buttons
                    color="success"
                    label="Save Sell Transaction"
                    variant=""
                    icon={<FaSave />}
                    onClick={handleSellDataSubmit}
                    className="bg-green-600 text-white p-2 rounded-lg shadow-lg hover:bg-green-700"
                />
            </div>
        </div>

</div>
 
  )
}

export default SellForm
