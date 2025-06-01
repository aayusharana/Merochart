import { useState } from "react";

import Heading from "@/shared/components/Heading";
import Selects from "@/shared/components/SelectField";
import Investor from "../Investor";

interface InvestmentSectorForm {
  currentInvestmentSectors: string;
}
interface Option {
  label: string;
  value: string;
}

const InvestmentSectorCard = () => {
  const [data, setData] = useState<InvestmentSectorForm>({
    currentInvestmentSectors: "",
  });

  const [currentInvestmentSectors, setCurrentInvestmentSectors] = useState<
    Option[]
  >([
    { label: "Hedge Funds", value: "Hedge Funds" },
    { label: "Crowdfunding Investments", value: "Crowdfunding Investments" },
    { label: "Private Equity", value: "Private Equity" },
    { label: "Venture Capital", value: "Venture Capital" },
    { label: "Real Estate Investments", value: "Real Estate Investments" },
  ]);

  const [submittedData, setSubmittedData] = useState<string[]>([]);

  const handleSelectChange: (value: string) => void = (value) => {
    setData({ currentInvestmentSectors: value });
  };

  const handleSubmit = () => {
    if (data.currentInvestmentSectors) {
      setSubmittedData((prev) => [...prev, data.currentInvestmentSectors]);
      setData({ currentInvestmentSectors: "" });
    }
  };

  return (
    <div>
      <Heading title="Investment Sector">
        <div className="flex flex-col space-y-2">
          <Selects
            label="Current Investment Sectors"
            placeholder="Select Current Investment Sectors"
            value={data.currentInvestmentSectors}
            onChange={handleSelectChange}
            options={currentInvestmentSectors}
            showSearch
          />
          <Investor />
        </div>
      </Heading>
    </div>
  );
};

export default InvestmentSectorCard;
