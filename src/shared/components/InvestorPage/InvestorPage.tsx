import React from 'react';
import Buttons from '../Button';

const InvestorPage: React.FC = () => {
  const handleAddInvestor = () => {
    console.log("Add Investor button clicked");
  };

  return (
    <div className="flex flex-col items-center p-6 min-h-screen">
      <div className="text-xl mb-3 text-black-700">
        Please Add Investor to get started
      </div>
      <Buttons
      color='success'
      label='Add investor'
      variant=""
        onClick={handleAddInvestor}
        className="px-7 py-3 mr-3 bg-green-500 text-white rounded hover:bg-green-600 transition"
      >
        
      </Buttons>
    </div>
  );
};

export default InvestorPage;

