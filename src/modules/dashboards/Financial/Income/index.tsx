import React, { useState } from "react";
import { message } from "antd";
import AppCard from "@crema/components/AppCard";
import AddIncomeForm from "./IncomeForm/AddIncomeForm";
import EditIncomeForm from "./IncomeForm/EditIncomeForm";
import IncomeTable from "./IncomeTable";
import JayModal from "../../../../shared/components/Modal/JayModel/index";
import FormPage from "@components/testing/Pages/FormPage";
import CoolTextAnimation from "@components/testing/TextAnimation/TextAnimation";
import IncomeViewPage from "./IncomeForm/ViewDetail";
import AppConfirmationModal from "@crema/components/AppConfirmationModal";

interface FormValues {
  incomeTitle: string;
  account: string;
  category: string;
  amount: string;
  recivedAD: string;
  recivedBS: string;
  paymentMethod: string;
  payerName: string;
  attachments: string;
  remarks: string;
}

const IncomeDashboard: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isViewMode, setIsViewMode] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [viewData, setViewData] = useState<any>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteid, setDeleteid] = useState<number | null>(null);
  const [incomeData, setIncomeData] = useState<any[]>([]);

  const [formValues, setFormValues] = useState<FormValues>({
    incomeTitle: "",
    account: "",
    category: "",
    amount: "",
    recivedAD: "",
    recivedBS: "",
    paymentMethod: "",
    payerName: "",
    attachments: "",
    remarks: "",
  });

  const handleAddIncome = () => {
    const newIncome = {
      id: incomeData.length + 1,
      ...formValues,
    };
    setIncomeData([...incomeData, newIncome]);
    message.success("Income added successfully.");
    setModalOpen(false);
  };

  const handleEditIncome = (updatedIncome: any) => {
    const updatedData = incomeData.map((income) =>
      income.id === updatedIncome.id ? updatedIncome : income
    );
    setIncomeData(updatedData);
    message.success("Income updated successfully.");
    setModalOpen(false);
    setIsEditMode(false);
  };

  const handleEditClick = (record: any) => {
    setEditData(record);
    setIsEditMode(true);
    setIsViewMode(false);
    setModalOpen(true);
  };

  const handleViewClick = (record: any) => {
    setViewData(record);
    setIsViewMode(true);
    setIsEditMode(false);
    setModalOpen(true);
  };

  const handleDeleteClick = (id: number) => {
    // const filteredData = incomeData.filter((income) => income.id !== id);
    // setIncomeData(filteredData);
    setDeleteid(id);
    setIsDeleteModalOpen(true);
  };
  const handleDeleteConfirm = () => {
    if (deleteid !== null) {
      setIncomeData((prev) => prev.filter((item) => item.id !== deleteid));
      setDeleteid(null);
    }
    setIsDeleteModalOpen(false);
  };

  return (
    <>
      <AppCard className="my-4">
        <div className="text-gray-600 text-2xl font-semibold">
          Add Income Dashboard:
        </div>
        {!incomeData.length ? (
          <div className="flex justify-center items-center my-4 h-[80px]">
            <button
              onClick={() => setModalOpen(true)}
              style={{
                backgroundColor: "green",
                padding: "10px 20px",
                color: "white",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Add Income
            </button>
          </div>
        ) : (
          <div className="space-y-4 p-4 w-full">
            <div className="flex justify-between">
              <h2 className="text-3xl">Income Information</h2>
              <div>
                <button
                  onClick={() => setModalOpen(true)}
                  className="btn-primary"
                  style={{
                    backgroundColor: "blue",
                    padding: "10px 20px",
                    color: "white",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Add Income
                </button>
              </div>
            </div>
            <IncomeTable
              data={incomeData}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
              onView={handleViewClick}
            />
          </div>
        )}
      </AppCard>

      {modalOpen && (
        <JayModal
          open={modalOpen}
          cancelFn={() => {
            setModalOpen(false);
            setIsEditMode(false); 
            setIsViewMode(false); 
          }}
          titleContent={
            isEditMode
              ? "Edit Income"
              : isViewMode
                ? "View Details"
                : "Add Income"
          }
          content={
            <>
              {isEditMode ? (
                <EditIncomeForm
                  initialValues={editData}
                  onCancel={() => setModalOpen(false)}
                  onSubmit={handleEditIncome}
                />
              ) : isViewMode ? (
                <IncomeViewPage
                  incomeData={viewData}
                  onClose={() => setModalOpen(false)}
                />
              ) : (
                <AddIncomeForm
                  onCancel={() => setModalOpen(false)}
                  onSubmit={handleAddIncome}
                  formValues={formValues}
                  setFormValues={setFormValues}
                />
              )}
            </>
          }
          buttons={
            isViewMode
              ? [
                  {
                    label: "Close",
                    onClick: () => setModalOpen(false),
                    type: "secondary",
                  },
                ]
              : [
                  {
                    label: "Cancel",
                    onClick: () => setModalOpen(false),
                    type: "secondary",
                  },
                  {
                    label: isEditMode ? "Save" : "Add",
                    onClick: isEditMode ? handleEditIncome : handleAddIncome,
                    type: "primary",
                  },
                ]
          }
          width="50%"
          height="auto"
        />
      )}
      <AppConfirmationModal
        modalTitle="Confirm Deletion"
        open={isDeleteModalOpen}
        onDeny={() => {
          setIsDeleteModalOpen(false);
          setDeleteid(null);
        }}
        onConfirm={handleDeleteConfirm}
        paragraph="Are you sure you want to delete this item?"
      />

      <CoolTextAnimation />
      <FormPage />
    </>
  );
};

export default IncomeDashboard;
