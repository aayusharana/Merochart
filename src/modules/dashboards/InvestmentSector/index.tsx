import React from 'react';
import AppLoader from '@crema/components/AppLoader';
import AppAnimate from '@crema/components/AppAnimate';
import AppRowContainer from '@crema/components/AppRowContainer';
import { useGetDataApi } from '@crema/hooks/APIHooks';
import { CurrentInvestmentSectorType } from '@crema/types/models/dashboards/InvestmentSector';
import InvestmentSectorCard from '../../../shared/components/InvestmentSectorCard';
import Transaction from '../../../shared/components/Transactions';
import Investor from '../../../shared/components/Investor';

const InvestmentSector = () => {
    // Fetching data using the custom hook
    const [{ apiData: crmData, loading }] =
        useGetDataApi<CurrentInvestmentSectorType>('/dashboard/crm');

    return (
        <div>
            {loading ? (
                // Show loader while fetching data
                <AppLoader />
            ) : (
                // Animate components after data is loaded
                <AppAnimate animation="transition.slideUpIn" delay={500}>
                    <AppRowContainer>
                        <div className='flex flex-col w-full justify-cente h-[600px]'>
                            <InvestmentSectorCard />

                            {/* Main Content Section */}
                            <div className="flex flex-col w-full justify-center h-[700px] border-2 rounded-lg bg-white pb-6 space-y-6">
                                    <Investor />
                                    <Transaction />
                               
                            </div>
                        </div>

                    </AppRowContainer>
                </AppAnimate>
            )}
        </div>
    );
};

export default InvestmentSector;
