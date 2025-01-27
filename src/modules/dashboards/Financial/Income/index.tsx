import React, { useEffect, useState } from "react";
import { message } from "antd";
import AppCard from "@crema/components/AppCard";
import AddIncomeForm from "./IncomeForm/AddIncomeForm";
import EditIncomeForm from "./IncomeForm/EditIncomeForm";
import IncomeTable from "./IncomeTable";
import IncomeViewPage from "./IncomeForm/ViewDetail";
import AppConfirmationModal from "@crema/components/AppConfirmationModal";
import TitleWithButtons from "@components/TitleWithButtons";
import Buttons from "@components/Button";
import { FaPlus } from "react-icons/fa";
import Heading from "@components/Heading";
import JayModal from "@components/Modal/JayModel";
import axios from "@crema/services/axios";

interface FormValues {
  incomeTitle: string;
  incomeAccount: string;
  incomeCategory: string;
  incomeAmount: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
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
    incomeAccount: "",
    incomeCategory: "",
    incomeAmount: "",
    paymentMethod: "",
    payeeName: "",
    file: null,
    remarks: "",
  });

  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzM2MzI5MjI2LCJpYXQiOjE3MzYzMjg5MjYsImp0aSI6IjM1MTZmZGY2MWQwYTQ1NmU4ZDgwMDhlOWMwNmMwZmM4IiwidXNlcl9pZCI6M30.8tvfAwBLQsL51O-Z0yqrma4cAjZSYe7dv4Rz3nCSbZc'
  const getdata = async () => {
    try {
      const res = await axios.get(
        "https://nepse-trends.arjun.name.np/api/investor/",
        {
          headers: {
            Authorization: `Bearer ${token}`, 
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          Credential: true,
        }
      );
  
      console.log("API Response:", res.data);
      message.success("Successfully added!"); 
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
  
   
    // onSubmit(formData);
  };
  useEffect(()=> {
    getdata()
  },[])

  const handleAddIncome = () => {
    console.log("Form Values:", formValues);
    const newIncome = {
      id: incomeData.length + 1,
      ...formValues,
    };

    setIncomeData([...incomeData, newIncome]);
    console.log("Income Data:", incomeData);
    message.success("Income added successfully.");
    setModalOpen(false);
    setFormValues({
      incomeTitle: "",
      incomeAccount: "",
      incomeCategory: "",
      incomeAmount: "",
      paymentMethod: "",
      payeeName: "",
      file: null,
      remarks: "",
    });
  };

  const handleEditIncome = (updatedIncome: any) => {
    const updatedData = incomeData.map((income) =>
      income.id === updatedIncome.id ? updatedIncome : income
    );
    setIncomeData(updatedData);
    console.log("Updated incomeData:", {updatedData});
    message.success("Income updated successfully.");
    setModalOpen(false);
    setIsEditMode(false);
  };

  const handleEditClick = (record: any) => {
    console.log("rr", record);

    setEditData(record);
    setIsEditMode(true);
    setIsViewMode(false);
    setModalOpen(true);
  };

  const handleViewClick = (record: any) => {
    console.log("view button clicked for record:", record);
    setViewData(record);
    setIsViewMode(true);
    setIsEditMode(false);
    setModalOpen(true);
  };

  const handleDeleteClick = (id: number) => {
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
      <div className="flex flex-col w-full">
        <Heading title="Income" />

        <div className="flex flex-col w-full justify-center">
          <AppCard className="my-4">
            {!incomeData.length ? (
              <div className="flex flex-col items-center justify-center h-[300px]">
                <TitleWithButtons
                  title="Please Add your income to get started"
                  buttons={[
                    <Buttons
                      key="add-income"
                      color="primary"
                      label="Add Income"
                      icon={<FaPlus />}
                      variant=""
                      onClick={() => setModalOpen(true)}
                    />,
                  ]}
                />
              </div>
            ) : (
              <div className="flex items-end justify-end mb-4">
                <Buttons
                  key="add-income"
                  color="primary"
                  label="Add Income"
                  icon={<FaPlus />}
                  variant=""
                  onClick={() => setModalOpen(true)}
                />
              </div>
            )}
            {incomeData.length > 0 && (
              <IncomeTable
                data={incomeData}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
                onView={handleViewClick}
              />
            )}
          </AppCard>
        </div>

        {modalOpen && (
          <JayModal
            open={modalOpen}
            cancelFn={() => {
              console.log("Modal closed");
              setModalOpen(false);
              setIsEditMode(false);
              setIsViewMode(false);
            }}
            titleContent={
              isEditMode
                ? "Edit Income"
                : isViewMode
                  ? "View Income"
                  : "Add Income"
            }
            content={
              <>
                {isEditMode ? (
                  <EditIncomeForm
                    initialValues={editData}
                    onCancel={() => setModalOpen(false)}
                    onSubmit={handleEditIncome}
                    editValue={editData}
                    setEditValue={setEditData}
                  />
                ) : isViewMode ? (
                  <IncomeViewPage
                    incomeData={viewData}
                   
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
                : isEditMode
                  ? [
                      {
                        label: "Cancel",
                        onClick: () => setModalOpen(false),
                        type: "secondary",
                      },
                      {
                        label: "Update",
                        onClick: () => {
                          handleEditIncome(editData);
                        },
                        type: "primary",
                      },
                    ]
                  : []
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
      </div>
    </>
  );
};

export default IncomeDashboard;
