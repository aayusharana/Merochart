import AppCard from '@crema/components/AppCard'
import { FaPlus } from 'react-icons/fa'
import Buttons from '../../../../shared/components/Button';
import TitleWithButtons from '../../../../shared/components/TitleWithButtons'
import React, {useState } from 'react';
import TransactionModel from '../../../../shared/components/TransactionModel';
import IncomeRemainderForm from '../Form';
import Heading from '../../../../shared/components/Heading';
import IncomeRemainderTable from '../Table';
import { FourthModel } from '../../../../shared/components/Modal/ModelSize';

interface IncomeFormProps {
  key?:number;
  incomeTitle: string;
  incomeAccount: string;
  incomeCategory: string;
  incomeAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
  isRecurring: boolean;
  incomeFrequency: string;
  withInterest: boolean;
  interestRate: string;
}
const IncomeRemainderPage = () => {
  const [isAddIncomeRemainderModelOpen, setIsAddIncomeRemainderModelOpen] = React.useState(false);
  const [tableData, setTableData] = useState<IncomeFormProps[]>([]);


  const handleAddIncomeRemainder = (formData: IncomeFormProps) => {
    setTableData((prevData) => [...prevData, { ...formData, key: Date.now() }]);
    setIsAddIncomeRemainderModelOpen(false);
  };

  const handleDeleteRow = (key: number) => {
    setTableData((prev) => prev.filter((item) => item.key !== key));
};
const handleEditRow = (key: number, field: string, value: string | number) => {
  setTableData((prev) =>
    prev.map((item) =>
      item.key === key ? { ...item, [field]: value } : item
    )
  );
};

  return (
      <div className="flex flex-col p-4 w-full mt-8 justify-center">
        <AppCard>
          {tableData.length === 0 ? (
            // Centered layout when no table data
            <div className="flex flex-col items-center justify-center h-[300px]">
              <TitleWithButtons
                title="Add your income remainders"
                buttons={[
                  <Buttons
                    key="add-income-remainder"
                    color="success"
                    label="Add Income Remainder"
                    icon={<FaPlus />}
                    variant=""
                    onClick={() => setIsAddIncomeRemainderModelOpen(true)}
                  />
                ]}
              />
            </div>
          ) : (
            // Right-aligned layout when table data is present
            <div className="flex justify-between items-center mb-4">
              <Heading title="Income Remainder" />
              <TitleWithButtons
                title=""
                buttons={[
                  <Buttons
                    key="add-income-remainder"
                    color="success"
                    label="Add Income Remainder"
                    icon={<FaPlus />}
                    variant=""
                    onClick={() => setIsAddIncomeRemainderModelOpen(true)}
                  />
                ]}
              />
            </div>
          )}
    
          {tableData.length > 0 && 
            <IncomeRemainderTable dataSource={tableData}/>
          }
    
          <FourthModel
            isOpen={isAddIncomeRemainderModelOpen}
            onClose={() => setIsAddIncomeRemainderModelOpen(false)}
          >
            <div className="flex flex-col">
              <h3 className='text-xl '>Add Income Remainder</h3>
              <IncomeRemainderForm onSubmit={handleAddIncomeRemainder} />
            </div>
          </FourthModel>

        </AppCard>
      </div>
    );
  }    

export default IncomeRemainderPage
