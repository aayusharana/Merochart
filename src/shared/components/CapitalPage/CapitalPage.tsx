import React, { useState } from "react";
import Buttons from "../Button";
import { FourthModel, ThirdModel } from "../Modal/ModelSize";
import AddCapitalForm from "./AddCapitalForm";
import AddInvestmentSectorForm from "./AddInvestmentSectorForm";
import DataTables from "./Tables";
import { FaPlus } from "react-icons/fa";
import AppCard from "@crema/components/AppCard";

const CapitalPage: React.FC = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const [selectedModalType, setSelectedModalType] = useState<
    "capital" | "investmentSector" | null
  >(null);
  const [capitalData, setCapitalData] = useState<any[]>([]);
  const [investmentSectorData, setInvestmentSectorData] = useState<any[]>([]);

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
    {
      title: "Investment Sector Type",
      dataIndex: "investmentSectorType",
      key: "investmentSectorType",
    },
    { title: "Amount", dataIndex: "amount", key: "amount" },
    {
      title: "Interest %",
      dataIndex: "interestPercentage",
      key: "interestPercentage",
    },
  ];

  const handleButtonClick = (modalType: "capital" | "investmentSector") => {
    setSelectedModalType(modalType);
    setIsThirdModelOpen(true);
  };

  return (
    <div>
      <div className="flex flex-col w-full space-y-6 pb-8">
        <AppCard className="flex justify-center">
        <div
          className={`flex flex-col mt-5 ${
            capitalData.length > 0 ? "lg:items-end h-[500px]" : "items-center h-[300px] justify-center"
          }`}
        >
          <div className="text-xl mb-4 ">Enter your capital to get started</div>
          <Buttons
            color="success"
            label="Add Capital"
            icon={<FaPlus className="mr-2" />}
            variant=""
            htmlType="submit"
            onClick={() => handleButtonClick("capital")}
            className="w-40 h-11 bg-green-500 text-white rounded hover:bg-green-600 transition"
          />
          {capitalData.length > 0 && (
            <div className="mt-4">
              <DataTables columns={columnsForCapital} data={capitalData} />
            </div>
          )}
        </div>
        </AppCard>
      
    <AppCard className="flex justify-center ">
    <div
          className={`flex flex-col mt-5 ${
            investmentSectorData.length > 0 ? "lg:items-end h-[500px]" : "items-center justify-center h-[300px]"
          }`}
        >
          <div className="text-xl mb-4">
            Plan your investments by sector
          </div>
          <Buttons
            color="success"
            label="Add Investment"
            icon={<FaPlus className="mr-2" />}
            variant=""
            htmlType="submit"
            onClick={() => handleButtonClick("investmentSector")}
            className="w-40 h-11 bg-green-500 text-white rounded hover:bg-green-600 transition"
          />
          {investmentSectorData.length > 0 && (
            <div className="mt-4">
              <DataTables
                columns={columnsForInvestmentSector}
                data={investmentSectorData}
              />
            </div>
          )}
        </div>
    </AppCard>

      

      </div>

      <ThirdModel
        isOpen={isThirdModelOpen}
        onClose={() => setIsThirdModelOpen(false)}
      >
        {selectedModalType === "capital" && (
          <AddCapitalForm onSubmit={handleFormSubmit} />
        )}
        {selectedModalType === "investmentSector" && (
          <AddInvestmentSectorForm onSubmit={handleFormSubmit} />
        )}
      </ThirdModel>
    </div>
  );
};

export default CapitalPage;
