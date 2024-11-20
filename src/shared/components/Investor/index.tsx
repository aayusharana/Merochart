import React, { useState } from 'react';
import Buttons from '../Button';
import { ThirdModel } from '../Modal/ModelSize';
import { FaPlusCircle } from 'react-icons/fa';

const Investor = () => {
    const [isAddCurrentInvestorModelOpen, setIsAddCurrentInvestorModelOpen] = useState(false);
    const [isManageCurrentInvestorModelOpen, setIsManageCurrentInvestorModelOpen] = useState(false);

    return (
        <div className="p-6">
            <div className="flex flex-col justify-center items-center mb-6">
                <h2 className="p-4 font-bold text-xl text-center">
                    Add and Manage Current Investor
                </h2>
                <div className="flex flex-row space-x-4">
                    {/* Add Investor Button */}
                    <Buttons
                        color="success"
                        label="Add Current Investor"
                        icon={<FaPlusCircle />}
                        onClick={() => setIsAddCurrentInvestorModelOpen(true)}
                    />

                    {/* Manage Investor Button */}
                    <Buttons
                        color="danger"
                        label="Manage Current Investor"
                        onClick={() => setIsManageCurrentInvestorModelOpen(true)}
                    />
                </div>

                {/* Add Investor Modal */}
                <ThirdModel
                    isOpen={isAddCurrentInvestorModelOpen}
                    onClose={() => setIsAddCurrentInvestorModelOpen(false)}
                >
                    <div className="p-4">
                        <h3 className="text-lg font-bold mb-4">Add Current Investor</h3>
                        <p>Provide the details for adding a new investor here.</p>
                        {/* Add form or content here */}
                    </div>
                </ThirdModel>

                {/* Manage Investor Modal */}
                <ThirdModel
                    isOpen={isManageCurrentInvestorModelOpen}
                    onClose={() => setIsManageCurrentInvestorModelOpen(false)}
                >
                    <div className="p-4">
                        <h3 className="text-lg font-bold mb-4">Manage Current Investor</h3>
                        <p>View, edit, or remove existing investors.</p>
                        {/* Add table or list for managing investors here */}
                    </div>
                </ThirdModel>
            </div>
        </div>
    );
};

export default Investor;
