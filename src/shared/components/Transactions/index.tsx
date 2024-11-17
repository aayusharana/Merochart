
// import { useState } from 'react';
// import { PlusOutlined } from '@ant-design/icons';
// import Buttons from '../Button';
// import TransactionModel from '../TransactionModel';
// import CustomTabs from '../Tabs';
// import 'nepali-datepicker-reactjs/dist/index.css';
// import DatePickers from '../DatePicker/DateRange';
// import dayjs from 'dayjs';
// import NepaliDate from 'nepali-date';
// import { Input, Select } from 'antd';
// import { FaPlus } from 'react-icons/fa';
// // import NepaliDatePicker from 'nepali-datepicker-reactjs';



// const Transaction = () => {
//     const [isAddTransactionModelOpen, setIsAddTransactionModelOpen] = useState(false);

//     const nepaliMonths = [
//         'Baishakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
//         'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'
//     ];
//     const convertToBS = (dateAD: any) => {
//         const date = new Date(dateAD);
//         const nepaliDate = new NepaliDate(date);
//         const monthName = nepaliMonths[nepaliDate.getMonth()];
//         return `${monthName} ${nepaliDate.getDate()}, ${nepaliDate.getYear()}`;

//     };

//     const convertToAD = (dateBS: any) => {
//         const [year, month, day] = dateBS.split('-').map(Number);
//         const nepaliDate = new NepaliDate(year, month - 1, day);
//         const adDate = nepaliDate.toJsDate();
//         return adDate.toISOString().split('T')[0];
//     };

//     const [buyData, setBuyData] = useState({
//         shareholder: '',
//         purchaseDateAD: '',
//         purchaseDateBS: '',
//         company: '',
//         quantity: '',
//         rate: '',
//         dpCharge: '',
//         costPerShare: '',
//         totalAmount: '',
//     });
//     const handleBuyDataChange = (e: any) => {
//         const { name, value } = e.target;
//         setBuyData(prevData => ({
//             ...prevData,
//             [name]: value
//         }));
//     };
//     const handleBuyDataSubmit = () => {
//         console.log(buyData);
//     };

//     const handleEnglishDateChange = (date: any) => {
//         setBuyData(prevData => ({
//             ...prevData,
//             purchaseDateAD: date,
//             purchaseDateBS: convertToBS(date) // Replace with actual conversion function
//         }));
//     };

//     const handleNepaliDateChange = (e: any) => {
//         const date = e.target.value;
//         setBuyData(prevData => ({
//             ...prevData,
//             purchaseDateBS: date,
//             purchaseDateAD: convertToAD(date) // Replace with actual conversion function
//         }));
//     };
//     const items = [
//         {
//             key: '1', label: 'Buy',
//             content: <div className='w-full my-[10px] py-[10px] h-[400px] overflow-y-scroll'>
//                 <div className='grid grid-cols-3 gap-2 mb-8'>
//                     <div className="flex flex-col">
//                         <label className="font-medium">Shareholder</label>
//                         <Input
//                             type="text"
//                             // value={shareholder}
//                             readOnly
//                             className="p-2 border border-gray-300 rounded w-full"
//                             required
//                         />
//                     </div>
//                     {/* Purchase Date (AD) */}
//                     <div className="flex flex-col">
//                         <label className="font-medium">Purchase Date (AD)</label>
//                         <DatePickers
//                             pickerType="date"
//                             size='large'
//                             value={buyData.purchaseDateAD ? dayjs(buyData.purchaseDateAD) : null}
//                             onChange={handleEnglishDateChange}
//                             placeholder="Select Date"

//                         />
//                     </div>

//                     {/* Purchase Date (BS) */}
//                     <div className="flex flex-col">
//                         <label className="font-medium">Purchase Date (BS)</label>
//                         <Input
//                             type="text"
//                             value={buyData.purchaseDateBS}
//                             onChange={handleNepaliDateChange}
//                             className="p-2 border border-gray-300 rounded w-full"
//                             placeholder="Enter BS Date"
//                             required
//                         />

//                     </div>
//                 </div>
//                 <div className="grid grid-cols-6 gap-2 my-4">
//                     <div className="flex flex-col">
//                         <label className="font-medium">Company *</label>
//                         <Select
//                             value={buyData.company}
//                             onChange={handleBuyDataChange}
//                             className="border border-gray-300 rounded w-full"

