import AppCard from '@crema/components/AppCard';
import React, { useState } from 'react';
import { ThirdModel } from '../Modal/ModelSize';
import Buttons from '../Button';
import { FaPlus } from 'react-icons/fa';
import ExpensesForm from './ExpensesForm';

const ExpensesPage = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const handleSaveExpenses = (FormData) => {
    console.log('Saved Expenses:', FormData);

    setIsThirdModelOpen(false);
  };

  return (
    <div>
      <h2>Expenses Management</h2>
      <AppCard className="my-2 h-[350px] flex flex-col items-center justify-center">
        <div className="text-xl text-black-700 mb-4">
          Please Add Expenses to get started
        </div>
       <div className="flex justify-center items-center">
       <Buttons
          color="success"
          label="Add Expenses"
          icon={<FaPlus className="mr-2" />}
          variant=""
          htmlType="submit"
          onClick={() => setIsThirdModelOpen(true)}
          className="w-40 h-11 bg-green-500 text-white rounded hover:bg-green-600 transition"
        />
       </div>
        <ThirdModel
          isOpen={isThirdModelOpen}
          onClose={() => setIsThirdModelOpen(false)}
        >
          <h1></h1>
          <ExpensesForm onSubmit={handleSaveExpenses} />
        </ThirdModel>
      </AppCard>
    </div>
  );
};

export default ExpensesPage;
