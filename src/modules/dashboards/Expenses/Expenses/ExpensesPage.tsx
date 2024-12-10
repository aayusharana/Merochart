import AppCard from '@crema/components/AppCard';
import { useEffect, useState } from 'react';
import { FourthModel } from '../../../../shared/components/Modal/ModelSize';
import Buttons from '../../../../shared/components/Button';
import { FaPlus } from 'react-icons/fa';
import ExpensesForm from './ExpensesForm';
import ExpensesTable from './Table';

const ExpensesPage = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const [expensesData, setExpensesData] = useState([]);

 
  const handleSaveExpenses = (formData) => {
    console.log('Saved Expenses:', formData);

    setExpensesData((prevData) => [...prevData, formData]);

  
    setIsThirdModelOpen(false);
  };

  const hasExpenses = expensesData.length > 0;
  useEffect(() => {
    {
    document.body.style.overflow = 'auto';
  }
  return () => {
    document.body.style.overflow = 'auto';
  };
}, [isThirdModelOpen]);

  return (
    <div>
    
      <AppCard
        className="flex justify-center my-2 transition-all duration-300 ease-in-out"
        style={{
          height: expensesData.length > 0? 'auto' : '350px',
        
        }}
      >
        <div className="flex flex-col items-center justify-center p-6 h-[350px]">
        {expensesData.length === 0 && (
            <div className="text-center mb-3 text-xl text-black-700">
              Please Add Expenses to get started
            </div>
          )}
          <div className={hasExpenses ? 'self-end mb-6' : ''}>
            <Buttons
              color="primary"
              label="Add Expenses"
              icon={<FaPlus className="" />}
              variant=""
              htmlType="button"
              onClick={() => setIsThirdModelOpen(true)}
             
            />
          </div>

          {hasExpenses && <ExpensesTable data={expensesData} />}
        </div>
      </AppCard>

      <FourthModel
        isOpen={isThirdModelOpen}
        onClose={() => setIsThirdModelOpen(false)}
      >
        <h3 className="text-xl font-semibold mb-2"> Add Expenses</h3>
        <ExpensesForm onSubmit={handleSaveExpenses} />
      </FourthModel>
    </div>
  );
};

export default ExpensesPage;
