import AppCard from '@crema/components/AppCard';
import { useState } from 'react';
import { FourthModel } from '../Modal/ModelSize';
import Buttons from '../Button';
import { FaPlus } from 'react-icons/fa';
import ExpensesForm from './ExpensesForm';
import ExpensesTable from './Table';

const ExpensesPage = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const [expensesData, setExpensesData] = useState([]);

  // Handle saving new expenses
  const handleSaveExpenses = (formData) => {
    console.log('Saved Expenses:', formData);

    // Update state with new expense
    setExpensesData((prevData) => [...prevData, formData]);

    // Close the modal
    setIsThirdModelOpen(false);
  };

  const hasExpenses = expensesData.length > 0;

  return (
    <div>
    
      <AppCard
        className="flex justify-center my-2 transition-all duration-300 ease-in-out"
        style={{
          height: hasExpenses ? 'auto' : '350px',
          overflowY: 'auto',
        }}
      >
        <div className="flex flex-col items-center justify-center p-6 h-full">
          <div
            className={`${
              expensesData.length > 0 ? 'self-end mb-4' : 'text-center mb-3'
            } text-xl text-black-700`}
          >
         Please Add Expenses to get started
          </div>
          <div className={hasExpenses ? 'self-end mb-6' : ''}>
            <Buttons
              color="success"
              label="Add Expenses"
              icon={<FaPlus className="" />}
              variant=""
              htmlType="button"
              onClick={() => setIsThirdModelOpen(true)}
              className="w-40 h-11 bg-green-500 text-white rounded hover:bg-green-600 transition"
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
