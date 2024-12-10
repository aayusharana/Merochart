import React, { useState } from "react";
import Buttons from "../../../../shared/components/Button";
import { ThirdModel } from "../../../../shared/components/Modal/ModelSize";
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
      <div className="flex flex-col items-center justify-center p-6 h-[350px]">
        {investorData.length === 0 && (
          <div className="text-center mb-3 text-xl text-black-700">
            Please Add Investor to get started
          </div>
        )}
        <div className={investorData.length > 0 ? "self-end mb-6 " : ""}>
          <Buttons
            color="primary"
            label="Add Investor"
            icon={<FaPlus className="mr-2" />}
            variant=""
            htmlType="submit"
            onClick={() => setIsThirdModelOpen(true)}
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
