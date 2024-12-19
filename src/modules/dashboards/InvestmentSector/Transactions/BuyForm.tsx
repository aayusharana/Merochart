import Buttons from '../../../../shared/components/Button'
import { FaPlus, FaSave, FaTrash } from 'react-icons/fa'
import { Form, Input} from 'antd'
import DatePickers from '../../../../shared/components/DatePicker/DateRange'
import { useState } from 'react';
import dayjs from 'dayjs';
import { convertToAD, convertToBS } from '../../../../shared/components/DateConversion';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';
import Selects from '../../../../shared/components/SelectField';


const BuyForm = () => {
    const [form] = Form.useForm();
    const [buyDataList, setBuyDataList] = useState([
        {
            shareholder: '',
            purchaseDateAD: '',
            purchaseDateBS: '',
            company: '',
            quantity: '',
            rate: '',
            dpCharge: '',
            costPerShare: '',
            totalAmount: '',
        }
    ]);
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


    const handleBuyDataChange = (index: number, e: any) => {
        const { name, value } = e.target;
        setBuyDataList(prevData => {
            const newData = [...prevData];
            newData[index] = { ...newData[index], [name]: value };
            return newData;
        });
    };

    const handleSelectChange = (index: number, e: any) => {
        const { name, value } = e.target;
        setBuyDataList((prevData) => {
            const newData = [...prevData];
            newData[index] = { ...newData[index], [name]: value };
            return newData;
        });
    };
    // const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const { name, value } = e.target;
    //     if (!name) return;
    //     setBuyDataList((prevData) => ({
    //         ...prevData,
    //         [name]: value,
    //     }));
    // };


    const handleAddMore = () => {
        setBuyDataList([
            ...buyDataList,
            {
                shareholder: '',
                purchaseDateAD: '',
                purchaseDateBS: '',
                company: '',
                quantity: '',
                rate: '',
                dpCharge: '',
                costPerShare: '',
                totalAmount: '',
            }
        ]);
    };

    const handleDelete = (index: number) => {
        setBuyDataList(buyDataList.filter((_, i) => i !== index));
    };

    const handleBuyDataSubmit = () => {
        console.log(buyDataList);
    };
    // const handleEnglishDateChange = (index: number, date: any) => {
    //     setBuyDataList(prevData => {
    //         const newData = [...prevData];
    //         newData[index] = {
    //             ...newData[index],
    //             purchaseDateAD: date,
    //             purchaseDateBS: convertToBS(date),
    //         };
    //         // newData[index].purchaseDateAD = date;
    //         // newData[index].purchaseDateBS = convertToBS(date);
    //         return newData;
    //     });
    // };

    // const handleNepaliDateChange = (index: number, e: any) => {
    //     const date = e.target.value;
    //     setBuyDataList(prevData => {
    //         const newData = [...prevData];
    //         newData[index] = {
    //             ...newData[index],
    //             purchaseDateBS: date,
    //             purchaseDateAD: convertToAD(date),
    //         };
    //         // newData[index].purchaseDateBS = date;
    //         // newData[index].purchaseDateAD = convertToAD(date);
    //         return newData;
    //     });
    // };

    // const handleSelectChange = (name: string, value: string) => {
    //     setBuyDataList((prevData) => ({
    //       ...prevData,
    //       name: value,
    //     }));
    //   };

    return (
        <div>
            <Form
                form={form}
                name='buy_form'
                layout='vertical'
                onFinish={handleBuyDataSubmit}
            >
                <div className='h-[400px] overflow-y-scroll scrollbar-none '>
                    <div className='grid grid-cols-3 gap-6 h-[70px] '>
                        <Form.Item
                            name='shareholder'
                            label='Shareholder'
                            rules={Rules.shareholder}
                        >
                            <Selects
                                label='Shareholder'
                                placeholder='select shareholder'
                                value={buyDataList[0].shareholder}
                                onChange={(value) => handleSelectChange(0, { target: { name: 'shareholder', value } })}
                                options={shareholder}
                                onAddNewOption={handleAddNewOption}
                                showSearch={true}
                            />
                        </Form.Item>

                        <Form.Item
                            name="purchaseDateAD"
                            label="Purchase Date (AD)"
                            rules={Rules.purchaseDateAD}
                        >
                            <DatePickers
                                pickerType="date"
                                value={buyDataList[0].purchaseDateAD ? dayjs(buyDataList[0].purchaseDateAD) : null}
                                //onChange={(data) => handleEnglishDateChange(0, data)}
                                placeholder="Select Date"

                            />
                        </Form.Item>

                        <Form.Item
                            label="Purchase Date (BS)"
                        //rules={Rules.purchaseDateBS}
                        >
                            <Input
                                name='purchaseDateBS'
                                type="text"
                                value={buyDataList[0].purchaseDateBS}
                                //onChange={(e) => handleNepaliDateChange(0, e)}
                                placeholder="Enter BS Date"
                                readOnly
                            />
                        </Form.Item>
                    </div>


                    {buyDataList.map((buyData, index) => (
                        <div key={index} className="flex flex-row py-4 relative w-full">
                            <div className="flex flex-col">
                                <div className="grid grid-cols-6 gap-6 h-[70px]">
                                    <Form.Item

                                        name={`company_${index}`}
                                        label="Company"
                                        rules={Rules.company}
                                    >
                                        <Selects
                                            label="Company"
                                            placeholder="Select Company"
                                            value={buyData.company}
                                            onChange={(value) => handleSelectChange(index, { target: { name: 'company', value } })}
                                            options={company}
                                            onAddNewOption={handleAddNewOption}
                                            showSearch={true}
                                        />
                                    </Form.Item>
                                    <Form.Item
                                        name={`quantity_${index}`}
                                        label="Quantity"
                                        rules={Rules.quantity}
                                    >
                                        <Input
                                            type="number"
                                            name="quantity"
                                            value={buyData.quantity}
                                            onChange={e => handleBuyDataChange(index, e)}
                                            placeholder="Enter quality"
                                            required
                                        />
                                    </Form.Item>
                                    <Form.Item
                                        name={`rate_${index}`}
                                        label="Rate"
                                        rules={Rules.rate}
                                    >
                                        <Input
                                            type="number"
                                            name="rate"
                                            value={buyData.rate}
                                            onChange={e => handleBuyDataChange(index, e)}
                                            placeholder="Enter rate"
                                            required
                                        />
                                    </Form.Item>
                                    <Form.Item
                                        name={`dpCharge_${index}`}
                                        label="DP Charge"
                                        rules={Rules.dpCharge}
                                    >
                                        <Input
                                            type="number"
                                            name="dpCharge"
                                            value={buyData.dpCharge}
                                            onChange={e => handleBuyDataChange(index, e)}
                                            placeholder="Enter DP Charge"
                                            required
                                        />
                                    </Form.Item>
                                    <Form.Item
                                        name={`costPerShare_${index}`}
                                        label="Cost Per Share"
                                        rules={Rules.costPerShare}
                                    >
                                        <Input
                                            type="number"
                                            name="costPerShare"
                                            value={buyData.costPerShare}
                                            onChange={e => handleBuyDataChange(index, e)}
                                            placeholder="Enter Cost Per Share"
                                        />
                                    </Form.Item>
                                    <Form.Item
                                        name={`totalAmount_${index}`}
                                        label="Total Amount"
                                        rules={Rules.totalAmount}
                                    >
                                        <Input
                                            type="text"
                                            name="totalAmount"
                                            value={buyData.totalAmount}
                                            onChange={e => handleBuyDataChange(index, e)}
                                            placeholder="Enter Total Amount"
                                        />
                                    </Form.Item>
                                </div>
                                {index > 0 && (
                                    <Buttons
                                        icon={<FaTrash />}
                                        onClick={() => handleDelete(index)}
                                        className="absolute top-4 right-0 bg-transparent border-none cursor-pointer"
                                    >

                                    </Buttons>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between items-center ">
                    <div className='mr-3'>
                        <Buttons
                            color="primary"
                           
                            type=""
                            label='Add more'
                            variant=""
                            icon={<FaPlus />}
                            onClick={handleAddMore}
                            className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600'
                        />
                    </div>
                    <div>
                        <Buttons
                            color="primary"
                            label="Save Buy Transaction"
                            variant=""
                            icon={<FaSave />}
                            htmlType='submit'

                        />

                    </div>
                </div>

            </Form>
        </div>

    )
}
export default BuyForm



