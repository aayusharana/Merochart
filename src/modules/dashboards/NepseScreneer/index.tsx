import { useState, useEffect } from "react";
import Buttons from "@/shared/components/Button";
import AppCard from "@crema/components/AppCard";
import { FaRegSave, FaSearch } from "react-icons/fa";
import { IoSaveOutline } from "react-icons/io5";
import Selects from "@/shared/components/SelectField";
import { RxReset } from "react-icons/rx";
import ScreneerAdvanced from "./advancedScreneer";
import ScreenerTable from "./ScreenerTable";
import { AllData, ScreenerData } from "./ScreenerTable/ScreenerData";

const NepseScreneer = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const [tableData, setTableData] = useState([]);

  useEffect(() => {}, []);

  const handleSelectChange = (value: string) => {
    setSelectedValue(value);

    if (value) {
      const filteredData = ScreenerData.filter(
        (item) => item.sector.toLowerCase() === value.toLowerCase(),
      );
      console.log("Selected Sector:", value);
      console.log("Filtered Data:", filteredData);
      setTableData(filteredData);
    } else {
      setTableData([]);
    }
  };

  const handleReset = () => {
    setSelectedValue("");
    setTableData([]);
  };

  return (
    <div>
      <AppCard>
        <div className="flex flex-row items-center justify-between px-4 py-2">
          <h3 className="self-start flex items-center gap-2">
            <FaSearch /> Screener
          </h3>
          <div className="flex items-center space-x-8">
            <Buttons
              color="primary"
              label="Save Template"
              htmlType="submit"
              icon={<FaRegSave className="mr-2" />}
            />
            <Buttons
              color="primary"
              label="Load Template"
              htmlType="submit"
              icon={<IoSaveOutline className="mr-2" />}
            />
            <div className="w-48 ml-8">
              <Selects
                placeholder="All Sectors"
                onChange={handleSelectChange}
                options={AllData.map((item) => ({
                  value: item.symbol,
                  label: item.symbol,
                }))}
              />
            </div>
            <Buttons
              color="primary"
              label="Reset"
              htmlType="submit"
              onClick={handleReset}
              icon={<RxReset className="mr-2" />}
            />
          </div>
        </div>
        <h3 className="relative inline-block text-black font-bold mt-20 after:block after:h-[1px] after:w-full after:bg-black after:mt-1">
          Trend And Moving Averages
        </h3>
        <ScreneerAdvanced />
      </AppCard>
      <ScreenerTable data={tableData} />
    </div>
  );
};

export default NepseScreneer;
