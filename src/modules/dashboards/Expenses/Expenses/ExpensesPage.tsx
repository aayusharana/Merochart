// import AppCard from '@crema/components/AppCard';
// import { useEffect, useState } from 'react';
// import { FourthModel } from '@components/Modal/ModelSize';
// import Buttons from '@components/Button';
// import { FaPlus } from 'react-icons/fa';
// import ExpensesForm from './ExpensesForm';
// import ExpensesTable from './Table/Table';import { update } from 'lodash';

// const ExpensesPage = () => {
//   const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
//   const [expensesData, setExpensesData] = useState([]);

 
//   const handleSaveExpenses = (formData:any) => {
//     console.log('Saved Expenses:', formData);

//     setExpensesData((prevData) => [...prevData, formData]);

  
//     setIsThirdModelOpen(false);
//   };
//   const handleView = (record: any) =>{
//     console.log("View record:",record)
//   };
  
//   const handleEdit = ( record: any) => {
//    console.log ("Edit record",record)
//   };
//    const handleDelete =(id: number)=>{
//     console.log("delete id",id)
//    };


//   const hasExpenses = expensesData.length > 0;
//   useEffect(() => {
//     {
//     document.body.style.overflow = 'auto';
//   }
//   return () => {
//     document.body.style.overflow = 'auto';
//   };
// }, [isThirdModelOpen]);

//   return (
//     <div>
    
//       <AppCard
//         className="flex justify-center my-2 transition-all duration-300 ease-in-out"
//         style={{
//           height: expensesData.length > 0? 'auto' : '350px',
        
//         }}
//       >
//         <div className="flex flex-col items-center justify-center p-6 h-[350px]">
//         {expensesData.length === 0 && (
//             <div className="text-center mb-3 text-xl text-black-700">
//               Please Add Expenses to get started
//             </div>
//           )}
//           <div className={hasExpenses ? 'self-end mb-6' : ''}>
//             <Buttons
//               color="primary"
//               label="Add Expenses"
//               icon={<FaPlus className="" />}
//               variant=""
//               htmlType="button"
//               onClick={() => setIsThirdModelOpen(true)}
             
//             />
//           </div>

//           {hasExpenses && <ExpensesTable 
//           data={expensesData}
//           onView={handleView}
//           onEdit={handleEdit}
//           onDelete={handleDelete}

          
//           />}
//         </div>
//       </AppCard>

//       <FourthModel
//         isOpen={isThirdModelOpen}
//         onClose={() => setIsThirdModelOpen(false)}
//       >
//         <h3 className="text-xl font-semibold mb-2"> Add Expenses</h3>
//         <ExpensesForm onSubmit={handleSaveExpenses} />
//       </FourthModel>
//     </div>
//   );
// };

// export default ExpensesPage;
 



import AppCard from '@crema/components/AppCard';
import { useEffect, useState } from 'react';
import { FourthModel } from '@components/Modal/ModelSize';
import Buttons from '@components/Button';
import { FaPlus } from 'react-icons/fa';
import ExpensesForm from './ExpensesForm';
import ExpensesTable from './Table/Table';

const ExpensesPage = () => {
  const [isFourthModelOpen, setIsFourthModelOpen] = useState(false);
  const [expensesData, setExpensesData] = useState([]);

  const handleSaveExpenses = (formData: any) => {
    if (!formData) return console.error('Invalid Expense Data');
    setExpensesData((prevData) => [...prevData, formData]);
    setIsFourthModelOpen(false);
  };

  const handleView = (record: any) => {
    console.log('View record:', record);
  };

  const handleEdit = (record: any) => {
    console.log('Edit record:', record);
  };

  const handleDelete = (id: number) => {
    setExpensesData((prevData) => prevData.filter((item) => item.id !== id));
    console.log('Deleted expense with id:', id);
  };

  const hasExpenses = expensesData.length > 0;

  useEffect(() => {
    document.body.style.overflow = isFourthModelOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isFourthModelOpen]);

  return (
    <div>
      <AppCard
        className="flex justify-center my-2 transition-all duration-300 ease-in-out"
        style={{
          height: hasExpenses ? 'auto' : '350px',
        }}
      >
        <div className="flex flex-col items-center justify-center p-6 h-full w-full">
          {!hasExpenses && (
            <div className="text-center mb-3 text-xl text-black-700">
              Please Add Expenses to get started
            </div>
          )}
          <div className={hasExpenses ? 'self-end mb-6' : ''}>
            <Buttons
              color="primary"
              label="Add Expenses"
              icon={<FaPlus />}
              htmlType="button"
              onClick={() => setIsFourthModelOpen(true)}
            />
          </div>

          {hasExpenses && (
            <ExpensesTable
              data={expensesData}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </AppCard>

      <FourthModel
        isOpen={isFourthModelOpen}
        onClose={() => setIsFourthModelOpen(false)}
      >
        <h3 className="text-xl font-semibold mb-2">Add Expenses</h3>
        <ExpensesForm onSubmit={handleSaveExpenses} />
      </FourthModel>
    </div>
  );
};

export default ExpensesPage;
