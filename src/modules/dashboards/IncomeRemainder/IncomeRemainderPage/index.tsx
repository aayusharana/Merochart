import React, { useState } from "react";
import AppCard from '@crema/components/AppCard';
import { FaPlus } from 'react-icons/fa';
import Buttons from '../../../../shared/components/Button';
import TitleWithButtons from '../../../../shared/components/TitleWithButtons';
import TransactionModel from '../../../../shared/components/TransactionModel';
import IncomeRemainderForm from '../Form';
import Heading from '../../../../shared/components/Heading';
import IncomeRemainderTable from '../Table';
import { FourthModel } from '../../../../shared/components/Modal/ModelSize';
import AppConfirmationModal from '@crema/components/AppConfirmationModal';
import { Modal } from 'antd';
import EditIncomeForm from '../../../../modules/dashboards/Financial/Income/IncomeForm/EditIncomeForm';
import EditIncomeRemainderForm from "../Form/EditIncomeRemainder";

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
  const [isAddIncomeRemainderModelOpen, setIsAddIncomeRemainderModelOpen] = useState(false);
  const [tableData, setTableData] = useState<IncomeFormProps[]>([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteKey, setDeleteKey] = useState<number | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editKey, setEditKey] = useState<number | null>(null);
  const [editFormData, setEditFormData] = useState<IncomeFormProps | null>(null);

  const handleAddIncomeRemainder = (formData: IncomeFormProps) => {
    setTableData((prevData) => [...prevData, { ...formData, key: Date.now() }]);
    setIsAddIncomeRemainderModelOpen(false);
  };

  const handleDeleteClick = (key: number) => {
    setDeleteKey(key);
    setIsDeleteModalOpen(true);
  };
  
  const handleDeleteConfirm = () => {
    if (deleteKey !== null) {
      setTableData((prev) => prev.filter((item) => item.key !== deleteKey));
      setDeleteKey(null);
    }
    setIsDeleteModalOpen(false);
  };

  const handleEditClick = (key: number) => {
    setEditKey(key);
    const currentRecord = tableData.find(item => item.key === key);
    if (currentRecord) {
      setEditFormData(currentRecord); // Store the current record's data for editing
    }
    setIsEditModalOpen(true);
  };
  
  const handleEditFieldChange = (field: keyof IncomeFormProps, value: string | boolean) => {
    if (editFormData) {
      setEditFormData({ ...editFormData, [field]: value });
    }
  };

  const handleEditConfirm = () => {
    if (editKey !== null && editFormData) {
      setTableData((prev) =>
        prev.map((item) => (item.key === editKey ? { ...editFormData } : item))
      );
      setEditKey(null);
      setEditFormData(null);
    }
    setIsEditModalOpen(false);
  };

  return (
    <div className="flex flex-col w-full justify-center">
      <AppCard>
        {tableData.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[300px]">
            <TitleWithButtons
              title="Add your income remainders to track your cash flow"
              buttons={[
                <Buttons
                  key="add-income-remainder"
                  color="success"
                  label="Add Income Remainder"
                  icon={<FaPlus />}
                  variant=""
                  onClick={() => setIsAddIncomeRemainderModelOpen(true)}
                />
              ]}
            />
          </div>
        ) : (
          <div className="flex items-end justify-end mb-4">
            <Buttons
              key="add-income-remainder"
              color="success"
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
            onEdit={handleEditClick} // Use handleEditClick here
            onDelete={handleDeleteClick} // Use handleDeleteClick here
          />
        )}

        <FourthModel
          isOpen={isAddIncomeRemainderModelOpen}
          onClose={() => setIsAddIncomeRemainderModelOpen(false)}
        >
          <div className="flex flex-col">
            <h3 className="text-xl">Add Income Remainder</h3>
            <IncomeRemainderForm onSubmit={handleAddIncomeRemainder} />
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

        <Modal
          title="Edit Income Remainder"
          open={isEditModalOpen}
          onOk={handleEditConfirm}
          onCancel={() => {
            setIsEditModalOpen(false);
            setEditKey(null);
            setEditFormData(null);
          }}
        >
              < EditIncomeRemainderForm
                initialValues={editFormData}
                onCancel={() => setIsEditModalOpen(false)}
                onSubmit={handleEditConfirm}
              />
        </Modal>
      </AppCard>
    </div>
  );
};

export default IncomeRemainderPage;
