import React, { useEffect, useState } from "react";
import { message } from "antd";
import AppCard from "@crema/components/AppCard";
import AddIncomeForm from "./IncomeForm/AddIncomeForm";
import EditIncomeForm from "./IncomeForm/EditIncomeForm";
import IncomeTable from "./IncomeTable";
import IncomeViewPage from "./IncomeForm/ViewDetail";
import AppConfirmationModal from "@crema/components/AppConfirmationModal";
import TitleWithButtons from "@/shared/components/TitleWithButtons";
import Buttons from "@/shared/components/Button";
import { FaPlus } from "react-icons/fa";
import Heading from "@/shared/components/Heading";
import axios from "@crema/services/axios";
import { Modal } from "@/shared/components/Modal/ModelSize";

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

  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzM2MzI5MjI2LCJpYXQiOjE3MzYzMjg5MjYsImp0aSI6IjM1MTZmZGY2MWQwYTQ1NmU4ZDgwMDhlOWMwNmMwZmM4IiwidXNlcl9pZCI6M30.8tvfAwBLQsL51O-Z0yqrma4cAjZSYe7dv4Rz3nCSbZc";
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

    // onSubmit(formData);
  };
  useEffect(() => {
    getdata();
  }, []);

  const handleAddIncome = () => {
    const newIncome = {
      id: incomeData.length + 1,
      ...formValues,
    };

    setIncomeData([...incomeData, newIncome]);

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

    message.success("Income updated successfully.");
    setModalOpen(false);
    setIsEditMode(false);
  };

  const handleEditClick = (record: any) => {
    setEditData(record);
    setIsEditMode(true);
    setIsViewMode(false);
  };

  const handleViewClick = (record: any) => {
    setViewData(record);
    setIsViewMode(true);
    setIsEditMode(false);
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
    <div className="flex flex-col w-full justify-center">
      <Heading title="Income" />

      <AppCard>
        {incomeData.length == 0 ? (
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

        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          size="extra-large"
        >
          <div className="flex flex-col">
            <h3 className="text-xl">Add Income</h3>
            <AddIncomeForm
              onSubmit={handleAddIncome}
              formValues={formValues}
              setFormValues={setFormValues}
            />
          </div>
        </Modal>

        <Modal
          isOpen={isViewMode}
          size="large"
          onClose={() => {
            setIsViewMode(false);
            setModalOpen(false);
          }}
        >
          <div className="flex flex-col">
            <h3 className="text-xl">View Income</h3>
            <IncomeViewPage incomeData={viewData} />
          </div>
          <div className="flex justify-end mt-auto">
            <Buttons
              color="danger"
              label="Close"
              variant=""
              type="submit"
              onClick={() => {
                setIsViewMode(false);
              }}
            />
          </div>
        </Modal>

        <Modal
          isOpen={isEditMode}
          size="extra-large"
          onClose={() => {
            setIsEditMode(false);
            setModalOpen(false);
          }}
        >
          <div className="flex flex-col">
            <h3 className="text-xl">Edit Income</h3>
            <EditIncomeForm
              initialValues={editData}
              onCancel={() => {
                setModalOpen(false);
                setIsEditMode(false);
              }}
              onSubmit={handleEditIncome}
              editValue={editData}
              setEditValue={setEditData}
            />
            <div className="flex justify-end gap-2 mt-6">
              <Buttons
                color="danger"
                label="Cancel"
                variant=""
                type="submit"
                onClick={() => {
                  setIsEditMode(false);
                }}
              />
              <Buttons
                color="primary"
                label="Update"
                variant=""
                type="submit"
                onClick={() => handleEditIncome(editData)}
              />
            </div>
          </div>
        </Modal>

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
      </AppCard>
    </div>
  );
};

export default IncomeDashboard;
