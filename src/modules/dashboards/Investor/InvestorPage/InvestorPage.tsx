// import React, { useEffect, useState } from "react";
// import Buttons from "@components/Button";
// import { ThirdModel } from "@components/Modal/ModelSize";
// import InvestorForm from "./Investorform";
// import AppCard from "@crema/components/AppCard";
// import { FaPlus } from "react-icons/fa";
// import Investortable from "./Table/Investortable";
// import jwtAxios from "@crema/services/auth/jwt-auth";
// import { message } from "antd";
// import { useSelector } from "react-redux";

// interface NewInvestor {
//   id: number;
//   firstName: string;
//   lastName: string;
//   investorType: string;
//   remarks: string;
//   is_primary: boolean;
// }

// interface Investor extends NewInvestor {
//   key: number;
//   tags: string[];
// }

// const token = localStorage.getItem("token");


// const InvestorPage: React.FC = () => {
//   const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
//   const [investorData, setInvestorData] = useState<Investor[]>([]);
//   // const [investorGetData, setInvestorGetData] = useState<Investor[]>([]);
//   console.log({token})

//   console.log({ investorData });
//   const {accessToken} = useSelector((state :any)=>state.auth)

//   const getAllInvestors = async () => {
//     try {
//       const res = await jwtAxios.get("/api/investor/");
//       console.log("res data", res.data);
//       setInvestorData(res?.data?.results);
//     } catch (error) {
//       console.log("Error fetching investor:", error);
//     }
//   };

//   useEffect(() => {
//     getAllInvestors();
//   }, [investorData]);

//   const handleView = (record: Investor) => {
//     console.log("View record:", record);
//   };

//   const handleEdit = async (updatedRecord: Investor) => {
    
//     if (!updatedRecord?.id) {
//       console.error("Invalid record: Missing id", updatedRecord);
//       message.error("Failed to edit investor. Missing identifier.");
//       return;
//     }
//     console.log("updated id", updatedRecord.id)
//     try {
//       const res = await jwtAxios.patch(
//         `/api/investor/${updatedRecord.id}/`,
//         updatedRecord,
//         {
//           headers: {
//             Authorization: `Bearer ${accessToken}`,
//           },
//           withCredentials: true,
//         }
//       );
  
//       console.log("API Response:", res.data);
//       message.success("Successfully updated!"); 
//       setIsThirdModelOpen(false);
//     } catch (error:any) {
//       if (error.response) {
//         console.error("API Error Response:", error.response.data);
//        message.error(`Error: ${error.response.data.detail || "Something went wrong"}`);
//       } else if (error.request) {
//         console.error("API Error Request:", error.request);
//         message.error("Error: No response received from the server.");
//       } else {
//         console.error("Error Message:", error.message);
//         message.error("Error: Unable to submit the form.");
//       }
//     }
//   };

//   const [tableKey, setTableKey] = useState(0);
// const handleDelete = async (id: number) => {
//   // console.log({id})
//   try {
//     setInvestorData((prevData) =>
//         prevData.filter((investor) => investor.id !==id));
//     setTableKey((prevKey) => prevKey + 1);
//     await jwtAxios.delete(`/api/investor/${id}/`); 
//     await getAllInvestors();
//       console.log(`Investor with ID ${id} deleted successfully.`);
//       message.success("Investor deleted successfully!");
//     } catch (error) {
//       console.error(`Error deleting investor with ID ${id}:`, error);
//       setInvestorData(await getAllInvestors());
//       message.error("Failed to delete investor. Please try again.");
//   }
  
// };

//   return (
//     <AppCard
//       className="flex justify-center my-2 transition-all duration-300 ease-in-out"
//       style={{
//         height: investorData.length > 0 ? "auto" : "350px",
//       }}
//     >
//       <div className="flex flex-col items-center justify-center h-[350px]">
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
//           <InvestorForm setIsThirdModelOpen={setIsThirdModelOpen}/>
//         </ThirdModel>
//         <div className="w-full">
//           {investorData.length > 0 && (
//             <Investortable
//             key={tableKey}
//               data={investorData}
//               onView={handleView}
//               onEdit={handleEdit}
//               onDelete={handleDelete}
//             />
//           )}
//         </div>
//       </div>
//     </AppCard>
//   );
// };

// export default InvestorPage;

import React, { useEffect, useState } from "react";
import Buttons from "@components/Button";
import { ThirdModel } from "@components/Modal/ModelSize";
import InvestorForm from "./Investorform";
import AppCard from "@crema/components/AppCard";
import { FaPlus } from "react-icons/fa";
import Investortable from "./Table/Investortable";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { message } from "antd";
import { useSelector } from "react-redux";


const InvestorPage: React.FC = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const [investorData, setInvestorData] = useState<Investor[]>([]);
  const [tableKey, setTableKey] = useState(0);
  const{accessToken} =useSelector((state :any)=>state.auth);



  const getAllInvestors = async () => {
    try {
      const res = await jwtAxios.get("/api/investor/", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      setInvestorData(res?.data?.results);
    } catch (error) {
      console.error("Error fetching investors:", error);
      message.error("Failed to fetch investors.");
    }
  };

  useEffect(() => {
    getAllInvestors();
  }, []);

  const handleView = (record: any) => {
    console.log("View record:", record);
  };

  const handleEdit = async (updatedRecord: any) => {
    
    if (!updatedRecord?.id) {
      console.error("Invalid record: Missing id", updatedRecord);
      message.error("Failed to edit investor. Missing identifier.");
      return;
    }
   
    try {
      const res = await jwtAxios.patch(
        `/api/investor/${updatedRecord.id}/`,
        updatedRecord,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          withCredentials: true,
        }
      );
  
      console.log("API Response:", res.data);
      message.success("Successfully updated!"); 
      setIsThirdModelOpen(false);
      getAllInvestors();
    } catch (error:any) {
      if (error.response) {
        console.error("API Error Response:", error.response.data);
       message.error(`Error: ${error.response.data.detail || "Something went wrong"}`);
      } else if (error.request) {
        console.error("API Error Request:", error.request);
        message.error("Error: No response received from the server.");
      } else {
        console.error("Error Message:", error.message);
        message.error("Error: Unable to submit the form.");
      }
    }
  };

 
  const handleDelete = async (id:number) => {
    try {
      await jwtAxios.delete(`/api/investor/${id}/`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      setInvestorData((prevData) =>
        prevData.filter((investor) => investor.id !== id)
      );
      message.success("Investor deleted successfully!");
    } catch (error) {
      console.error("Error deleting investor:", error);
      message.error("Failed to delete investor. Please try again.");
    }
  };


  return (
    <AppCard
      className="flex justify-center my-2 transition-all duration-300 ease-in-out"
      style={{
        height: investorData.length > 0 ? "auto" : "350px",
      }}
    >
      <div className="flex flex-col items-center justify-center h-[350px]">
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

        <ThirdModel
          isOpen={isThirdModelOpen}
          onClose={() => setIsThirdModelOpen(false)}
        >
          <InvestorForm setIsThirdModelOpen={setIsThirdModelOpen}/>
        </ThirdModel>
        <div className="w-full">
          {investorData.length > 0 && (
            <Investortable
              key={tableKey}
              data={investorData}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>
    </AppCard>
  );
};

export default InvestorPage;







