
import AppLoader from '@crema/components/AppLoader';
import AppAnimate from '@crema/components/AppAnimate';
import AppRowContainer from '@crema/components/AppRowContainer';
import { Col } from 'antd';
import { useGetDataApi } from '@crema/hooks/APIHooks';
import { CurrentInvestmentSectorType } from '@crema/types/models/dashboards/InvestmentSector';
import InvestmentSectorCard from '../../../shared/components/InvestmentSectorCard';
import Transaction from '../../../shared/components/Transactions';
// 



const InvestmentSector = () => {
    const [{ apiData: crmData, loading }] =
    useGetDataApi<CurrentInvestmentSectorType>("/dashboard/crm");

    return (
        <div>
            {loading ? (
                <AppLoader />
            ) : (
                <AppAnimate animation="transition.slideUpIn" delay={500}>
                <AppRowContainer>
                   
                    <div className='flex w-full justify-center h-[600px] bg-white border-2 rounded-lg space-y-8'>
                    <div className='flex flex-col m-5 space-y-10 w-full'>
                    <InvestmentSectorCard />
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
