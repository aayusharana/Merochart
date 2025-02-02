// import { useState } from "react";
// import Selects from "@components/SelectField";

// const StocksScreener = () => {
//   const [selectedValues, setSelectedValues] = useState<{ [key: string]: string }>({});

//   const options = [
//     { label: "Overbought (70+)", value: "overbought" },
//     { label: "Neutral (30-70)", value: "neutral" },
//     { label: "Oversold (-30)", value: "oversold" },
//   ];

//   const handleSelectChange = (key: string, value: string) => {
//     setSelectedValues((prev) => ({ ...prev, [key]: value }));
//   };

//   const selectFields = [
//     "RSI 14",
//     "MACD VS Signal Line",
//     "Price > 200 SMA",
//     "5 SMA > 20SMA",
//     "Bollinger Band(20)",
//     "Stochastic 14",
//     "Price > 20SMA",
//     "Price > 50SMA",
//     "MFI 14",
//     "3 Month Beta",
//     "Gross Profit Margin",
//     "Operating Margin",
//     "Net Margin",
//     "Pretax Profit Margin",
//     "F Score",
//     "G Score",
//     "Z Score",
//     "ROIC",
//     "Price to Cash Flow",
//     "EB/EBIT",
//     "PS Ratio",
//     "Asset Turnover",
//     "Equity Ratio 3-5Yrs CAGR",
//     "EPS Growth 3-5Yrs CAG",
//     "Current Ratio",
//     "Average Dividend (3-5Yrs)",
//     "PE Ratio(3-5Yrs)",
//     "Size",
//     "Total Float",
//     "Equity Growth",
//     "PE",
//     "PB",
//     "PEG",
//     "ROE",
//     "ROA",
//     "Dividend Yield",
//     "Paid Up Capital",
//     "EPS",
//     "Book Value",
//     "YOY Profit Growth",
//     "Debt to Equity",
//     "Payout Ratio(%)",
//     "One Year Beta",
//     "One Week Float Turnover",
//     "3 Year Beta",
//     "50 Day Relative Volume",
//     "Volume Crossover",
//     "Relative Strength",
//   ];

//   return (
//     <div className="mt-16">
//       <div className="grid grid-cols-4 gap-x-4 gap-y-4">
//         {selectFields.map((field) => (
//           <Selects
//             key={field}
//             label={field}
//             placeholder="ANY"
//             onChange={(value) => handleSelectChange(field, value)}
//             options={options}
//             className={`${selectedValues[field] ? "bg-yellow-400" : ""}`} 
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default StocksScreener;

