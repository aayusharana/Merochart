
import AppLoader from '@crema/components/AppLoader';
import AppAnimate from '@crema/components/AppAnimate';
import AppRowContainer from '@crema/components/AppRowContainer';
import { useGetDataApi } from '@crema/hooks/APIHooks';
import { CurrentInvestmentSectorType } from '@crema/types/models/dashboards/InvestmentSector';
import InvestmentSectorCard from './InvestmentSectorCard';
import Transaction from './Transactions';
import Investor from './Investor';
import AppCard from '@crema/components/AppCard';
import { Col, Spin } from 'antd';

const InvestmentSector = () => {
  <Spin delay={2000} />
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
            <div className="flex flex-col w-full">
             
              <InvestmentSectorCard />
              <div className="flex flex-row">

                <Col xs={20} lg={12} >
                <AppCard  className="flex justify-center h-[500px]">
                <Investor />
              </AppCard>
                </Col>
            
             
                <Col xs={20} lg={12} >
              <AppCard className=" flex justify-center h-[500px]">
                <Transaction />
              </AppCard>
              </Col>

            </div>
            </div>
          </AppRowContainer>
        </AppAnimate>
      )}
    </div>
  );
};

export default InvestmentSector;
