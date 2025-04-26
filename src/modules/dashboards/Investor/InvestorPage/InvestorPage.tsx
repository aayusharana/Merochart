import React, { useEffect, useState } from "react";
import Buttons from "@/shared/components/Button";
import { Modal } from "@/shared/components/Modal/ModelSize";
import InvestorForm from "./Investorform";
import AppCard from "@crema/components/AppCard";
import { FaPlus } from "react-icons/fa";
import Investortable from "./Table/Investortable";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { message } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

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
  const [investorData, setInvestorData] = useState<Investor[]>([]);
  const [tableKey, setTableKey] = useState(0);
  const { accessToken } = useSelector((state: RootState) => state.auth);

  const getAllInvestors = async () => {
    try {
      const res = await jwtAxios.get(
        "/api/investor/investor-details/?limit=100",
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      setInvestorData(res?.data?.results);
    } catch (error) {
      console.error("Error fetching investors:", error);
      message.error("Failed to fetch investors.");
    }
  };
  useEffect(() => {
    getAllInvestors();
  }, []);

  const handleView = () => {
    setIsThirdModelOpen(true);
  };

  const handleEdit = async (updatedRecord: Investor) => {
    if (!updatedRecord?.id) {
      console.error("Invalid record: Missing id", updatedRecord);
      message.error("Failed to edit investor. Missing identifier.");
      return;
    }

    try {
      const res = await jwtAxios.patch(
        `/api/investor/investor-details/${updatedRecord.id}/`,
        updatedRecord,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          withCredentials: true,
        }
      );
      message.success("Successfully updated!");
      setIsThirdModelOpen(false);
      getAllInvestors();
    } catch (error: any) {
      if (error.response) {
        console.error("API Error Response:", error.response.data);
        message.error(
          `Error: ${error.response.data.detail || "Something went wrong"}`
        );
      } else if (error.request) {
        console.error("API Error Request:", error.request);
        message.error("Error: No response received from the server.");
      } else {
        console.error("Error Message:", error.message);
        message.error("Error: Unable to submit the form.");
      }
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await jwtAxios.delete(`/api/investor/investor-details/${id}/`, {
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
    <div className="flex flex-col w-full justify-center">
      <AppCard
        className="flex justify-center my-2 transition-all duration-300 ease-in-out"
        style={{
          height: investorData?.length > 0 ? "auto" : "350px",
        }}
      >
        <div className="flex flex-col items-center justify-center h-full">
          {investorData?.length === 0 && (
            <div className="text-center mb-3 text-xl text-black-700">
              Please Add Investor to get started
            </div>
          )}
          <div className={investorData?.length > 0 ? "self-end mb-6 " : ""}>
            <Buttons
              color="primary"
              label="Add Investor"
              icon={<FaPlus />}
              variant=""
              htmlType="submit"
              onClick={() => setIsThirdModelOpen(true)}
            />
          </div>

          <Modal
            isOpen={isThirdModelOpen}
            onClose={() => setIsThirdModelOpen(false)}
            size="large"
          >
            <InvestorForm addInvestorModal={setIsThirdModelOpen} />
          </Modal>

          <div className="w-full">
            {investorData?.length > 0 && (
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
    </div>
  );
};

export default InvestorPage;
