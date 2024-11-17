import React, { useState } from "react";
import Buttons from "../Button";
import { ThirdModel } from "../Modal/ModelSize";
import InvestorForm from "./Investorform";
import Investortable from "./Investortable";


interface NewInvestor {
  firstName: string;
  lastName: string;
  investorType: string;
  remark: string;
  isPrimaryInvestor: boolean;

}
interface Investor extends NewInvestor {
  key: string;
  tags: string[];
}

const InvestorPage: React.FC = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const [investorData, setInvestorData] = useState<Investor[]>([]); 

  const addInvestor = (newInvestor: NewInvestor) => {
    setInvestorData([
      ...investorData,
      {
        ...newInvestor,
        key: (investorData.length + 1).toString(),
        tags: newInvestor.isPrimaryInvestor ? ["primary"] : [],
      },
    ]);
    setIsThirdModelOpen(false);
  };

  return (
    <>
      <div className="flex flex-col items-center p-6 min-h-screen">
      <div
          className={`${
            investorData.length > 0 ? "self-end mb-4" : "text-center mb-3"
          } text-xl text-black-700`}
        >
          Please Add Investor to get started
        </div>
        <div className={investorData.length > 0 ? "self-end mb-6" : ""}>
        <Buttons
          color="success"
          label="Add investor"
          variant=""
          onClick={() => setIsThirdModelOpen(true)}
          className="px-7 py-3 mr-3 bg-green-500 text-white rounded hover:bg-green-600 transition"
        ></Buttons>
        </div>


        <ThirdModel
          isOpen={isThirdModelOpen}
          onClose={() => setIsThirdModelOpen(false)}
           >
          <InvestorForm onSubmit={addInvestor} />
        </ThirdModel>
        {investorData.length > 0 && <Investortable data={investorData} />}
      </div>
    </>  
  );
};

export default InvestorPage;
