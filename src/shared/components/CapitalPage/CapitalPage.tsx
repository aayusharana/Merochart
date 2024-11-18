import React, { useState } from "react";
import Buttons from "../Button";
import { ThirdModel } from "../Modal/ModelSize";
import AddCapitalForm from "./AddCapitalForm";
import AddInvestmentSectorForm from "./AddInvestmentSectorForm";
import DataTables from "./Tables";

const CapitalPage: React.FC = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const [selectedModalType, setSelectedModalType] = useState<"capital" | "investmentSector" | null>(null);
  const [capitalData, setCapitalData] = useState<any[]>([]);
  const [investmentSectorData, setInvestmentSectorData] = useState<any[]>([]);

  const handleButtonClick = (modalType: "capital" | "investmentSector") => {
    setSelectedModalType(modalType);
    setIsThirdModelOpen(true);
  };

  const handleFormSubmit = (data: any) => {
    if (selectedModalType === "capital") {
      setCapitalData((prevData) => [...prevData, data]);
    } else if (selectedModalType === "investmentSector") {
      setInvestmentSectorData((prevData) => [...prevData, data]);
    }
    setIsThirdModelOpen(false);
    setSelectedModalType(null);
  };

  const columnsForCapital = [
    { title: "Capital Type", dataIndex: "capitalType", key: "capitalType" },
    { title: "Source", dataIndex: "source", key: "source" },
    { title: "Amount", dataIndex: "amount", key: "amount" },
    { title: "Remarks", dataIndex: "remarks", key: "remarks" },
    {
      title: "Interest Rate",
      dataIndex: "hasInterestRate",
      key: "hasInterestRate",
      render: (hasInterestRate: boolean) => (hasInterestRate ? "Yes" : "No"),
    },
  ];

  const columnsForInvestmentSector = [
    { title: "Investment Sector Type", dataIndex: "investmentSectorType", key: "investmentSectorType" },
    { title: "Amount", dataIndex: "amount", key: "amount" },
    { title: "Interest %", dataIndex: "interestPercentage", key: "interestPercentage" },
  ];

  return (
    <div className="flex flex-col items-center  p-6 bg-gray-100">
     
      <div className="w-full mb-8">
        <div
          className={`flex flex-col items-center ${
            capitalData.length > 0 ? "lg:items-end" : "items-center"
          }`}
        >
          
          <div className="text-xl mb-2">Enter your capital to get started</div>
          <Buttons
            color="success"
            label="Add Capital"
            onClick={() => handleButtonClick("capital")}
            className="w-40 h-11 bg-green-500 text-white rounded hover:bg-green-600 transition"
          />
        
        {capitalData.length > 0 && (
          <div className="mt-4">
            <DataTables columns={columnsForCapital} data={capitalData} />
          </div>
        )}
      </div>

      
      <div className="w-full mb-20">
        <div
          className={`flex flex-col items-center ${
            investmentSectorData.length > 0 ? "lg:items-end" : "items-center"
          }`}
        >
          <div className="text-xl  mt-4  mb-2">Plan your investments by sector</div>
          <Buttons
            color="success"
            label="Add Investment Sector"
            onClick={() => handleButtonClick("investmentSector")}
            className="w-40 h-11 bg-green-500 text-white rounded hover:bg-green-600 transition"
          />
        </div>
          </div>
        {investmentSectorData.length > 0 && (
          <div className="mt-2">
            <DataTables columns={columnsForInvestmentSector} data={investmentSectorData} />
          </div>
        )}
      </div>

      
      <ThirdModel
        isOpen={isThirdModelOpen}
        onClose={() => setIsThirdModelOpen(false)}
      >
        {selectedModalType === "capital" && <AddCapitalForm onSubmit={handleFormSubmit} />}
        {selectedModalType === "investmentSector" && <AddInvestmentSectorForm onSubmit={handleFormSubmit} />}
      </ThirdModel>
    </div>
  );
};

export default CapitalPage;
