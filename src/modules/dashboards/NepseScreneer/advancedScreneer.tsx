// import React, { useState } from "react";
// import FundamentalMetrics from "./FundamentalMetrics";
// import { IoMdArrowDropup } from "react-icons/io";
// import Selects from "@components/SelectField";
// import TrendAndMovingAverages from "./TrendAndMovingAverages";



// const ScreneerAdvanced = () => {
//   const [showRangeInputs, setShowRangeInputs] = useState({});
//   const [inputValues, setInputValues] = useState({});

//   const newOptions = [
//     { label: "Any", value: "Any" },
//     { label: "Below", value: "Below" },
//     { label: "Above", value: "Above" },
//   ];

//   const MACD = [
//     { label: "Any", value: "Any" },
//     { label: "Bullish", value: "Bullish" },
//     { label: "Bearish", value: "Bearish" },
//   ];
//   const stochastic = [
//     { label: "Any", value: "Any" },
//     { label: "Overbought", value: "Overbought" },
//     { label: "Oversold", value: "Oversold" },
//   ];
//   const BollingerBand = [
//     { label: "Any", value: "Any" },
//     { label: "Above upper band", value: "Above upper band" },
//     { label: "below lower band", value: "below lower band" },
//     { label: "between band", value: "between band" },
//   ];
//   const ADX = [
//     { label: "Any", value: "Any" },
//     { label: "Strong Trend(Above 25)", value: "Strong Trend(Above 25)" },
//     { label: "Weak Trend(Below 25)", value: "Weak Trend(Below 25)" },
//   ];
//   const CCI = [
//     { label: "Any", value: "Any" },
//     { label: "Above 100", value: "Above 100" },
//     { label: "Below 100", value: "Below 100" },
//   ];

//   const MFI = [
//     { label: "Any", value: "Any" },
//     { label: "Select Range", value: "Select Range" },
//   ];

//   const Beta = [
//     { label: "Any", value: "Any" },
//     { label: "High Volatility  Above 1", value: "High Volatility  Above 1" },
//     { label: "High Volatility  Below 1", value: "High Volatility  Below 1" },
//     { label: "Average", value: "Average" },
//   ];
//   const OBV = [
//     { label: "Any", value: "Any" },
//     { label: "Rising", value: "Rising" },
//     { label: "Falling", value: "Falling" },
//   ];

//   const week = [
//     { label: "Any", value: "Any" },
//     { label: "Yes(Within5%)", value: "Yes(Within5%)" },
//     { label: "Yes(Within10%)", value: "Yes(Within10%)" },
//     { label: "No", value: "No" },
//     { label: "Yes(Within...%)", value: "Yes(Within...%)" },
//   ];
//   const volume = [
//     { label: "Any", value: "Any" },
//     { label: "Yes", value: "Yes" },
//     { label: "No", value: "No" },
//   ];

//   const LTP = [
//     { label: "Any", value: "Any" },
//     { label: "Above", value: "Above" },
//     { label: "Below", value: "Below" },
//     { label: "User defined", value: "User defined" },
//   ];

//   const handleSelectChange = (key, value) => {
//     setShowRangeInputs((prev) => ({
//       ...prev,
//       [key]: value === "Select Range" || value === "User defined",
//     }));
//   };

//   const handleInputChange = (key, type, value) => {
//     setInputValues((prev) => ({
//       ...prev,
//       [key]: {
//         ...prev[key],
//         [type]: value,
//       },
//     }));
//   };

//   const resetToSelectBox = (key) => {
//     setShowRangeInputs((prev) => ({
//       ...prev,
//       [key]: false,
//     }));
//   };

//   return (
//     <div>
//       <TrendAndMovingAverages />
     
     
//       <h3 className="relative inline-block text-black font-bold mt-20 after:block after:h-[1px] after:w-full after:bg-black after:mt-1">
//       Momentum & Technical Indicators
// </h3>

//       <div className="grid grid-cols-4 gap-x-4 gap-y-4 mt-5">
//         <Selects
//           label="RSI"
//           placeholder="Any"
//           onChange={(value) => handleSelectChange("RSI", value)}
//           options={newOptions}
//         />
//         <Selects
//           label="MACD VS Signal Line"
//           placeholder="Any"
//           onChange={(value) => handleSelectChange("MACD VS Signal Line", value)}
//           options={MACD}
//         />

//         <Selects
//           label="stochastic 14"
//           placeholder="Any"
//           onChange={(value) => handleSelectChange("stochastic 14", value)}
//           options={stochastic}
//         />
//         <Selects
//           label="Bollinger Band(20)"
//           placeholder="Any"
//           onChange={(value) => handleSelectChange("Bollinger Band(20)", value)}
//           options={BollingerBand}
//         />

