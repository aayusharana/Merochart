import React, { useState } from "react";
import Buttons from "@components/Button";
import { ThirdModel } from "@components/Modal/ModelSize";
import AddCapitalForm from "./AddCapitalForm";
import AddInvestmentSectorForm from "./AddInvestmentSectorForm";
import DataTables from "./Table/Tables";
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
    {
      title: "Interest Rate",
      dataIndex: "hasInterestRate",
      key: "hasInterestRate",
      render: (hasInterestRate: boolean) => (hasInterestRate ? "Yes" : "No"),
    },
    { title: "Remarks", dataIndex: "remarks", key: "remarks" },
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
              capitalData.length > 0
                ? "lg:items-end h-[500px]"
                : "items-center h-[300px] justify-center"
            }`}
          >
            {capitalData.length === 0 && (
              <div className="text-xl mb-4">
                Enter your capital to get started
              </div>
            )}
            <Buttons
              color="primary"
              label="Add Capital"
              icon={<FaPlus className="mr-2" />}
              variant=""
              htmlType="submit"
              onClick={() => handleButtonClick("capital")}
            />
            {capitalData.length > 0 && (
              <div className="mt-4">
                <DataTables columns={columnsForCapital} data={capitalData} />
              </div>
            )}
          </div>
        </AppCard>

      <div>
        <h2 className="mb-2">Investment Sector Setup</h2>
      <AppCard className="flex justify-center ">
          <div
            className={`flex flex-col mt-5 ${
              investmentSectorData.length > 0
                ? "lg:items-end h-[500px]"
                : "items-center justify-center h-[300px]"
            }`}
          >
            {investmentSectorData.length === 0 && (
              <div className="text-xl mb-4">
                Plan your investments by sector
              </div>
            )}
            <Buttons
              color="primary"
              label="Add Investment"
              icon={<FaPlus className="mr-2" />}
              variant=""
              htmlType="submit"
              onClick={() => handleButtonClick("investmentSector")}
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
