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
  const [selectedTable, setSelectedTable] = useState<"capital" | "investmentSector" | null>(null); 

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
    {
      title: "Capital Type",
      dataIndex: "capitalType",
      key: "capitalType",
    },
    {
      title: "Source",
      dataIndex: "source",
      key: "source",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
    },
    {
      title: "Remarks",
      dataIndex: "remarks",
      key: "remarks",
    },
    {
      title: "Interest Rate",
      dataIndex: "hasInterestRate",
      key: "hasInterestRate",
      render: (hasInterestRate) => (hasInterestRate ? "Yes" : "No"),
    },
  ];

  const columnsForInvestmentSector = [
    {
      title: "Investment Sector Type",
      dataIndex: "investmentSectorType",
      key: "investmentSectorType",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
    },
    {
      title: "Interest %",
      dataIndex: "interestPercentage",
      key: "interestPercentage",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-gray-100">
   <div>
   {selectedTable === "capital" && capitalData.length > 0 && (
        <DataTables columns={columnsForCapital} data={capitalData} />
      )}
   </div>
      <div>
      {selectedTable === "investmentSector" && investmentSectorData.length > 0 && (
        <DataTables columns={columnsForInvestmentSector} data={investmentSectorData} />
      )}

      </div>
      
      <div
        className={`mt-8 w-64 text-center ${
          capitalData.length > 0 || investmentSectorData.length > 0 ? "mt-auto" : ""
        }`}
      >
        <div className="text-xl mb-4">
          {capitalData.length > 0 || investmentSectorData.length > 0
            ? "Enter your capital to get started "
            : "Enter your Investment  Plan sector wise"}
        </div>
        <Buttons
          color="success"
          label="Add Capital"
          variant=""
          onClick={() => {
            setSelectedTable("capital");
            handleButtonClick("capital");
          }}
          className="w-40 h-11 bg-green-500 text-white rounded hover:bg-green-600 transition"
        />
      </div>

      <div
        className={`mt-8 w-64 text-center ${
          capitalData.length > 0 || investmentSectorData.length > 0 ? "mt-auto" : ""
        }`}
      >
        <div className="text-xl mb-4">
          {capitalData.length > 0 || investmentSectorData.length > 0
            ? "Plan your investments by sector"
            : "Enter your investment plan sector-wise"}
        </div>
        <Buttons
          color="success"
          label="Add Investment Sector"
          variant=""
          onClick={() => {
            setSelectedTable("investmentSector");
            handleButtonClick("investmentSector");
          }}
          className="w-40 h-11 bg-green-500 text-white rounded hover:bg-green-600 transition"
        />
      </div>

     
      <ThirdModel
        isOpen={isThirdModelOpen}
        onClose={() => {
          setIsThirdModelOpen(false);
          setSelectedModalType(null);
        }}
      >
        {selectedModalType === "capital" && <AddCapitalForm onSubmit={handleFormSubmit} />}
        {selectedModalType === "investmentSector" && <AddInvestmentSectorForm onSubmit={handleFormSubmit} />}
      </ThirdModel>
    </div>
  );
};

export default CapitalPage;