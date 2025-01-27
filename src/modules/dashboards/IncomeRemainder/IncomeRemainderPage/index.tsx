import React, { useEffect, useState } from "react";
import AppCard from "@crema/components/AppCard";
import { FaPlus } from "react-icons/fa";
import Buttons from "@components/Button";
import TitleWithButtons from "@components/TitleWithButtons";
import IncomeRemainderForm from "../Form/AddIncomeRemainder";
import IncomeRemainderTable from "../Table";
import { FourthModel } from "@components/Modal/ModelSize";
import AppConfirmationModal from "@crema/components/AppConfirmationModal";
import EditIncomeRemainderForm from "../Form/EditIncomeRemainder";
import ViewincomeRemainderPage from "../Form/ViewIncomeRemainder";
import Heading from "@components/Heading";

interface IncomeFormProps {
  key?: number;
  incomeTitle: string;
  incomeAccount: string;
  incomeCategory: string;
  incomeAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
  isRecurring: boolean;
  incomeFrequency: string;
  withInterest: boolean;
  interestRate: string;
}

const IncomeRemainderPage = () => {
  const [isAddIncomeRemainderModelOpen, setIsAddIncomeRemainderModelOpen] =
    useState(false);
  const [tableData, setTableData] = useState<IncomeFormProps[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [viewData, setViewData] = useState<any>(null);

  const [deleteKey, setDeleteKey] = useState<number | null>(null);
  const [data, setData] = useState<any>(null);
  const [incomeRemainderData, setIncomeRemainderData] =
    useState<IncomeFormProps>({
      incomeTitle: "",
      incomeAccount: "",
      incomeCategory: "",
      incomeAmount: "",
      dateReceivedAD: "",
      dateReceivedBS: "",
      paymentMethod: "",
      payeeName: "",
      file: null,
      remarks: "",
      dateRemainderAD: "",
      isRecurring: false,
      incomeFrequency: "",
      withInterest: false,
      interestRate: "",
    });
  const handleAddIncomeRemainder = (formData: IncomeFormProps) => {
    setTableData((prevData) => [...prevData, { ...formData, key: Date.now() }]);
    setIsAddIncomeRemainderModelOpen(false);
  };
  const submitEditedIncomeRemainderData = (formData: any) => {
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

  const handleEditIncomeRemainder = (data: any) => {
    setIsEditModalOpen(true);
    setIncomeRemainderData(data);
  };

  const handleViewClick = (record: any) => {
    console.log("view button clicked for record:", record);
    setViewData(record);
    setIsViewModalOpen(true);
    setIsEditModalOpen(false);
    setIsAddIncomeRemainderModelOpen(false);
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
    <Heading title="Income Remainder" />
      <AppCard>
        {tableData.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[300px]">
            <TitleWithButtons
              title="Add your income remainders to track your cash flow"
              buttons={[
                <Buttons
                  key="add-income-remainder"
                  color="primary"
                  label="Add Income Remainder"
                  icon={<FaPlus />}
                  variant=""
                  onClick={() => setIsAddIncomeRemainderModelOpen(true)}
                />,
              ]}
            />
          </div>
        ) : (
          <div className="flex items-end justify-end mb-4">
            <Buttons
              key="add-income-remainder"
              color="primary"
              label="Add Income Remainder"
              icon={<FaPlus />}
              variant=""
              onClick={() => setIsAddIncomeRemainderModelOpen(true)}
            />
          </div>
        )}

        {tableData.length > 0 && (
          <IncomeRemainderTable
            dataSource={tableData}
            onEdit={handleEditIncomeRemainder}
            onDelete={handleDeleteClick}
            onView={handleViewClick}
          />
        )}

        <FourthModel
          isOpen={isAddIncomeRemainderModelOpen}
          onClose={() => setIsAddIncomeRemainderModelOpen(false)}
        >
          <div className="flex flex-col">
            <h3 className="text-xl">Add Income Remainder</h3>
            <IncomeRemainderForm
              onSubmit={handleAddIncomeRemainder}
              setIncomeRemainderData={setIncomeRemainderData}
              incomeRemainderData={incomeRemainderData}
            />
          </div>
        </FourthModel>

        <FourthModel
          isOpen={isViewModalOpen}
          onClose={() => setIsViewModalOpen(false)}
        >
          <div className="flex flex-col">
            <h3 className="text-xl">View Income Remainder</h3>
            <ViewincomeRemainderPage incomeRemainderData={viewData} />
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
            <h3 className="text-xl">Edit Income Remainder</h3>
            <EditIncomeRemainderForm
              onSubmit={submitEditedIncomeRemainderData}
              setIncomeRemainderData={setIncomeRemainderData}
              incomeRemainderData={incomeRemainderData}
            />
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

export default IncomeRemainderPage;