//                         >
//                             <Select.Option value="">Select Company</Select.Option>
//                             <Select.Option value="jbbl">JBBL</Select.Option>
//                             <Select.Option value="nefra">NEFRA</Select.Option>
//                             <Select.Option value="hrl">HRL</Select.Option>
//                             <Select.Option value="ubsl">UBSL</Select.Option>
//                             <Select.Option value="nfs">NFS</Select.Option>
//                         </Select>
//                         {/* <option value="jbbl">JBBL</option>
//                             <option value="nefra">NEFRA</option>
//                             <option value="hrl">HRL</option>
//                             <option value="ubsl">UBSL</option>
//                             <option value="nfs">NFS</option>
//                         </Select> */}
//                     </div>
//                     <div className="flex flex-col">
//                         <label className="font-medium">Quantity</label>
//                         <Input
//                             type="number"
//                             value={buyData.quantity}
//                             onChange={handleBuyDataChange}
//                             placeholder="Enter"
//                             className="p-2 border border-gray-300 rounded w-full"
//                             required
//                         />
//                     </div>

//                     <div className="flex flex-col">
//                         <label className="font-medium">Rate</label>
//                         <Input
//                             type="number"
//                             value={buyData.rate}
//                             onChange={handleBuyDataChange}
//                             placeholder="Enter"
//                             className="p-2 border border-gray-300 rounded w-full"
//                             required
//                         />
//                     </div>


//                     <div className="flex flex-col">
//                         <label className="font-medium">DP Charge</label>
//                         <Input
//                             type="number"
//                             value={buyData.dpCharge}
//                             onChange={handleBuyDataChange}
//                             className="p-2 border border-gray-300 rounded w-full"
//                             required
//                         />
//                     </div>

//                     <div className="flex flex-col">
//                         <label className="font-medium">Cost Per Share</label>
//                         <Input
//                             type="number"
//                             value={buyData.costPerShare}
//                             onChange={handleBuyDataChange}
//                             className="p-2 border border-gray-300 rounded w-full"
//                         />
//                     </div>

//                     <div className="flex flex-col">
//                         <label className="font-medium">Total Amount</label>
//                         <Input
//                             type="text"
//                             value={buyData.totalAmount}
//                             onChange={handleBuyDataChange}
//                             className="p-2 border text-green-600 rounded w-full"
//                         />
//                     </div>

//                 </div>
//                 <div className="flex flex-row mt-6 ">
//                     <div className='mr-3'>
//                     <Buttons
//                         type=""
//                         label='Add more'
//                         variant=""
//                         icon={<FaPlus />}
//                        >
//                         </Buttons>

//                     </div>
//                     <div className='flex absolute right-[40px]'> 
//                         <Buttons
//                         color="success"
//                         label=" Save Buy Transaction"
//                         variant=""
//                         onClick={handleBuyDataSubmit}
//                         className="bg-green-600 text-white p-2 rounded" >

//                     </Buttons></div>


//                 </div>


//             </div>
//         },

//         { key: '2', label: 'Sell', content: <div>Sell</div> },
//         { key: '3', label: 'CashDividend', content: <div>CashDividend</div> },
//         { key: '4', label: 'IPO', content: <div>IPO</div> },
//         { key: '5', label: 'Bonus', content: <div>Bonus</div> },
//         { key: '6', label: 'FPO', content: <div>FPO</div> },
//         { key: '7', label: 'Mutual Funds', content: <div>Mutual Funds</div> },
//         { key: '8', label: 'Rights', content: <div>Rights</div> },
//         { key: '9', label: 'SMS', content: <div>SMS</div> },
//     ];

//     return (
//         <div>
//             <div className="w-full">
//                 <div className="flex flex-col justify-center">
//                     <h2 className="flex my-4 justify-center">Please Add some stocks to get started</h2>
//                     <div className="flex flex-row space-x-4 justify-center">
//                         <Buttons
//                             color="success"
//                             label="Add Transaction"
//                             icon={<FaPlus />}
//                             variant=""
//                             onClick={() => setIsAddTransactionModelOpen(true)}
//                         />
//                         <Buttons color="success" label="Import Portfolio" variant="" />
//                     </div>
//                 </div>
//             </div>

//             <TransactionModel
//                 isOpen={isAddTransactionModelOpen}
//                 onClose={() => setIsAddTransactionModelOpen(false)}
//             >
//                 <h3>Add Transaction here</h3>
//                 <div className="flex flex-col space-y-6 ">
//                     <CustomTabs items={items} />


//                 </div>
//             </TransactionModel>
//         </div>
//     );
// };

// export default Transaction;







import { useState } from 'react';
import Buttons from '../Button';
import TransactionModel from '../TransactionModel';
import CustomTabs from '../Tabs';
import 'nepali-datepicker-reactjs/dist/index.css';
import { FaFileImport, FaGift, FaHandHoldingUsd, FaMinusCircle, FaMoneyBillWave, FaPercentage, FaPiggyBank, FaPlus, FaPlusCircle, FaRocket } from 'react-icons/fa';
import { RiAuctionFill } from 'react-icons/ri';
import { FaCommentSms } from "react-icons/fa6";
import BuyForm from './BuyForm';
import SellForm from './SellForm';
import CashDividendForm from './CashDividendForm ';
import BonusDividendForm from './BonusDividendForm';
import IPOForm from './IpoForm';
import FPOForm from './FpoForm';
import SIPForm from './SipForm';
import RightsForm from './RightsForm';
import ActionsForm from './AuctionsForm';
import FormBrokerSMSForm from './FormBrokerSMSForm';
import { ThirdModel } from '../Modal/ModelSize';
import CSVUploadForm from './CSVform';

