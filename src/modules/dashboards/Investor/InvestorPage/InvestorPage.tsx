import React, { useEffect, useState } from "react";
import Buttons from "@/shared/components/Button";
import { Modal } from "@/shared/components/Modal/ModelSize";
import InvestorForm from "./Investorform";
import AppCard from "@crema/components/AppCard";
import { FaPlus } from "react-icons/fa";
import Investortable from "./Table/Investortable";
import { message, Spin } from "antd";
import jwtAxios from "@crema/services/auth/jwt-auth";

interface Investor {
  id: number;
  first_name: string;
  last_name: string;
  investor_type: string;
  is_primary: boolean;
  remarks: string;
}

const InvestorPage: React.FC = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);
  const [investorData, setInvestorData] = useState<Investor[] | null>(null);
  const [tableKey, setTableKey] = useState(0);
  const [loading, setLoading] = useState(false);

  const getAllInvestors = async () => {
    setLoading(true);
    try {
      const res = await jwtAxios.get("/api/investor/investor-details/?limit=100");
      setInvestorData(res?.data?.results || []);
    } catch (error) {
      console.error("Error fetching investors:", error);
      message.error("Failed to fetch investors.");
      setInvestorData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllInvestors();
  }, []);

  const handleView = () => setIsThirdModelOpen(true);

  const handleEdit = async (updatedRecord: Investor) => {
    if (!updatedRecord?.id) {
      message.error("Failed to edit investor. Missing identifier.");
      return;
    }
    try {
      await jwtAxios.patch(
        `/api/investor/investor-details/${updatedRecord.id}/`,
        updatedRecord
      );
      message.success("Successfully updated!");
      setIsThirdModelOpen(false);
      getAllInvestors();
    } catch (error: any) {
      message.error("Error updating investor. Please try again.");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await jwtAxios.delete(`/api/investor/investor-details/${id}/`);
      setInvestorData((prevData) =>
        prevData ? prevData.filter((i) => i.id !== id) : []
      );
      message.success("Investor deleted successfully!");
    } catch (error) {
      message.error("Failed to delete investor. Please try again.");
    }
  };

  return (
    <div className="flex flex-col w-full justify-center">
      <AppCard
        className="flex justify-center my-2 transition-all duration-300 ease-in-out"
        style={{
          height: investorData && investorData.length > 0 ? "auto" : "350px",
        }}
      >
        <div className="flex flex-col items-center justify-center h-full w-full">
          {loading || investorData === null ? (
            <Spin />
          ) : investorData.length === 0 ? (
            
            <>
              <div className="text-center mb-3 text-xl text-black-700">
                Please Add Investor to get started
              </div>
              <Buttons
                color="primary"
                label="Add Investor"
                icon={<FaPlus />}
                variant=""
                htmlType="submit"
                onClick={() => setIsThirdModelOpen(true)}
              />
            </>
          ) : (
          
            <>
              <div className="flex justify-end w-full mb-4">
                <Buttons
                  color="primary"
                  label="Add Investor"
                  icon={<FaPlus />}
                  variant=""
                  htmlType="submit"
                  onClick={() => setIsThirdModelOpen(true)}
                />
              </div>
              <div className="w-full">
                <Investortable
                  key={tableKey}
                  data={investorData}
                  onView={handleView}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </div>
            </>
          )}

          <Modal
            isOpen={isThirdModelOpen}
            onClose={() => setIsThirdModelOpen(false)}
            size="large"
          >
            <InvestorForm addInvestorModal={setIsThirdModelOpen} />
          </Modal>
        </div>
      </AppCard>
    </div>
  );
};

export default InvestorPage;
