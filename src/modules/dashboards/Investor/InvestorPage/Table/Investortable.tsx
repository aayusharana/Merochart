import React, { useState } from "react";
import TableCompo from "@components/TableCompo";
import Buttons from "@components/Button";
import { SecondModel, ThirdModel } from "@components/Modal/ModelSize";
import EditInvestorTable from "./EditInvestorTable";

interface DataType {
  id: number;
  first_name: string;
  last_name: string;
  investor_type: string;
  remarks: string;
  is_primary: boolean;
}

interface CustomTableProps {
  data: any[];
  onView: (record: DataType) => void;
  onEdit: (record: any) => void;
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
    console.log("id isss",{id})
    setDeleteId(id);
    setIsSecondModelOpen(true);
  };

  const confirmDelete = () => {
    console.log({deleteId})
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
    { title: "id", dataIndex: "id", key: "id" },
    { title: "First Name", dataIndex: "first_name", key: "firstNname" },
    { title: "Last Name", dataIndex: "last_name", key: "lastName" },
    { title: "Investor Type", dataIndex: "investor_type", key: "investorType" },
    { title: "Remarks", dataIndex: "remarks", key: "remarks" },
    {
      title: "Primary Investor",
      key: "is_primary",
      dataIndex: "is_primary",
      render: (is_primary: boolean) =>
        is_primary ? "Yes" : "No",
    },
    {
      title: "Actions",
      key: "actions",
      render: (record: DataType) => (
        <div className="flex gap-2">
          {/* <div>{record.id}</div> */}
          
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
            onClick={() => handleDeleteClick(record?.id)}
          />
        </div>
      ),
    },
  ];

  console.log({data})

  return (
    <>
      <TableCompo
        columns={columns}
        data={data}
        pagination={{ pageSize: 2 }}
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
              <strong>First Name:</strong> {viewRecord.first_name}
            </p>
            <p>
              <strong>Last Name:</strong> {viewRecord.last_name}
            </p>
            <p>
              <strong>Investor Type:</strong> {viewRecord.investor_type}
            </p>
            <p>
              <strong>Remarks:</strong> {viewRecord.remarks}
            </p>
            <p>
              <strong>Primary Investor:</strong>{" "}
              {viewRecord.is_primary ? "Yes" : "No"}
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
