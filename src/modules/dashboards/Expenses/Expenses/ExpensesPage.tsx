import React, { useState } from "react";
import AppCard from "@crema/components/AppCard";
import { FaPlus } from "react-icons/fa";
import Buttons from "@components/Button";
import TitleWithButtons from "@components/TitleWithButtons";
import { FourthModel } from "@components/Modal/ModelSize";
import AppConfirmationModal from "@crema/components/AppConfirmationModal";
import ExpenseTable from "./Table/Table";
import ExpenseForm from "./ExpensesForm";
import EditExpenseForm from "./EditExpense";
import ViewExpensePage from "./ViewExpense";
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
  
}

const ExpensePage = () => {
  const [isAddExpenseModelOpen, setIsAddExpenseModelOpen] =
    useState(false);
  const [tableData, setTableData] = useState<ExpenseFormProps[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [viewData, setViewData] = useState<any>(null);
  const [deleteKey, setDeleteKey] = useState<number | null>(null);
  const [expenseData, setExpenseData] =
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
      
    });

  const handleAddExpense = (formData: ExpenseFormProps) => {
    setTableData((prevData) => [...prevData, { ...formData, key: Date.now() }]);
    setIsAddExpenseModelOpen(false);
  };
  const submitEditedExpenseData = (formData: any) => {
    const updatedData = tableData.map((expense) =>
      expense.key === formData.key ? formData : expense
    );
    setTableData(updatedData);
    setIsEditModalOpen(false);
    console.log({ formData });
  };

  const handleDeleteClick = (key: number) => {
    setDeleteKey(key);
    setIsDeleteModalOpen(true);
  };

  const handleEditExpense = (data: any) => {
    setIsEditModalOpen(true);
    setExpenseData(data);
  };

  const handleViewClick = (record: any) => {
    console.log("view button clicked for record:", record);
    setViewData(record);
    setIsViewModalOpen(true);
    setIsEditModalOpen(false);
    setIsAddExpenseModelOpen(false);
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
      <Heading title="Expenses" />
      <AppCard>
        {tableData.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[300px]">
            <TitleWithButtons
              title="Please Add Expenses to get started"
              buttons={[
                <Buttons
                  key="add-expense"
                  color="primary"
                  label="Add Expenses"
                  icon={<FaPlus />}
                  variant=""
                  onClick={() => setIsAddExpenseModelOpen(true)}
                />,
              ]}
            />
          </div>
        ) : (
          <div className="flex items-end justify-end mb-4">
            <Buttons
              key="add-expense"
              color="primary"
              label="Add Expenses"
              icon={<FaPlus />}
              variant=""
              onClick={() => setIsAddExpenseModelOpen(true)}
            />
          </div>
        )}

        {tableData.length > 0 && (
          <ExpenseTable
            dataSource={tableData}
            onEdit={handleEditExpense}
            onDelete={handleDeleteClick}
            onView={handleViewClick}
          />
        )}
      <FourthModel
          isOpen={isAddExpenseModelOpen}
          onClose={() => setIsAddExpenseModelOpen(false)}
        >
          <div className="flex flex-col">
            <h3 className="text-xl">Add Expenses</h3>
            <ExpenseForm
              onSubmit={handleAddExpense}
              setExpenseData={setExpenseData}
              expenseData={expenseData}
            />
          </div>
        </FourthModel>

        <FourthModel
          isOpen={isViewModalOpen}
          onClose={() => setIsViewModalOpen(false)}
        >
          <div className="flex flex-col">
            <h3 className="text-xl">View Expenses</h3>
            <ViewExpensePage
             expenseData={viewData} />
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
            <h3 className="text-xl">Edit Expenses Remainder</h3>
            <EditExpenseForm
              onSubmit={submitEditedExpenseData}
              setExpenseData={setExpenseData}
              expenseData={expenseData}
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
                  submitEditedExpenseData(expenseData)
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

export default ExpensePage;

