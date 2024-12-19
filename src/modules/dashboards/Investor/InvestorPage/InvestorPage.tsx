// import React, { useState } from "react";
// import Buttons from "@components/Button";
// import { ThirdModel } from "@components/Modal/ModelSize";
// import InvestorForm from "./Investorform";
// import { FaPlus } from "react-icons/fa";
// import AppCard from "@crema/components/AppCard";
// import IncomeTable from "../../Financial/Income/IncomeTable";

// interface NewInvestor {
//   firstName: string;
//   lastName: string;
//   investorType: string;
//   remark: string;
//   isPrimaryInvestor: boolean;
// }

// interface Investor extends NewInvestor {
//   key: string;
//   tags: string[];
// }

// const InvestorPage: React.FC = () => {
//   const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
//   const [investorData, setInvestorData] = useState<Investor[]>([]);

//   const addInvestor = (newInvestor: NewInvestor) => {
//     setInvestorData([
//       ...investorData,
//       {
//         ...newInvestor,
//         key: (investorData.length + 1).toString(),
//         tags: newInvestor.isPrimaryInvestor ? ["primary"] : [],
//       },
//     ]);
//     setIsThirdModelOpen(false);

//     const handleView = (record: any) => {
//       console.log("View record:", record);
//     };
    
//     const handleEdit = (record: any) => {
//       console.log("Edit record:", record);
//     };
//     const handleDelete = (id: number) => {
//       setInvestorData(investorData.filter((investor) => investor.key !== id.toString()));
//     };

//   };

//   return (
//     <AppCard
//       className="flex justify-center my-2 transition-all duration-300 ease-in-out"
//       style={{
//         height: investorData.length > 0 ? "auto" : "350px",
   
//       }}
//     >
//       <div className="flex flex-col items-center justify-center p-6 h-[350px]">
//         {investorData.length === 0 && (
//           <div className="text-center mb-3 text-xl text-black-700">
//             Please Add Investor to get started
//           </div>
//         )}
//         <div className={investorData.length > 0 ? "self-end mb-6 " : ""}>
//           <Buttons
//             color="primary"
//             label="Add Investor"
//             icon={<FaPlus className="mr-2" />}
//             variant=""
//             htmlType="submit"
//             onClick={() => setIsThirdModelOpen(true)}
//           />
//         </div>

//         <ThirdModel
//           isOpen={isThirdModelOpen}
//           onClose={() => setIsThirdModelOpen(false)}
//         >
//           <InvestorForm onSubmit={addInvestor} />
//         </ThirdModel>
//         {investorData.length > 0 && (
//           <IncomeTable
//             data={investorData} // Pass investorData directly here
//             onView={handleView}
//             onEdit={handleEdit}
//             onDelete={handleDelete}
//           />
//        )}
//       </div>
//     </AppCard>
//   );
// };

// export default InvestorPage;
import React, { useState } from "react";
import Buttons from "@components/Button";
import { FourthModel, ThirdModel } from "@components/Modal/ModelSize";
import InvestorForm from "./Investorform";
import AppCard from "@crema/components/AppCard";
import { FaPlus } from "react-icons/fa";
import IncomeTable from "../../Financial/Income/IncomeTable";

interface NewInvestor {
  firstName: string;
  lastName: string;
  investorType: string;
  remark: string;
  isPrimaryInvestor: boolean;
}

interface Investor extends NewInvestor {
  key: string;
  tags: string[];
}

const InvestorPage: React.FC = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const [investorData, setInvestorData] = useState<Investor[]>([]);

  // Handle adding a new investor
  const addInvestor = (newInvestor: NewInvestor) => {
    setInvestorData([
      ...investorData,
      {
        ...newInvestor,
        key: (investorData.length + 1).toString(), // ensure key is a string
        tags: newInvestor.isPrimaryInvestor ? ["primary"] : [],
      },
    ]);
    setIsThirdModelOpen(false);
  };

  // Handle viewing an investor record
  const handleView = (record: any) => {
    console.log("View record:", record);
  };

  // Handle editing an investor record
  const handleEdit = (record: any) => {
    console.log("Edit record:", record);
  };

  // Handle deleting an investor record
  const handleDelete = (id: number) => {
    setInvestorData(investorData.filter((investor) => investor.key !== id.toString()));
  };

  return (
    <AppCard
      className="flex justify-center my-2 transition-all duration-300 ease-in-out"
      style={{
        height: investorData.length > 0 ? "auto" : "350px",
      }}
    >
      <div className="flex flex-col items-center justify-center p-6 h-[350px]">
        {investorData.length === 0 && (
          <div className="text-center mb-3 text-xl text-black-700">
            Please Add Investor to get started
          </div>
        )}
        <div className={investorData.length > 0 ? "self-end mb-6 " : ""}>
          <Buttons
            color="primary"
            label="Add Investor"
            icon={<FaPlus className="mr-2" />}
            variant=""
            htmlType="submit"
            onClick={() => setIsThirdModelOpen(true)}
          />
        </div>

        <FourthModel
          isOpen={isThirdModelOpen}
          onClose={() => setIsThirdModelOpen(false)}
        >
          <InvestorForm onSubmit={addInvestor} />
        </ThirdModel>

        {investorData.length > 0 && (
          <IncomeTable
            data={investorData} // Pass investorData directly here
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>
    </AppCard>
  );
};

export default InvestorPage;
