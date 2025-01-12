import React, { useState } from "react";
import AppCard from "@crema/components/AppCard";
import { FaPlus } from "react-icons/fa";
import Buttons from "@components/Button";
import TitleWithButtons from "@components/TitleWithButtons";
import { FourthModel } from "@components/Modal/ModelSize";
import AppConfirmationModal from "@crema/components/AppConfirmationModal";



import ExpenseRemainderForm from "./ReminderForm";
import ExpenseRemainderTable from "./ReminderTable";
import EditExpenseRemainderForm from "./EditExpenseReminder";
import ViewExpenseRemainderPage from "./ViewExpenseReminder";
import Heading from "@components/Heading";

interface ExpenseFormProps {
  key?: number;
  expenseTitle: string;
  expenseAccount: string;
  expenseCategory: string;
  expenseAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
  isRecurring: boolean;
  expenseFrequency: string;
  withInterest: boolean;
  interestRate: string;
}

const ExpenseRemainderPage = () => {
  const [isAddExpenseRemainderModelOpen, setIsAddExpenseRemainderModelOpen] =
    useState(false);
  const [tableData, setTableData] = useState<ExpenseFormProps[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [viewData, setViewData] = useState<any>(null);
  const [deleteKey, setDeleteKey] = useState<number | null>(null);
  const [expenseRemainderData, setExpenseRemainderData] =
    useState<ExpenseFormProps>({
      expenseTitle: "",
      expenseAccount: "",
      expenseCategory: "",
      expenseAmount: "",
      dateReceivedAD: "",
      dateReceivedBS: "",
      paymentMethod: "",
      payeeName: "",
      file: null,
      remarks: "",
      dateRemainderAD: "",
      isRecurring: false,
      expenseFrequency: "",
      withInterest: false,
      interestRate: "",
    });

  const handleAddExpenseRemainder = (formData: ExpenseFormProps) => {
    setTableData((prevData) => [...prevData, { ...formData, key: Date.now() }]);
    setIsAddExpenseRemainderModelOpen(false);
  };
  const submitEditedExpenseRemainderData = (formData: any) => {
    const updatedData = tableData.map((incomeRemainder) =>
      incomeRemainder.key === formData.key ? formData : incomeRemainder
    );
    setTableData(updatedData);
    setIsEditModalOpen(false);
    console.log({ formData });
  };

  const handleDeleteClick = (key: number) => {
    setDeleteKey(key);
    setIsDeleteModalOpen(true);
  };

  const handleEditExpenseRemainder = (data: any) => {
    setIsEditModalOpen(true);
    setExpenseRemainderData(data);
  };

  const handleViewClick = (record: any) => {
    console.log("view button clicked for record:", record);
    setViewData(record);
    setIsViewModalOpen(true);
    setIsEditModalOpen(false);
    setIsAddExpenseRemainderModelOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (deleteKey !== null) {
      setTableData((prev) => prev.filter((item) => item.key !== deleteKey));
      setDeleteKey(null);
    }
    setIsDeleteModalOpen(false);
  };

  return (
    <div className="flex flex-col w-full justify-center">
      <Heading title="Expenses Remainder" />
      <AppCard>
        {tableData.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[300px]">
            <TitleWithButtons
              title=" Please Add Expenses Reminder to get started"
              buttons={[
                <Buttons
                  key="add-expense-remainder"
                  color="primary"
                  label="Add Expense Remainder"
                  icon={<FaPlus />}
                  variant=""
                  onClick={() => setIsAddExpenseRemainderModelOpen(true)}
                />,
              ]}
            />
          </div>
        ) : (
          <div className="flex items-end justify-end mb-4">
            <Buttons
              key="add-expense-remainder"
              color="primary"
              label="Add Expense Remainder"
              icon={<FaPlus />}
              variant=""
              onClick={() => setIsAddExpenseRemainderModelOpen(true)}
            />
          </div>
        )}

        {tableData.length > 0 && (
          <ExpenseRemainderTable
            dataSource={tableData}
            onEdit={handleEditExpenseRemainder}
            onDelete={handleDeleteClick}
            onView={handleViewClick}
          />
        )}

        <FourthModel
          isOpen={isAddExpenseRemainderModelOpen}
          onClose={() => setIsAddExpenseRemainderModelOpen(false)}
        >
          <div className="flex flex-col">
            <h3 className="text-xl">Add Expense Remainder</h3>
            <ExpenseRemainderForm
              onSubmit={handleAddExpenseRemainder}
              setExpenseRemainderData={setExpenseRemainderData}
              expenseRemainderData={expenseRemainderData}
            />
          </div>
        </FourthModel>

        <FourthModel
          isOpen={isViewModalOpen}
          onClose={() => setIsViewModalOpen(false)}
        >
          <div className="flex flex-col">
            <h3 className="text-xl">View Expense Remainder</h3>
            <ViewExpenseRemainderPage
             expenseRemainderData={viewData} />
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
        </FourthModel>

        <FourthModel
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
        >
          <div className="flex flex-col">
            <h3 className="text-xl">Edit Expense Remainder</h3>
            <EditExpenseRemainderForm
              onSubmit={submitEditedExpenseRemainderData}
              setExpenseRemainderData={setExpenseRemainderData}
              expenseRemainderData={expenseRemainderData}
            />
            <div className="flex justify-end gap-2 mt-6">
              <Buttons
                color="danger"
                label="Cancel"
                variant=""
                type="submit"
                onClick={() => setIsEditModalOpen(false)}
              />
              <Buttons
                color="primary"
                label="Update"
                variant=""
                type="submit"
                onClick={() =>
                  submitEditedExpenseRemainderData(expenseRemainderData)
                }
              />
            </div>
          </div>
        </FourthModel>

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
      </AppCard>
    </div>
  );
};

export default ExpenseRemainderPage;
