


import React from 'react';
import Buttons from '../Button';
import { RxCross2 } from "react-icons/rx";

interface ModalProps {
  title: string;
  subTitle?: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const TransactionModel: React.FC<ModalProps> = ({ title, subTitle, isOpen, onClose, children }) => {
  return isOpen ? (
    <div className="fixed right-0 bottom-0 top-0 w-screen h-screen bg-opacity-70 bg-black backdrop-blur-sm flex justify-center items-center z-1000">
      <div className='w-[900px] bg-white rounded-lg p-6 shadow-lg flex flex-col h-auto'>
        <div className='m-[10px]'>
        <div className="flex flex-row justify-between align-center">
        <div className='flex flex-col gap-2 w-full'>
          <h3 className='text-xl font-bold'>{title}</h3>
        <p>{subTitle}</p>
        </div>
        
        <Buttons 
          type="link"
          icon={<RxCross2 />}
          onClick={onClose} 
        />
        </div>
       
        {children}
        
     
        </div>
      
      </div>
      
      </div>
   
  ) : null;
};

export default TransactionModel;
