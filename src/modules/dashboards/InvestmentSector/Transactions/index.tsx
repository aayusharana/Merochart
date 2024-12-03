

import { useState } from 'react';
import Buttons from '../../../../shared/components/Button';
import TransactionModel from '../../../../shared/components/TransactionModel';
import CustomTabs from '../../../../shared/components/Tabs';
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
import FormBrokerSMSForm from './FormBrokerSMSForm';
import CSVUploadForm from './CSVform';
import AuctionsForm from './AuctionsForm';
import TitleWithButtons from '../../../../shared/components/TitleWithButtons';
import { FourthModel } from '../../../../shared/components/Modal/ModelSize';
import { MdFileDownloadDone } from 'react-icons/md';

const Transaction = () => {
    const [isAddTransactionModelOpen, setIsAddTransactionModelOpen] = useState(false);
    const [isImportPortfolioModelOpen, setIsImportPortfolioModelOpen] = useState(false);
    const [loading, setLoading] = useState<boolean>(false);
    const items = [
        {
            key: '1',
            label: (
                <span className='flex flex-row items-center  hover:text-sky-400'>
                    <FaPlusCircle className='mr-2' />
                    Buy
                </span>
            ),
            content: <BuyForm />

        },



        {
            key: '2',
            label: (
                <span className='flex flex-row items-center  hover:text-sky-400'>
                    <FaMinusCircle className='mr-2' />
                    Sell
                </span>
            ), content: <SellForm />


        },
        {
            key: '3',
            label: (
                <span className='flex flex-row items-center hover:text-sky-400'>
                    <FaMoneyBillWave className='mr-2' />
                    Cash Dividend
                </span>
            ), content: <CashDividendForm />

        },

        {
            key: '4',
            label: (
                <span className='flex flex-row items-center  hover:text-sky-400'>
                    <FaGift className='mr-2' />
                    Bonus Dividend
                </span>
            ),
            content: <BonusDividendForm />
        },


        {
            key: '5',
            label: (
                <span className='flex flex-row items-center  hover:text-sky-400'>
                    <FaRocket className='mr-2' />
                    IPO
                </span>
            ),
            content: <IPOForm />
        },


        {
            key: '6',
            label: (
                <span className='flex flex-row items-center  hover:text-sky-400'>
                    <FaPiggyBank className='mr-2' />
                    SIP
                </span>
            ),
            content: <SIPForm />
        },


        {
            key: '7',
            label: (
                <span className='flex flex-row items-center  hover:text-sky-400'>
                    <FaHandHoldingUsd className='mr-2' />
                    FPO
                </span>
            ),
            content: <FPOForm />
        },


        {
            key: '8',
            label: (
                <span className='flex flex-row items-center  hover:text-sky-400'>
                    <RiAuctionFill className='mr-2' />
                    Auctions
                </span>
            ),
            content: <AuctionsForm />
        },


        {
            key: '9',
            label: (
                <span className='flex flex-row items-center  hover:text-sky-400'>
                    <FaPercentage className='mr-2' />
                    Rights
                </span>
            ),
            content: <RightsForm />
        },


        {
            key: '10',
            label: (
                <span className='flex flex-row items-center  hover:text-sky-400'>
                    <FaCommentSms className='mr-2' />
                    Form Broker SMS
                </span>
            ),
            content: <FormBrokerSMSForm />
        },

    ];

    return (
        <div>
            <TitleWithButtons
                title="Please Add some stocks to get started"
                subTitle="Currently,we do not have any transactions in your portfolio"
                buttons={[
                    <Buttons
                        color="success"
                        label="Add Transaction"
                        icon={<FaPlus />}
                        variant=""
                        onClick={() => setIsAddTransactionModelOpen(true)}
                    />,
                    <Buttons
                        color="success"
                        label="Import Portfolio"
                        variant=""
                        icon={<FaFileImport />}
                        onClick={() => setIsImportPortfolioModelOpen(true)}
                    />
                ]}
            />

            <FourthModel
                isOpen={isAddTransactionModelOpen}
                onClose={() => setIsAddTransactionModelOpen(false)}
            >
                <h2 className='font-bold'>Protfolio-Add Transaction</h2>
                <p>Add Transaction to your protfolio</p>
                <div className="flex flex-col my-1 p-2 h-[500px] ">
                    <CustomTabs items={items} defaultActiveKey='1' />
                </div>
            </FourthModel>

            <FourthModel isOpen={isImportPortfolioModelOpen} onClose={() => setIsImportPortfolioModelOpen(false)}>
                <h2 className="flex font-bold mb-4 justify-center">
                    Upload Your Recommended CSV file
                </h2>
                <div className='flex align-center justify-center'>
                    <CSVUploadForm
                        onFileSubmit={async (file) => {

                            await new Promise((resolve) => setTimeout(resolve, 1000));
                            console.log("Uploaded file:", file?.name);
                        }}
                        successMessage="CSV uploaded successfully!"
                        errorMessage="Please upload a valid CSV file."
                        buttonLabel="Upload CSV"
                    />
                    {/* <div className="flex justify-end mb-4">
          <Buttons
            color="success"
            label="Submit CSV file"
            icon={<MdFileDownloadDone size={20} />}
            htmlType="submit"
            loading={loading}
          />
        </div> */}

                </div>

            </FourthModel>
        </div>
    );
};

export default Transaction;