//         <Selects
//           label="ADX"
//           placeholder="Any"
//           onChange={(value) =>
//             handleSelectChange("Average Directional Index", value)
//           }
//           options={ADX}
//         />
//         <Selects
//           label="CCI"
//           placeholder="Any"
//           onChange={(value) =>
//             handleSelectChange("Commodity Channel Index", value)
//           }
//           options={CCI}
//         />

//         {showRangeInputs["MFI"] ? (
//           <div className="flex flex-col space-y-2 mb-2 items-center">
//             <label className="w-full font-semibold">MFI</label>
//             <div className="flex space-x-2 w-full">
//               <input
//                 placeholder="Enter Value"
//                 className="w-32 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-3 rounded-md"
//                 type="number"
//                 onChange={(e) =>
//                   handleInputChange("MFI", "value", e.target.value)
//                 }
//               />
//               <button onClick={() => resetToSelectBox("MFI")}>
//                 <IoMdArrowDropup size={20} />
//               </button>
//             </div>
//           </div>
//         ) : (
//           <Selects
//             label="MFI"
//             placeholder="Any"
//             onChange={(value) => handleSelectChange("MFI", value)}
//             options={LTP}
//           />
//         )}
//       </div>


// <h3 className="relative inline-block text-black font-bold mt-20 after:block after:h-[1px] after:w-full after:bg-black after:mt-1">
// Volatility And Strength 
// </h3>
//       <div>
//         <div className="grid grid-cols-4 gap-x-4 gap-y-4 mt-5">
//           {showRangeInputs["ATR"] ? (
//             <div className="flex flex-col space-y-2 mb-2 items-center">
//               <label className="w-full font-semibold">ATR</label>
//               <div className="flex space-x-2 w-full">
//                 <input
//                   placeholder="Min"
//                   className="w-16 border focus:outline-blue-300 focus:outline-1 border-gray-200 py-2 px-2 rounded-md"
//                   type="number"
//                   onChange={(e) =>
//                     handleInputChange("ATR", "min", e.target.value)
//                   }
//                 />
//                 <input
//                   placeholder="Max"
//                   className="w-16 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-2 rounded-md"
//                   type="number"
//                   onChange={(e) =>
//                     handleInputChange("ATR", "max", e.target.value)
//                   }
//                 />
//                 <button onClick={() => resetToSelectBox("ATR")}>
//                   <IoMdArrowDropup size={20} />
//                 </button>
//               </div>
//             </div>
//           ) : (
//             <Selects
//               label="ATR"
//               placeholder="Any"
//               onChange={(value) => handleSelectChange("ATR", value)}
//               options={MFI}
//             />
//           )}
//           <Selects
//             label="3 Month Beta"
//             placeholder="Any"
//             onChange={(value) => handleSelectChange("3 Month Beta", value)}
//             options={Beta}
//           />
//           <Selects
//             label="MFI-14"
//             placeholder="Any"
//             onChange={(value) => handleSelectChange("MFI-14", value)}
//             options={stochastic}
//           />
//         </div>
//       </div>
    

// <h3 className="relative inline-block text-black font-bold mt-20 after:block after:h-[1px] after:w-full after:bg-black after:mt-1">
// Volume And Market Activity
// </h3>


//       <div className="grid items-baseline grid-cols-4 gap-x-4 gap-y-4 mt-5">
//         {showRangeInputs["LTP"] ? (
//           <div className="flex flex-col space-y-2 mb-2 items-center">
//             <label className="w-full font-semibold">LTP</label>
//             <div className="flex space-x-2 w-full">
//               <input
//                 placeholder="Enter Value"
//                 className="w-32 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-3 rounded-md"
//                 type="number"
//                 onChange={(e) =>
//                   handleInputChange("LTP", "value", e.target.value)
//                 }
//               />
//               <button onClick={() => resetToSelectBox("LTP")}>
//                 <IoMdArrowDropup size={20} />
//               </button>
//             </div>
//           </div>
//         ) : (
//           <Selects
//             label="LTP"
//             placeholder="Any"
//             onChange={(value) => handleSelectChange("LTP", value)}
//             options={LTP}
//           />
//         )}

      
//         <Selects
//           label="On-Balance Volume (OBV) Trend"
//           placeholder="Any"
//           onChange={(value) => handleSelectChange("OBV", value)}
//           options={OBV}
//         />
//           <Selects
//           label="Volume Surge(Today's Volume > 1.5x 10-day Avg Volume)"
//           placeholder="Any"
//           onChange={(value) => handleSelectChange("Volume Surge", value)}
//           options={volume}
//         />
//       </div>
     