const Transaction = () => {
    const [isAddTransactionModelOpen, setIsAddTransactionModelOpen] = useState(false);
    const [isImportPortfolioModelOpen, setIsImportPortfolioModelOpen] = useState(false);
    const items = [
        {
            key: '1',
            label: (
                <span className='flex flex-row items-center  hover:text-green-400'>
                    <FaPlusCircle className='mr-2' />
                    Buy
                </span>
            ),
            content: <BuyForm />

        },



        {
            key: '2',
            label: (
                <span className='flex flex-row items-center  hover:text-green-400'>
                    <FaMinusCircle className='mr-2' />
                    Sell
                </span>
            ), content: <SellForm />


        },
        {
            key: '3',
            label: (
                <span className='flex flex-row items-center hover:text-green-400'>
                    <FaMoneyBillWave className='mr-2' />
                    Cash Dividend
                </span>
            ), content: <CashDividendForm />

        },

        {
            key: '4',
            label: (
                <span className='flex flex-row items-center  hover:text-green-400'>
                    <FaGift className='mr-2' />
                    Bonus Dividend
                </span>
            ),
            content: <BonusDividendForm />
        },


        {
            key: '5',
            label: (
                <span className='flex flex-row items-center  hover:text-green-400'>
                    <FaRocket className='mr-2' />
                    IPO
                </span>
            ),
            content: <IPOForm />
        },


        {
            key: '6',
            label: (
                <span className='flex flex-row items-center  hover:text-green-400'>
                    <FaPiggyBank className='mr-2' />
                    SIP
                </span>
            ),
            content:<SIPForm />
        },


        {
            key: '7',
            label: (
                <span className='flex flex-row items-center  hover:text-green-400'>
                    <FaHandHoldingUsd className='mr-2' />
                    FPO
                </span>
            ),
            content: <FPOForm />
        },


        {
            key: '8',
            label: (
                <span className='flex flex-row items-center  hover:text-green-400'>
                    <RiAuctionFill className='mr-2' />
                    Auctions
                </span>
            ),
            content: <ActionsForm />
        },


        {
            key: '9',
            label: (
                <span className='flex flex-row items-center  hover:text-green-400'>
                    <FaPercentage className='mr-2' />
                    Rights
                </span>
            ),
            content: <RightsForm />
        },


        {
            key: '10',
            label: (
                <span className='flex flex-row items-center  hover:text-green-400'>
                    <FaCommentSms className='mr-2' />
                    Form Broker SMS
                </span>
            ),
            content: <FormBrokerSMSForm />
        },

    ];

    return (
        <div>
            <div className="w-full">
                <div className="flex flex-col ">
                    <div className='flex flex-col justify-center items-center'>
                    <h1 >Please Add some stocks to get started</h1>
                    <p className="text-[20px] font-semibold mb-4">Currently,we do not have any transactions in your portfolio</p>
                    </div>
                   
                    <div className="flex flex-row space-x-4 justify-center">
                        <Buttons
                            color="success"
                            label="Add Transaction"
                            icon={<FaPlus />}
                            variant=""
                            onClick={() => setIsAddTransactionModelOpen(true)}
                        />
                        <Buttons 
                        color="success" 
                        label="Import Portfolio" 
                        variant="" 
                        icon={<FaFileImport />}
                        onClick={() => setIsImportPortfolioModelOpen(true)}
                        />
                    </div>
                </div>
            </div>
            <TransactionModel
                isOpen={isAddTransactionModelOpen}
                onClose={() => setIsAddTransactionModelOpen(false)}
            >
                <h2 className='font-bold'>Protfolio-Add Transaction</h2>
                <p>Add Transaction to your protfolio</p>
                <div className="flex flex-col border border-gray-200 my-1 p-2 bg-white shadow-lg h-[600px] rounded-lg ">
                    <CustomTabs items={items} defaultActiveKey='1' />
                </div>
            </TransactionModel>

            <ThirdModel isOpen={isImportPortfolioModelOpen} onClose={() => setIsImportPortfolioModelOpen(false)}>
                <h3>Upload CSV</h3>
                <div className="flex flex-col my-1 p-2 shadow-lg h-auto rounded-lg border-dotted border-2 border-gray-500 bg-gray-200">
                <CSVUploadForm />
                </div>
               
            </ThirdModel>
        </div>
    );
};

export default Transaction;
