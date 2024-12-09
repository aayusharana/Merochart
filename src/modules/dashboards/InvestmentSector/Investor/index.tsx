import React, { useState } from 'react';
import Buttons from '../../../../shared/components/Button';
import { ThirdModel } from '../../../../shared/components/Modal/ModelSize';
import { FaPlus, FaPlusCircle } from 'react-icons/fa';
import TitleWithButtons from '../../../../shared/components/TitleWithButtons';
import InvestorForm from '../../../../shared/components/InvestorPage/Investorform';
import Investortable from '../../../../shared/components/InvestorPage/Investortable';
import AppCard from '@crema/components/AppCard';

interface NewInvestor {
    firstName: string;
    lastName: string;
    investorType: string;
    remark: string;
    isPrimaryInvestor: boolean;
  }
  
  interface Investor extends NewInvestor {
    key: string;
    tags: string[];
  }

const Investor = () => {
    const [isAddCurrentInvestorModelOpen, setIsAddCurrentInvestorModelOpen] = useState(false);
    const [isManageCurrentInvestorModelOpen, setIsManageCurrentInvestorModelOpen] = useState(false);
    const [investorData, setInvestorData] = useState<Investor[]>([]);

    const addInvestor = (newInvestor: NewInvestor) => {
        setInvestorData([
          ...investorData,
          {
            ...newInvestor,
            key: (investorData.length + 1).toString(),
            tags: newInvestor.isPrimaryInvestor ? ["primary"] : [],
          },
        ]);
        setIsAddCurrentInvestorModelOpen(false);
    };

    return (
        <div>
        <div className="flex flex-row space-x-4 justify-center">
                <Buttons
                    color="success"
                    label="Add Current Investor"
                    icon={<FaPlus />}
                    onClick={() => setIsAddCurrentInvestorModelOpen(true)}
                />
                <Buttons
                    color="success"
                    label="Manage Current Investor"
                    onClick={() => setIsManageCurrentInvestorModelOpen(true)}
                    />
               
        </div>
            
            <div className="flex flex-col justify-center items-center mb-6">
                {/* Add Investor Modal */}
                <ThirdModel
                    isOpen={isAddCurrentInvestorModelOpen}
                    onClose={() => setIsAddCurrentInvestorModelOpen(false)}
                >
                    <div className="p-4">
                        {/* <h3 className="text-lg font-bold mb-4">Add Current Investor</h3>
                        <p>Provide the details for adding a new investor here.</p> */}
                        <InvestorForm onSubmit={addInvestor} />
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
                        <div className='w-full overflow-x-auto '>
                        {investorData.length > 0 && <Investortable data={investorData} />}
                        </div>
                       
                    </div>
                </ThirdModel>
             
            </div>
        </div>
    );
};

export default Investor;