//       <h3 className="relative inline-block text-black font-bold mt-20 after:block after:h-[1px] after:w-full after:bg-black after:mt-1">
//       Support, Resistance And Price Levels
// </h3>


//       <div className="grid grid-cols-4 gap-x-4 gap-y-4 mt-5">
//         <Selects
//           label="50 Days volume High"
//           placeholder="Any"
//           onChange={(value) => handleSelectChange("50 Days volume High", value)}
//           options={week}
//         />
//         <Selects
//           label="50 Days volume Low"
//           placeholder="Any"
//           onChange={(value) => handleSelectChange("50 Days volume Low", value)}
//           options={week}
//         />
//       </div>
//       <FundamentalMetrics/>
//     </div>
//   );
// };

// export default ScreneerAdvanced;



import React, { useState } from "react";
import { QueryBuilder, RuleGroupType } from "react-querybuilder";
import "react-querybuilder/dist/query-builder.css";
import FundamentalMetrics from "./FundamentalMetrics";

const ScreneerAdvanced = () => {
  const [query, setQuery] = useState<RuleGroupType>({
    combinator: "and",
    rules: [],
  });

  const newOptions = [
    { label: "Any", value: "Any" },
    { label: "Below", value: "Below" },
    { label: "Above", value: "Above" },
  ];

  const MACD = [
    { label: "Any", value: "Any" },
    { label: "Bullish", value: "Bullish" },
    { label: "Bearish", value: "Bearish" },
  ];

  const stochastic = [
    { label: "Any", value: "Any" },
    { label: "Overbought", value: "Overbought" },
    { label: "Oversold", value: "Oversold" },
  ];

  const BollingerBand = [
    { label: "Any", value: "Any" },
    { label: "Above upper band", value: "Above upper band" },
    { label: "below lower band", value: "below lower band" },
    { label: "between band", value: "between band" },
  ];

  const ADX = [
    { label: "Any", value: "Any" },
    { label: "Strong Trend(Above 25)", value: "Strong Trend(Above 25)" },
    { label: "Weak Trend(Below 25)", value: "Weak Trend(Below 25)" },
  ];

  const CCI = [
    { label: "Any", value: "Any" },
    { label: "Above 100", value: "Above 100" },
    { label: "Below 100", value: "Below 100" },
  ];

  const MFI = [
    { label: "Any", value: "Any" },
    { label: "Select Range", value: "Select Range" },
  ];

  const Beta = [
    { label: "Any", value: "Any" },
    { label: "High Volatility  Above 1", value: "High Volatility  Above 1" },
    { label: "High Volatility  Below 1", value: "High Volatility  Below 1" },
    { label: "Average", value: "Average" },
  ];

  const OBV = [
    { label: "Any", value: "Any" },
    { label: "Rising", value: "Rising" },
    { label: "Falling", value: "Falling" },
  ];

  const week = [
    { label: "Any", value: "Any" },
    { label: "Yes(Within5%)", value: "Yes(Within5%)" },
    { label: "Yes(Within10%)", value: "Yes(Within10%)" },
    { label: "No", value: "No" },
    { label: "Yes(Within...%)", value: "Yes(Within...%)" },
  ];

  const volume = [
    { label: "Any", value: "Any" },
    { label: "Yes", value: "Yes" },
    { label: "No", value: "No" },
  ];

  const LTP = [
    { label: "Any", value: "Any" },
    { label: "Above", value: "Above" },
    { label: "Below", value: "Below" },
    { label: "User defined", value: "User defined" },
  ];

  
  const fields = [
    { name: "newOptions", label: "New Options", options: newOptions },
    { name: "MACD", label: "MACD", options: MACD },
    { name: "stochastic", label: "Stochastic", options: stochastic },
    { name: "BollingerBand", label: "Bollinger Band", options: BollingerBand },
    { name: "ADX", label: "ADX", options: ADX },
    { name: "CCI", label: "CCI", options: CCI },
    { name: "MFI", label: "MFI", options: MFI },
    { name: "Beta", label: "Beta", options: Beta },
    { name: "OBV", label: "OBV", options: OBV },
    { name: "week", label: "Week", options: week },
    { name: "volume", label: "Volume", options: volume },
    { name: "LTP", label: "LTP", options: LTP },
  ];

  return (
    <div>
      <QueryBuilder fields={fields} query={query} onQueryChange={setQuery} />
      <FundamentalMetrics/>
    </div>
  );
};

export default ScreneerAdvanced;


