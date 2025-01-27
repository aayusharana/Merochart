import React, { useState } from "react";
import Buttons from "@components/Button";
import { ThirdModel } from "@components/Modal/ModelSize";
import AddCapitalForm from "./AddCapitalForm";
import AddInvestmentSectorForm from "./AddInvestmentSectorForm";
import { FaPlus } from "react-icons/fa";
import AppCard from "@crema/components/AppCard";
import TitleWithButtons from "@components/TitleWithButtons";
import DataTables from "./Table/Tables";
import Heading from "@components/Heading";
import AppConfirmationModal from "@crema/components/AppConfirmationModal";
import ViewCapital from "./ViewCapital";
import ViewInvestment from "./ViewInvestment";
import EditCapitalForm from "./EditCapital";
import EditInvestmentSectorForm from "./EditInvestment";

interface FormData {
  capitalType: string;
  source: string;
  amount: string;
  remarks: string;
  investorSectorType: string;
  interestRate: string;
  withInterest: boolean;
}

const CapitalPage: React.FC = () => {
  const [isThirdModelOpen, setIsThirdModelOpen] = useState(false);

  const [selectedModalType, setSelectedModalType] = useState<
    "capital" | "investmentSector" | null
  >(null);
  const [tableData, setTableData] = useState<any[]>([]);
  const [investmentSectorData, setInvestmentSectorData] = useState<any[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteKey, setDeleteKey] = useState<number | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [viewData, setViewData] = useState<any>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleFormSubmit = (data: any) => {
    if (data.key) {
      if (selectedModalType === "capital") {
        setTableData((prevData) =>
          prevData.map((item) => (item.key === data.key ? data : item))
        );
      } else if (selectedModalType === "investmentSector") {
        setInvestmentSectorData((prevData) =>
          prevData.map((item) => (item.key === data.key ? data : item))
        );
      }
    } else {
      const newData = { ...data, key: Date.now() }; // Add unique key
      if (selectedModalType === "capital") {
        setTableData((prevData) => [...prevData, newData]);
      } else if (selectedModalType === "investmentSector") {
        setInvestmentSectorData((prevData) => [...prevData, newData]);
      }
    }

    setIsThirdModelOpen(false);
    setIsEditModalOpen(false);
    setSelectedModalType(null);
  };

  console.log(investmentSectorData);
  const handleDeleteConfirm = () => {
    if (deleteKey !== null) {
      if (selectedModalType === "capital") {
        setTableData((prev) => prev.filter((item) => item.key !== deleteKey));
      } else if (selectedModalType === "investmentSector") {
        setInvestmentSectorData((prev) =>
          prev.filter((item) => item.key !== deleteKey)
        );
      }
      setDeleteKey(null);
    }
    setIsDeleteModalOpen(false);
  };

  const handleDeleteClick = (
    key: number,
    type: "capital" | "investmentSector"
  ) => {
    setDeleteKey(key);
    setSelectedModalType(type);
    setIsDeleteModalOpen(true);
  };

  const handleEditClick = (data: any, type: "capital" | "investmentSector") => {
    setSelectedModalType(type);
    console.log("view button clicked for record:", data);
    setIsEditModalOpen(true);
    setViewData(data);
  };

  const handleViewClick = (
    record: any,
    type: "capital" | "investmentSector"
  ) => {
    console.log("view button clicked for record:", record);
    setViewData(record);
    setSelectedModalType(type);
    setIsViewModalOpen(true);
  };

  return (
    <div className="flex flex-col w-full justify-center ">
      <Heading title="Capital Setup" />
      <AppCard>
        {tableData.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[300px]">
            <TitleWithButtons
              title="Enter your capital to get Started"
              buttons={[
                <Buttons
                  key="add-capital"
                  color="primary"
                  label="Add Capital"
                  icon={<FaPlus />}
                  variant=""
                  onClick={() => {
                    setIsThirdModelOpen(true);
                    setSelectedModalType("capital");
                  }}
                />,
              ]}
            />
          </div>
        ) : (
          <div className="flex items-end justify-end mb-4">
            <Buttons
              key="add-capital"
              color="primary"
              label="Add Capital"
              icon={<FaPlus />}
              variant=""
              onClick={() => {
                setIsThirdModelOpen(true);
                setSelectedModalType("capital");
              }}
            />
          </div>
        )}

        {tableData.length > 0 && (
          <DataTables
            columnsType="capital"
            data={tableData}
            onEdit={(record) => handleEditClick(record, "capital")}
            onDelete={(key) => handleDeleteClick(key, "capital")}
            onView={(record) => handleViewClick(record, "capital")}
          />
        )}
      </AppCard>

      <Heading title="Investment Sector Setup" />
      <AppCard>
        {investmentSectorData.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[300px]">
            <TitleWithButtons
              title="Plan your investments by sector"
              buttons={[
                <Buttons
                  key="add-investment"
                  color="primary"
                  label="Add Investment"
                  icon={<FaPlus />}
                  variant=""
                  onClick={() => {
                    setIsThirdModelOpen(true);
                    setSelectedModalType("investmentSector");
                  }}
                />,
              ]}
            />
          </div>
        ) : (
          <div className="flex items-end justify-end mb-4">
            <Buttons
              key="add-investment"
              color="primary"
              label="Add Investment"
              icon={<FaPlus />}
              variant=""
              onClick={() => {
                setIsThirdModelOpen(true);
                setSelectedModalType("investmentSector");
              }}
            />
          </div>
        )}

        {investmentSectorData.length > 0 && (
          <div className="">
            <DataTables
              columnsType="investmentSector"
              data={investmentSectorData}
              onEdit={(record) => handleEditClick(record, "investmentSector")}
              onDelete={(key) => handleDeleteClick(key, "investmentSector")}
              onView={(record) => handleViewClick(record, "investmentSector")}
            />
          </div>
        )}
      </AppCard>

      <ThirdModel
        isOpen={isThirdModelOpen}
        onClose={() => setIsThirdModelOpen(false)}
      >
        {selectedModalType === "capital" && (
          <AddCapitalForm onSubmit={handleFormSubmit} />
        )}
        {selectedModalType === "investmentSector" && (
          <AddInvestmentSectorForm onSubmit={handleFormSubmit} />
        )}
      </ThirdModel>

      <ThirdModel
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      >
        {selectedModalType === "capital" && (
          <EditCapitalForm initialData={viewData} onSubmit={handleFormSubmit} />
        )}

        {selectedModalType === "investmentSector" && (
          <EditInvestmentSectorForm
            initialData={viewData}
            onSubmit={handleFormSubmit}
          />
        )}
      </ThirdModel>

      <ThirdModel
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
      >
        <div className="flex flex-col">
          {selectedModalType === "capital" && (
            <>
              <h3 className="text-xl">View Capital</h3>
              <ViewCapital formData={viewData} />
            </>
          )}
          {selectedModalType === "investmentSector" && (
            <>
              <h3 className="text-xl">View Investment Sector</h3>
              <ViewInvestment formData={viewData} />
            </>
          )}
        </div>

        <div className="flex justify-end mt-auto">
          <Buttons
            color="danger"
            label="close"
            variant=""
            type="submit"
            onClick={() => setIsViewModalOpen(false)}
          />
        </div>
      </ThirdModel>

      <AppConfirmationModal
        modalTitle="Confirm Deletion"
        open={isDeleteModalOpen}
        onDeny={() => {
          setIsDeleteModalOpen(false);
          setDeleteKey(null);
        }}
        onConfirm={handleDeleteConfirm}
        paragraph="Are you sure you want to delete this item?"
      />
    </div>
  );
};

export default CapitalPage;
