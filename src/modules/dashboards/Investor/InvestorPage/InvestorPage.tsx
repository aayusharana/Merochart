import React, { useEffect, useState } from "react";
import Buttons from "@components/Button";
import { ThirdModel } from "@components/Modal/ModelSize";
import InvestorForm from "./Investorform";
import AppCard from "@crema/components/AppCard";
import { FaPlus } from "react-icons/fa";
import Investortable from "./Table/Investortable";
import jwtAxios from "@crema/services/auth/jwt-auth";

interface NewInvestor {
  firstName: string;
  lastName: string;
  investorType: string;
  remark: string;
  is_primary: boolean;
}

interface Investor extends NewInvestor {
  key: string;
  tags: string[];
}

const InvestorPage: React.FC = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const [investorData, setInvestorData] = useState<Investor[]>([]);
  const [investorGetData, setInvestorGetData] = useState<Investor[]>([]);

  console.log({ investorData });

  const getAllInvestors = async () => {
    try {
      const res = await jwtAxios.get("/api/investor/");
      // console.log("res", res.data);
      setInvestorData(res?.data?.results);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    getAllInvestors();
  }, []);

  // console.log({investorData})

  // const addInvestor = (newInvestor: NewInvestor) => {
  //   setInvestorData([
  //     ...investorData,
  //     {
  //       ...newInvestor,
  //       key: (investorData.length + 1).toString(),
  //       tags: newInvestor.is_primary? ["primary"] : [],
  //     },
  //   ]);
  //   setIsThirdModelOpen(false);
  // };

  const handleView = (record: any) => {
    console.log("View record:", record);
  };

  const handleEdit = (updatedRecord: Investor) => {
    setInvestorData((preData)=>
    preData.map((investor)=>
      investor.key=== updatedRecord.key? {...updatedRecord} :investor
    )
    );
  };

  const handleDelete = (id: number) => {
    setInvestorData(
      investorData.filter((investor) => investor.key !== id.toString())
    );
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
          <InvestorForm />
        </ThirdModel>
        <div className="w-full">
          {investorData.length > 0 && (
            <Investortable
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
