import React, { useState } from "react";
import { message } from "antd";
import AppCard from "@crema/components/AppCard";
import AddIncomeForm from "./IncomeForm/AddIncomeForm";
import IncomeTable from "./IncomeTable";

const IncomeDashboard: React.FC = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editData, setEditData] = useState(null);
    const [investors, setInvestors] = useState([]);

    const handleAddInvestor = (formValues: any) => {
        const newInvestor = {
            id: investors.length + 1,
            ...formValues,
        };
        setInvestors([...investors, newInvestor]);
        message.success("Income added successfully.");
    };

    const handleEditInvestor = (updatedInvestor: any) => {
        const updatedInvestors = investors.map((investor) =>
            investor.id === updatedInvestor.id ? updatedInvestor : investor
        );
        setInvestors(updatedInvestors);
        message.success("Income updated successfully.");
    };

    const handleEditClick = (record: any) => {
        setEditData(record);
        setIsEditMode(true);
        setModalOpen(true);
    };

    const handleDeleteClick = (id: number) => {
        const filteredInvestors = investors.filter((investor) => investor.id !== id);
        setInvestors(filteredInvestors);
        message.success("Income deleted successfully.");
    };

    return (
        <AppCard className="my-4">
            {!investors.length ? (
                <div className="flex justify-center items-center my-4 h-[80px]">
                    <button
                        onClick={() => setModalOpen(true)}
                        style={{ backgroundColor: "green", padding: "10px 20px", color: "white", borderRadius: "5px", cursor: 'pointer' }}
                    >
                        Add Income
                    </button>
                </div>
            ) : (
                <div className="space-y-4 p-4 w-full">
                    <div className="flex justify-between">
                        <div>Search..</div>
                        <div className="relative">
                            <button
                                onClick={() => setModalOpen(true)}
                                className="bg-blue-700 hover:bg-green-500 text-white rounded-md p-2"
                            >
                                Add Income
                            </button>
                        </div>
                    </div>
                    <IncomeTable
                        data={investors}
                        onEdit={handleEditClick}
                        onDelete={handleDeleteClick}
                    />
                </div>
            )}

            {modalOpen && (
                <AddIncomeForm
                    isEditMode={isEditMode}
                    initialValues={isEditMode ? editData : null}
                    onCancel={() => {
                        setModalOpen(false);
                        setIsEditMode(false);
                        setEditData(null);
                    }}
                    onSubmit={isEditMode ? handleEditInvestor : handleAddInvestor}
                />
            )}
        </AppCard>
    );
};

export default IncomeDashboard;
