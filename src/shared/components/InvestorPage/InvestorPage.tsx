import React, { useState } from "react";
import Buttons from "../Button";
import {ThirdModel} from "../Modal/ModelSize";
import InvestorForm from "./Investorform";
import Investortable from "./Investortable";
import { FaPlus } from "react-icons/fa";
import AppCard from "@crema/components/AppCard";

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
    <AppCard
      className="flex justify-center my-2 transition-all duration-300 ease-in-out"
      style={{
        height: investorData.length > 0 ? "auto" : "350px",
        overflowY: "auto",
         
      }}
    >
      <div className="flex flex-col items-center justify-center p-6 h-full">
        <div
          className={`${
            investorData.length > 0 ? "self-end mb-4" : "text-center mb-3 "
          } text-xl text-black-700`}
        >
          Please Add Investor to get started
        </div>
        <div className={investorData.length > 0 ? "self-end mb-6 " : ""}>
          <Buttons
            color="success"
            label="Add Investor"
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
          <InvestorForm onSubmit={addInvestor} />
        </ThirdModel>
        {investorData.length > 0 && <Investortable data={investorData} />}
        
      </div>
    </AppCard>
  );
};

export default InvestorPage;
