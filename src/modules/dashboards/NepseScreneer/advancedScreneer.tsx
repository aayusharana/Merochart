import React, { useState } from "react";
import Selects from "@components/SelectField";
import FundamentalMetrics from "./FundamentalMetrics";
import { IoMdArrowDropup } from "react-icons/io";

const ScreneerAdvanced = () => {
  const [selectedValue, setSelectedValue] = useState<
    Record<string, { value: string; min: string; max: string }>
  >({});
  const [showRangeInputs, setShowRangeInputs] = useState<
    Record<string, boolean>
  >({});

  const rangeOptions = [
    { label: "Any", value: "Any" },
    { label: "Overbought (70+)", value: "overbought" },
    { label: "Neutral (30-70)", value: "neutral" },
    { label: "Oversold (-30)", value: "oversold" },
    
  ];

  const noRangeOptions = [
    { label: "Any", value: "Any" },
    { label: "Overbought (70+)", value: "overbought" },
    { label: "Neutral (30-70)", value: "neutral" },
    { label: "Oversold (-30)", value: "oversold" },
    
  ];

  const indicatorsWithRange = ["RSI", "MFI", "ATR"];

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

  const handleRangeChange = (
    key: string,
    type: "min" | "max",
    value: string
  ) => {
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
      <div className="grid grid-cols-6 gap-x-4 gap-y-4 mt-5">
        {/* <div>
          <label className="font-semibold text-sm mb-1">Price</label>
          <input
            className="w-full border border-gray-200 py-2 px-3 mt-2 rounded-md focus:outline-blue-300 focus:outline-1"
            placeholder="Any"
            onChange={(e) => handleSelectChange("SMA", e.target.value)}
          />
        </div> */}

        <div>
          <label className="font-semibold text-sm mb-1">Price</label>
          <input
            className="w-full border border-gray-200 py-[9px] px-3 mt-2 rounded-md focus:outline-blue-300 focus:outline-1"
            placeholder="Any"
            onChange={(e) => handleSelectChange("SMA", e.target.value)}
          />
        </div>
        <Selects
          label="EMA"
          placeholder="Any"
          onChange={(value) => handleSelectChange("EMA", value)}
          options={noRangeOptions}
        />
        <Selects
          label="Price > SMA"
          placeholder="ANY"
          onChange={(value) => handleSelectChange("Price > SMA", value)}
          options={noRangeOptions}
        />
        <Selects
          label="Price > EMA"
          placeholder="Any"
          onChange={(value) => handleSelectChange("Price > EMA", value)}
          options={noRangeOptions}
        />
      </div>
      <div className="font-bold mt-12 flex justify-center">
        Momentum And Technical
      </div>
      <div className="grid grid-cols-5 gap-x-4 gap-y-4 mt-5">
        {[
          "RSI",
          "RSI",
          "MACD VS Signal Line",
          "stochastic 14",
          "Bollinger Band(20)",
          "Average Directional Index",
          "Commodity Channel Index",
          "MFI",
        ].map((label) =>
          showRangeInputs[label] ? (
            <div
              key={label}
              className="flex flex-col space-y-2 mb-2 items-center"
            >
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
          ) : (
            <Selects
              key={label}
              label={label}
              placeholder="Any"
              onChange={(value) => handleSelectChange(label, value)}
              options={
                indicatorsWithRange.includes(label)
                  ? rangeOptions
                  : noRangeOptions
              }
            />
          )
        )}
      </div>
      <div className="font-bold p-2 mt-12 flex justify-center">
        Volatility And Strength Indicators
      </div>
      <div>
        <div className="grid grid-cols-5 gap-x-4 gap-y-4 mt-5">
          {showRangeInputs["ATR"] ? (
            <div className="flex flex-col space-y-2 mb-2 items-center">
              <label className="w-full font-semibold">ATR</label>
              <div className="flex space-x-2 w-full">
                <input
                  placeholder="Min"
                  className="w-16 border focus:outline-blue-300 focus:outline-1 border-gray-200 py-2 px-2 rounded-md"
                  type="number"
                  onChange={(e) =>
                    handleRangeChange("ATR", "min", e.target.value)
                  }
                />
                <input
                  placeholder="Max"
                  className="w-16 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-2 rounded-md"
                  type="number"
                  onChange={(e) =>
                    handleRangeChange("ATR", "max", e.target.value)
                  }
                />
                <button onClick={() => resetToSelectBox("ATR")}>
                  <IoMdArrowDropup size={20} />
                </button>
              </div>
            </div>
          ) : (
            <Selects
              label="ATR"
              placeholder="Any"
              onChange={(value) => handleSelectChange("ATR", value)}
              options={rangeOptions}
            />
          )}
          <Selects
            label="3 Month Beta"
            placeholder="Any"
            onChange={(value) => handleSelectChange("3 Month Beta", value)}
            options={noRangeOptions}
          />
          <Selects
            label="MFI-14"
            placeholder="Any"
            onChange={(value) => handleSelectChange("MFI-14", value)}
            options={noRangeOptions}
          />
        </div>
      </div>
      <div className="font-bold p-2 mt-12 flex justify-center">
        Volume And Market Activity
      </div>
      <div className="grid grid-cols-5 gap-x-4 gap-y-4 mt-5">
        <Selects
          label="LTP"
          placeholder="Any"
          onChange={(value) => handleSelectChange("LTP", value)}
          options={noRangeOptions}
        />
        <Selects
          label="Volume Surge"
          placeholder="Any"
          onChange={(value) => handleSelectChange("Volume Surge", value)}
          options={noRangeOptions}
        />
        <Selects
          label="OBV"
          placeholder="Any"
          onChange={(value) => handleSelectChange("OBV", value)}
          options={noRangeOptions}
        />
      </div>
      <div className="font-bold p-2 mt-12 flex justify-center">
        Support, Resistance And Price Levels
      </div>
      <div className="grid grid-cols-5 gap-x-4 gap-y-4 mt-5">
        <Selects
          label="50 Days volume High"
          placeholder="Any"
          onChange={(value) => handleSelectChange("50 Days volume High", value)}
          options={noRangeOptions}
        />
        <Selects
          label="50 Days volume Low"
          placeholder="Any"
          onChange={(value) => handleSelectChange("50 Days volume Low", value)}
          options={noRangeOptions}
        />
      </div>
      <FundamentalMetrics />
    </div>
  );
};

export default ScreneerAdvanced;
