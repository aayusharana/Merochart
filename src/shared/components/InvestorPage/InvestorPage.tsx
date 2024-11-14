import React, { useState } from "react";
import Buttons from "../Button";
import { ThirdModel } from "../Modal/ModelSize";
import InvestorForm from "./Investorform";



const InvestorPage: React.FC = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  return (
    <>
    <div className="flex flex-col items-center p-6 min-h-screen">
      <div className="text-xl mb-3 text-black-700">
        Please Add Investor to get started
      </div>

      <Buttons
        color="success"
        label="Add investor"
        variant=""
        onClick={() => setIsThirdModelOpen(true)}
        className="px-7 py-3 mr-3 bg-green-500 text-white rounded hover:bg-green-600 transition"
      ></Buttons>

      <ThirdModel
        isOpen={isThirdModelOpen}
        onClose={() => setIsThirdModelOpen(false)}
      >
        <h1></h1>
        <InvestorForm />
      </ThirdModel>
    </div>
    {/* <Investortable data={investorData} /> */}
    </>

  );
};

export default InvestorPage;
