import React, { useState } from "react";
import { IoMdArrowDropup } from "react-icons/io";
import Selects from "@/shared/components/SelectField";

const FundamentalMetrics = () => {
  const [selectedValues, setSelectedValues] = useState({});
  const [showRangeInputs, setShowRangeInputs] = useState({});

  const options = [
    { label: "Any", value: "Any" },
    { label: "Select Range", value: "Select Range" },
  ];

  const Cap = [
    { label: "Any", value: "Any" },
    { label: "Large", value: "Large" },
    { label: "Middle", value: "Middle" },
    { label: "Small", value: "Small" },
  ];

  const handleSelectChange = (key, value) => {
    setSelectedValues((prev) => ({
      ...prev,
      [key]: { value, min: "", max: "" },
    }));
    setShowRangeInputs((prev) => ({
      ...prev,
      [key]: value === "Select Range",
    }));
  };

  const handleRangeChange = (key, type, value) => {
    setSelectedValues((prev) => ({
      ...prev,
      [key]: { ...prev[key], [type]: value },
    }));
  };

  const resetToSelectBox = (key) => {
    setShowRangeInputs((prev) => ({
      ...prev,
      [key]: false,
    }));

    setSelectedValues((prev) => ({
      ...prev,
      [key]: { value: "", min: "", max: "" },
    }));
  };

  return (
    <div>
      <h3 className="relative inline-block text-black font-bold mt-20 after:block after:h-[1px] after:w-full after:bg-black after:mt-1">
        Fundamental Metrics
      </h3>

      <div className="grid grid-cols-4 gap-x-4 gap-y-4 mt-5">
        {["PB Ratio", "Dividend Yield%", "EPS", "ROE%", "Revenue Growth"].map(
          (label) => (
            <div key={label} className="flex flex-col">
              {!showRangeInputs[label] ? (
                <Selects
                  label={label}
                  placeholder="Any"
                  onChange={(value) => handleSelectChange(label, value)}
                  options={options}
                />
              ) : (
                <div className="flex flex-col space-y-2 mb-2 items-center">
                  <label className="w-full font-semibold">{label}</label>
                  <div className="flex space-x-2 w-full">
                    <input
                      placeholder="Min"
                      className="w-16 border focus:outline-blue-300 focus:outline-1 border-gray-200 py-2 px-2 rounded-md"
                      type="number"
                      onChange={(e) =>
                        handleRangeChange(label, "min", e.target.value)
                      }
                    />
                    <input
                      placeholder="Max"
                      className="w-16 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-2 rounded-md"
                      type="number"
                      onChange={(e) =>
                        handleRangeChange(label, "max", e.target.value)
                      }
                    />
                    <button onClick={() => resetToSelectBox(label)}>
                      <IoMdArrowDropup size={20} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        )}
        <Selects
          label="Market Cap"
          placeholder="Any"
          onChange={(value) => handleSelectChange("Market Cap", value)}
          options={Cap}
        />
      </div>
    </div>
  );
};

export default FundamentalMetrics;
