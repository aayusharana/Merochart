import React, { useState } from "react";
import TableCompo from "@components/TableCompo";
import Buttons from "@components/Button";
import { SecondModel, ThirdModel } from "@components/Modal/ModelSize";
import EditInvestorTable from "./EditInvestorTable";

interface DataType {
  key: number;
  firstName: string;
  lastName: string;
  investorType: string;
  remark: string;
  isPrimaryInvestor: boolean;
}

interface CustomTableProps {
  data: DataType[];
  onView: (record: DataType) => void;
  onEdit: (record: DataType) => void;
  onDelete: (id: number) => void;
}

const Investortable: React.FC<CustomTableProps> = ({
  data,
  onEdit,
  onDelete,
}) => {
  const [isSecondModelOpen, setIsSecondModelOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [viewRecord, setViewRecord] = useState<DataType | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState<DataType | null>(null);

  const handleEditClick = (record: DataType) => {
    setEditRecord(record);
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = (updatedRecord: DataType) => {
    onEdit(updatedRecord);
    setIsEditModalOpen(false);
  };

  const handleDeleteClick = (id: number) => {
    setDeleteId(id);
    setIsSecondModelOpen(true);
  };

  const confirmDelete = () => {
    if (deleteId !== null) {
      onDelete(deleteId);
      setDeleteId(null);
      setIsSecondModelOpen(false);
    }
  };

  const cancelDelete = () => {
    setDeleteId(null);
    setIsSecondModelOpen(false);
  };

  const handleViewClick = (record: DataType) => {
    setViewRecord(record);
    setIsViewModalOpen(true);
  };

  const columns = [
    { title: "First Name", dataIndex: "firstName", key: "firstName" },
    { title: "Last Name", dataIndex: "lastName", key: "lastName" },
    { title: "Investor Type", dataIndex: "investorType", key: "investorType" },
    { title: "Remark", dataIndex: "remark", key: "remark" },
    {
      title: "Primary Investor",
      key: "isPrimaryInvestor",
      dataIndex: "isPrimaryInvestor",
      render: (isPrimaryInvestor: boolean) =>
        isPrimaryInvestor ? "Yes" : "No",
    },
    {
      title: "Actions",
      key: "actions",
      render: (record: DataType) => (
        <div className="flex gap-2">
          <Buttons
            color="success"
            label="View"
            onClick={() => handleViewClick(record)}
          />
          <Buttons
            color="default"
            label="Edit"
            onClick={() => handleEditClick(record)}
          />
          <Buttons
            color="danger"
            label="Delete"
            onClick={() => handleDeleteClick(record.key)}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <TableCompo
        columns={columns}
        data={data}
        pagination={{ pageSize: 5 }}
        hoverColor
        size="large"
      />

      <SecondModel isOpen={isSecondModelOpen} onClose={cancelDelete}>
        <div>
          <p>Are you sure you want to delete?</p>
          <div className="flex gap-2 mt-2 justify-end ">
            <Buttons color="danger" label="Confirm" onClick={confirmDelete} className="h-6 w-15" />
            <Buttons color="primary" label="Cancel" onClick={cancelDelete} className="h-6 w-15"/>
          </div>
        </div>
      </SecondModel>

      {viewRecord && (
        <SecondModel
          isOpen={isViewModalOpen}
          onClose={() => setIsViewModalOpen(false)}
        >
          <div>
            <h3 className="text-xl font-bold space-x-6 mb-2 ">
              Investor Details
            </h3>
            <p>
              <strong>First Name:</strong> {viewRecord.firstName}
            </p>
            <p>
              <strong>Last Name:</strong> {viewRecord.lastName}
            </p>
            <p>
              <strong>Investor Type:</strong> {viewRecord.investorType}
            </p>
            <p>
              <strong>Remark:</strong> {viewRecord.remark}
            </p>
            <p>
              <strong>Primary Investor:</strong>{" "}
              {viewRecord.isPrimaryInvestor ? "Yes" : "No"}
            </p>
            <div className="flex justify-end mt-4 ">
              <Buttons
                color="primary"
                label="Close"
                onClick={() => setIsViewModalOpen(false)}
              />
            </div>
          </div>
        </SecondModel>
      )}
       {isEditModalOpen && editRecord && (
        <ThirdModel isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)}>
          <EditInvestorTable record={editRecord} onSubmit={handleEditSubmit} />
        </ThirdModel>
      )}
    </>
  );
};

export default Investortable;
