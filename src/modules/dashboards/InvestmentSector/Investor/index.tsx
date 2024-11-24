import React, { useState } from 'react';
import Buttons from '../../../../shared/components/Button';
import { ThirdModel } from '../../../../shared/components/Modal/ModelSize';
import { FaPlus, FaPlusCircle } from 'react-icons/fa';
import TitleWithButtons from '../../../../shared/components/TitleWithButtons';

const Investor = () => {
    const [isAddCurrentInvestorModelOpen, setIsAddCurrentInvestorModelOpen] = useState(false);
    const [isManageCurrentInvestorModelOpen, setIsManageCurrentInvestorModelOpen] = useState(false);

    return (
        <div>
            <TitleWithButtons
            title=' Add and Manage Current Investor'
            buttons={[
                <Buttons
                    color="success"
                    label="Add Current Investor"
                    icon={<FaPlus />}
                    onClick={() => setIsAddCurrentInvestorModelOpen(true)}
                />,
                <Buttons
                    color="danger"
                    label="Manage Current Investor"
                    onClick={() => setIsManageCurrentInvestorModelOpen(true)}
                />
            ]}

            />
            <div className="flex flex-col justify-center items-center mb-6">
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
