import React, { useState } from "react";
import { AiOutlineEye } from "react-icons/ai";
import { FaPencil } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
// import ReusableTable from "@components/ReusableTable";
import Buttons from "@/shared/components/Button";
import { Modal } from "@/shared/components/Modal/ModelSize";
import EditInvestorTable from "./EditInvestorTable";
import ReusableTable from "@/shared/components/TableCompo";

interface Investor {
  id: number;
  first_name: string;
  last_name: string;
  investor_type: string;
  remarks: string;
  is_primary: boolean;
}

interface CustomTableProps {
  data: Investor[];
  onView: (investor: Investor) => void;
  onEdit: (investor: Investor) => void;
  onDelete: (id: number) => void;
}

const Investortable: React.FC<CustomTableProps> = ({
  data,
  onView,
  onEdit,
  onDelete,
}) => {
  const [isSecondModelOpen, setIsSecondModelOpen] = useState<boolean>(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [viewRecord, setViewRecord] = useState<Investor | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [editRecord, setEditRecord] = useState<Investor | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 10;

  const handleEditClick = (investor: Investor) => {
    setEditRecord(investor);
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = (updatedRecord: Investor) => {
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

  const handleViewClick = (investor: Investor) => {
    setViewRecord(investor);
    setIsViewModalOpen(true);
  };

  const columns = [
    {
      title: "SN",
      key: "id",
      render: (_text: string, _record: Investor, index: number) => {
        return <div>{(currentPage - 1) * pageSize + index + 1}</div>;
      },
    },
    { title: "First Name", dataIndex: "first_name", key: "firstNname" },
    { title: "Last Name", dataIndex: "last_name", key: "lastName" },
    { title: "Investor Type", dataIndex: "investor_type", key: "investorType" },
    { title: "Remarks", dataIndex: "remarks", key: "remarks" },
    {
      title: "Primary Investor",
      key: "is_primary",
      dataIndex: "is_primary",
      render: (is_primary: boolean) => (is_primary ? "Yes" : "No"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (investor: Investor) => (
        <div className="flex gap-2">
          <Buttons
            color="success"
            icon={<AiOutlineEye />}
            onClick={() => handleViewClick(investor)}
          />
          <Buttons
            color="success"
            icon={<FaPencil />}
            onClick={() => handleEditClick(investor)}
          />
          <Buttons
            color="danger"
            icon={<FaTrash />}
            onClick={() => handleDeleteClick(investor?.id)}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <ReusableTable
        columns={columns}
        data={data}
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          onChange: (page) => {
            setCurrentPage(page);
          },
        }}
        hoverColor
      />

      <Modal isOpen={isSecondModelOpen} onClose={cancelDelete}>
        <div>
          <p>Are you sure you want to delete?</p>
          <div className="flex gap-2 mt-2 justify-end ">
            <Buttons
              color="danger"
              label="Confirm"
              onClick={confirmDelete}
              className="h-6 w-15"
            />
            <Buttons
              color="primary"
              label="Cancel"
              onClick={cancelDelete}
              className="h-6 w-15"
            />
          </div>
        </div>
      </Modal>

      {viewRecord && (
        <Modal
          isOpen={isViewModalOpen}
          onClose={() => setIsViewModalOpen(false)}
          size="small"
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
        </Modal>
      )}
      {isEditModalOpen && editRecord && (
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          size="large"
        >
          <EditInvestorTable
            investor={editRecord}
            onSubmit={handleEditSubmit}
          />
        </Modal>
      )}
    </>
  );
};

export default Investortable;
