import React, { useState } from "react";
import { message } from "antd";
import AppCard from "@crema/components/AppCard";
import TableCompo from "@components/TableCompo";
import Input from "@components/Input";
import JayModal from "@components/Modal/JayModel";

interface Investor {
    id: number;
    firstName: string;
    lastName: string;
    investorType: string;
}

const WatchListAddPage: React.FC = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [investors, setInvestors] = useState<Investor[]>([]);
    const [formValues, setFormValues] = useState({
        firstName: '',
        lastName: '',
        investorType: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormValues({ ...formValues, [name]: value });
    };

    const handleAddInvestor = () => {
        if (!formValues.firstName || !formValues.lastName || !formValues.investorType) {
            message.error("Please fill all fields.");
            return;
        }

        const newInvestor: Investor = {
            id: investors.length + 1,
            firstName: formValues.firstName,
            lastName: formValues.lastName,
            investorType: formValues.investorType,
        };

        setInvestors([...investors, newInvestor]);
        message.success("Investor added successfully.");
        setModalOpen(false);
        setFormValues({ firstName: '', lastName: '', investorType: '' });
    };

    const columns = [
        { title: 'ID', dataIndex: 'id', key: 'id' },
        { title: 'Symbool', dataIndex: 'symbool', key: 'symbool' },
        { title: 'Trade Type', dataIndex: 'TradeType', key: 'TradeType' },
        { title: 'Buy Range', dataIndex: 'buyRange', key: 'buyRange' },
        { title: 'TP1', dataIndex: 'tp1', key: 'tp1' },
        { title: 'Buying Pattern', dataIndex: 'buyingPattern', key: 'buyingPattern' },
        { title: 'Period', dataIndex: 'period', key: 'period' },
        { title: 'Stop Lose', dataIndex: 'stopLose', key: 'stopLose' },
        { title: 'Risk reward', dataIndex: 'riskreward', key: 'riskreward' },
        { title: 'Multibagar', dataIndex: 'multibagar', key: 'multibagar' },
        {
            title: 'Actions',
            dataIndex: 'actions',
            key: 'actions',
            render: () => (
                <span className=" flex gap-2">
                    <button onClick={() => setModalOpen(true)}
                        className=" bg-green-400 hover:bg-green-500 text-white rounded-md p-2 ">
                        Edit
                    </button>
                    <button onClick={() => setModalOpen(true)}
                        className=" bg-red-400 hover:bg-red-200 text-white rounded-md p-2 ">
                        Delete
                    </button>
                </span>
            ),

        },
    ];

    return (
        <AppCard className=" my-4">
            {!investors.length ? (
                <div className="flex justify-center items-center my-4 h-[80px]">
                    <button onClick={() => setModalOpen(true)} style={{ backgroundColor: "green", padding: "10px 20px", color: "white", borderRadius: "5px", cursor: 'pointer' }}>
                        Add WatchList
                    </button>
                </div>
            ) : (
                <div className=" space-y-4 p-4 w-full">
                    <div className=" flex justify-between ">
                        <div className="">
                            Search..
                        </div>
                        <div className="relative">
                            <button onClick={() => setModalOpen(true)} className=" bg-blue-700 hover:bg-green-500 position-absolute  text-white rounded-md p-2 " >
                                Add WatchList
                            </button>
                        </div>
                    </div>

                    <div>

                        <TableCompo
                            columns={columns}
                            data={investors}
                            pagination={{ pageSize: 3 }}
                        />
                    </div>
                </div>
            )}

            <JayModal
                open={modalOpen}
                titleContent="Add WatchList"
                content={
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <Input type="text" name="firstName" placeholder="First Name" value={formValues.firstName} onChange={handleInputChange} />
                        <Input type="text" name="lastName" placeholder="Last Name" value={formValues.lastName} onChange={handleInputChange} />
                        <Input type="text" name="investorType" placeholder="Investor Type" value={formValues.investorType} onChange={handleInputChange} />
                    </div>
                }
                cancelFn={() => setModalOpen(false)}
                buttons={[
                    {
                        label: 'Cancel',
                        onClick: () => setModalOpen(false),
                        type: 'secondary',
                    },
                    {
                        label: 'Add ',
                        onClick: handleAddInvestor,
                        type: 'primary',
                    },
                ]}
                width="40%"
                height="auto"
            />
        </AppCard>
    );
};

export default WatchListAddPage;
