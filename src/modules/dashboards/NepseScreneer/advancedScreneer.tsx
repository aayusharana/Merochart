import React, { useState } from "react";
import Selects from "@components/SelectField";
import InputField from "@components/ReusableInputs/InputFieldProps";
import FundamentalMetrics from "./FundamentalMetrics";
import { IoMdArrowDropup } from "react-icons/io";
import ScreenerTable from "./ScreenerTable";

const ScreneerAdvanced = () => {
  const [selectedValue, setSelectedValue] = useState<Record<string, { value: string; min: string; max: string }>>({});
  const [showRangeInputs, setShowRangeInputs] = useState<Record<string, boolean>>({});
  
  const options = [
    { label: "Any", value: "Any" },
    { label: "Overbought (70+)", value: "overbought" },
    { label: "Neutral (30-70)", value: "neutral" },
    { label: "Oversold (-30)", value: "oversold" },
    { label: "Select Range", value: "Select Range" },
  ];

  const handleSelectChange = (key: string, value: string) => {
    setSelectedValue((prev) => ({
      ...prev,
      [key]: { value, min: "", max: "" },
    }));
    if (value === "Select Range") {
      setShowRangeInputs((prev) => ({
        ...prev,
        [key]: true,
      }));
    } else {
      setShowRangeInputs((prev) => ({
        ...prev,
        [key]: false,
      }));
    }
  };

  const handleRangeChange = (key: string, type: "min" | "max", value: string) => {
    setSelectedValue((prev) => ({
      ...prev,
      [key]: { ...prev[key], [type]: value },
    }));
  };

  const resetToSelectBox = (key: string) => {
    setShowRangeInputs((prev) => ({
      ...prev,
      [key]: false,
    }));
  };

  return (
    <div>
      <div className="grid grid-cols-5 gap-x-4 gap-y-4 mt-6">
        <Selects
          label="SMA"
          placeholder="Any"
          onChange={(value) => handleSelectChange("SMA", value)}
          options={options}
        />
        <InputField
          label="Price"
          placeholder="Any"
          onChange={(e) => handleSelectChange("Price", e.target.value)}
        />
        <Selects
          label="Price"
          placeholder="Any"
          onChange={(value) => handleSelectChange("Price", value)}
          options={options}
        />
        <Selects
          label="EMA"
          placeholder="Any"
          onChange={(value) => handleSelectChange("EMA", value)}
          options={options}
        />
        <Selects
          label="Price > SMA"
          placeholder="ANY"
          onChange={(value) => handleSelectChange("Price > SMA", value)}
          options={options}
        />
        <Selects
          label="Price > EMA"
          placeholder="Any"
          onChange={(value) => handleSelectChange("Price > EMA", value)}
          options={options}
        />
      </div>
      <div className="font-bold mt-12">Momentum And Technical</div>
      <div className="grid grid-cols-5 gap-x-4 gap-y-4 mt-6">
        {[
          "RSI",
          "MACD VS Signal Line",
          "stochastic 14",
          "Bollinger Band(20)",
          "Average Directional Index",
          "Commodity Channel Index",
          "MFI",
        ].map((label) => (
          showRangeInputs[label] ? (
            <div key={label} className="flex flex-col space-y-2 mb-2 items-center">
              <label className="w-full font-semibold">{label}</label>
              <div className="flex space-x-2 w-full">
                <input
                  placeholder="Min"
                  className="w-16 border focus:outline-blue-300 focus:outline-1 border-gray-200 py-2 px-2 rounded-md"
                  type="number"
                  onChange={(e) => handleRangeChange(label, "min", e.target.value)}
                />
                <input
                  placeholder="Max"
                  className="w-16 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-2 rounded-md"
                  type="number"
                  onChange={(e) => handleRangeChange(label, "max", e.target.value)}
                />
                <button onClick={() => resetToSelectBox(label)}>
                  <IoMdArrowDropup size={20} />
                </button>
              </div>
            </div>
          ) : (
            <Selects
              key={label}
              label={label}
              placeholder="Any"
              onChange={(value) => handleSelectChange(label, value)}
              options={options}
            />
          )
        ))}
      </div>
      <div className="font-bold p-2 mt-12">Volatility & Strength Indicators</div>
      <div>
        <div className="grid grid-cols-5 gap-x-4 gap-y-4 mt-6">
          <Selects
            label="ATR"
            placeholder="Any"
            onChange={(value) => handleSelectChange("ATR", value)}
            options={options}
          />
          <Selects
            label="3 Month Beta"
            placeholder="Any"
            onChange={(value) => handleSelectChange("3 Month Beta", value)}
            options={options}
          />
          <Selects
            label="MFI-14"
            placeholder="Any"
            onChange={(value) => handleSelectChange("MFI-14", value)}
            options={options}
          />
        </div>
      </div>
      <div className="font-bold p-2 mt-12">Volume & Market Activity</div>
      <div className="grid grid-cols-5 gap-x-4 gap-y-4 mt-6">
        <Selects
          label="LTP"
          placeholder="Any"
          onChange={(value) => handleSelectChange("LTP", value)}
          options={options}
        />
        <Selects
          label="Volume Surge"
          placeholder="Any"
          onChange={(value) => handleSelectChange("Volume Surge", value)}
          options={options}
        />
        <Selects
          label="OBV"
          placeholder="Any"
          onChange={(value) => handleSelectChange("OBV", value)}
          options={options}
        />
      </div>
      <div className="font-bold p-2 mt-12">Support, Resistance & Price Levels</div>
      <div className="grid grid-cols-5 gap-x-4 gap-y-4 mt-6">
        <Selects
          label="50 Days volume High"
          placeholder="Any"
          onChange={(value) => handleSelectChange("50 Days volume High", value)}
          options={options}
        />
        <Selects
          label="50 Days volume Low"
          placeholder="Any"
          onChange={(value) => handleSelectChange("50 Days volume Low", value)}
          options={options}
        />
      </div>
      <FundamentalMetrics />
      <ScreenerTable/>
    </div>
  );
};

export default ScreneerAdvanced;