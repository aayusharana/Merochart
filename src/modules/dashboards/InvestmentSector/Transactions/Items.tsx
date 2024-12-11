import {FaGift, FaHandHoldingUsd, FaMinusCircle, FaMoneyBillWave, FaPercentage, FaPiggyBank,FaPlusCircle, FaRocket } from 'react-icons/fa';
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
import AuctionsForm from './AuctionsForm';

export  const items = [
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
