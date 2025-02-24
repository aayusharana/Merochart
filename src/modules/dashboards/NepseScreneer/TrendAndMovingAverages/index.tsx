// import React, { useState } from "react";
// import Selects from "@components/SelectField";

// const TrendAndMovingAverages = () => {
//   const [selectedValue, setSelectedValue] = useState<
//     Record<string, { value: string; min: string; max: string }>
//   >({});
//   const [customValue, setCustomValue] = useState<Record<string, string>>({});

//   const newOptions = [
//     { label: "Any", value: "Any" },
//     { label: "Below", value: "Below" },
//     { label: "Above", value: "Above" },
//   ];

//   const newOptions2 = [
//     { label: "Any", value: "Any" },
//     { label: "9", value: "9" },
//     { label: "21", value: "21" },
//     { label: "50", value: "50" },
//     { label: "100", value: "100" },
//     { label: "200", value: "200" },
//     { label: "400", value: "400" },
//     { label: "800", value: "800" },
//     { label: "User defined", value: "User defined" },
//   ];

//   const handleSelectChanges = (field: string, value: string) => {
//     setSelectedValue((prev) => ({
//       ...prev,
//       [field]:
//         value === "User defined" ? { value, min: "", max: "" } : { value },
//     }));
//   };

//   const handleInputChange = (
//     field: string,
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     setCustomValue((prev) => ({
//       ...prev,
//       [field]: event.target.value,
//     }));
//   };

//   return (
//     <div>
//       <div className="flex gap-3">
//      <div className="flex items-center gap-x-2 gap-y-2 mt-5 font-semibold">
//         <span>Price</span>
//         <Selects
//           className="w-[150px]"
//           options={newOptions}
//           placeholder="Any"
//           onChange={(value) => handleSelectChanges("price1", value)}
//         />
//         {selectedValue["price2"]?.value === "User defined" ? (
//           <input
//             type="number"
//             className="w-48 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-[9px] mt-2 px-3 rounded-md"
//             placeholder="Enter Value"
//             value={customValue["price2"] || ""}
//             onChange={(e) => handleInputChange("price2", e)}
//           />
//         ) : (
//           <Selects
//             className="w-[150px]"
//             label=""
//             options={newOptions2}
//             placeholder="Any"
//             onChange={(value) => handleSelectChanges("price2", value)}
//           />
//         )}
//         <span>SMA</span>
//       </div>

//        <div className="flex items-center gap-x-2 gap-y-2 mt-5 font-semibold">
//         <span>Price</span>
//         <Selects
//           className="w-[150px]"
//           options={newOptions}
//           placeholder="Any"
//           onChange={(value) => handleSelectChanges("price3", value)}
//         />
//         {selectedValue["price3"]?.value === "User defined" ? (
//           <input
//             type="number"
//             className="w-48 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-3 px-3 rounded-md"
//             placeholder="Enter Value"
//             value={customValue["price3"] || ""}
//             onChange={(e) => handleInputChange("price3", e)}
//           />
//         ) : (
//           <Selects
//             className="w-[150px]"
//             label=""
//             options={newOptions2}
//             placeholder="Any"
//             onChange={(value) => handleSelectChanges("price3", value)}
//           />
//         )}
//         <span>VWAP</span>
//       </div>
//       </div>

//       <div className="flex items-center gap-x-2 gap-y-2 mt-5 font-semibold">
//         <span>Price</span>
//         <Selects
//           className="w-[150px]"
//           options={newOptions}
//           placeholder="Any"
//           onChange={(value) => handleSelectChanges("price4", value)}
//         />
//         {selectedValue["price4"]?.value === "User defined" ? (
//           <input
//             type="number"
//             className="w-48 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-3 rounded-md"
//             placeholder="Enter Value"
//             value={customValue["price4"] || ""}
//             onChange={(e) => handleInputChange("price4", e)}
//           />
//         ) : (
//           <Selects
//             className="w-[150px]"
//             label=""
//             options={newOptions2}
//             placeholder="Any"
//             onChange={(value) => handleSelectChanges("price4", value)}
//           />
//         )}
//         <span>EMA</span>
//       </div>

//       <div className="flex items-center gap-x-2 gap-y-2 mt-4 font-semibold">
//         <div className="ml-12 flex items-center gap-2 font-semibold">
//           {selectedValue["price5"]?.value === "User defined" ? (
//             <input
//               type="number"
//               className="w-32 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-3 rounded-md"
//               placeholder="Enter Value"
//               value={customValue["price5"] || ""}
//               onChange={(e) => handleInputChange("price5", e)}
//             />
//           ) : (
//             <Selects
//               className="w-[150px]"
//               label=""
//               options={newOptions2}
//               placeholder="Any"
//               onChange={(value) => handleSelectChanges("price5", value)}
//             />
//           )}
//           <span>EMA</span>

//           {selectedValue["price6"]?.value === "User defined" ? (
//             <input
//               type="number"
//               className="w-32 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-3 rounded-md"
//               placeholder="Enter Value"
//               value={customValue["price6"] || ""}
//               onChange={(e) => handleInputChange("price6", e)}
//             />
//           ) : (
//             <Selects
//               className="w-[150px]"
//               label=""
//               options={newOptions}
//               placeholder="Any"
//               onChange={(value) => handleSelectChanges("price6", value)}
//             />
//           )}

//           {selectedValue["price7"]?.value === "User defined" ? (
//             <input
//               type="number"
//               className="w-32 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-3 rounded-md"
//               placeholder="Enter Value"
//               value={customValue["price7"] || ""}
//               onChange={(e) => handleInputChange("price7", e)}
//             />
//           ) : (
//             <Selects
//               className="w-[150px]"
//               label=""
//               options={newOptions2}
//               placeholder="Any"
//               onChange={(value) => handleSelectChanges("price7", value)}
//             />
//           )}

//           <span>EMA</span>
//         </div>
//       </div>

//       <div className="flex items-center gap-x-2 gap-y-2 mt-4 font-semibold">
//         <div className="ml-12 flex items-center gap-2 font-semibold">
//           {selectedValue["price8"]?.value === "User defined" ? (
//             <input
//               type="number"
//               className="w-32 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-3 rounded-md"
//               placeholder="Enter Value"
//               value={customValue["price8"] || ""}
//               onChange={(e) => handleInputChange("price8", e)}
//             />
//           ) : (
//             <Selects
//               className="w-[150px]"
//               label=""
//               options={newOptions2}
//               placeholder="Any"
//               onChange={(value) => handleSelectChanges("price8", value)}
//             />
//           )}
//           <span>SMA</span>

//           {selectedValue["price9"]?.value === "User defined" ? (
//             <input
//               type="number"
//               className="w-32 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-3 rounded-md"
//               placeholder="Enter Value"
//               value={customValue["price9"] || ""}
//               onChange={(e) => handleInputChange("price9", e)}
//             />
//           ) : (
//             <Selects
//               className="w-[150px]"
//               label=""
//               options={newOptions}
//               placeholder="Any"
//               onChange={(value) => handleSelectChanges("price9", value)}
//             />
//           )}

//           {selectedValue["price10"]?.value === "User defined" ? (
//             <input
//               type="number"
//               className="w-32 focus:outline-blue-300 focus:outline-[0.5px] border border-gray-200 py-2 px-3 rounded-md"
//               placeholder="Enter Value"
//               value={customValue["price10"] || ""}
//               onChange={(e) => handleInputChange("price10", e)}
//             />
//           ) : (
//             <Selects
//               className="w-[150px]"
//               label=""
//               options={newOptions2}
//               placeholder="Any"
//               onChange={(value) => handleSelectChanges("price10", value)}
//             />
//           )}

//           <span>SMA</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TrendAndMovingAverages;



import React, { useState } from "react";
import QueryBuilder from "react-querybuilder"; 
import  RuleGroupType from "react-querybuilder";
import "react-querybuilder/dist/query-builder.css";

const TrendAndMovingAverages = () => {
  const [query, setQuery] = useState<RuleGroupType>({
    combinator: "and",
    rules: [],
  });

  const fields = [
    { name: "price", label: "Price", inputType: "select", values: ["Any", "Below", "Above"] },
    { name: "sma", label: "SMA", inputType: "select", values: ["Any", "9", "21", "50", "100", "200", "User defined"] },
    { name: "ema", label: "EMA", inputType: "select", values: ["Any", "9", "21", "50", "100", "User defined"] },
    { name: "vwap", label: "VWAP", inputType: "select", values: ["Any", "9", "21", "50", "100", "User defined"] },
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4"></h2>
      <QueryBuilder 
        // query={query} 
        onQueryChange={setQuery} 
        fields={fields}
      />
      {/* <pre className="mt-4 p-2 bg-gray-100 border">{JSON.stringify(query, null, 2)}</pre> */}
    </div>
  );
};

export default TrendAndMovingAverages;
