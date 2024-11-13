
import AppLoader from '@crema/components/AppLoader';
import AppAnimate from '@crema/components/AppAnimate';
import AppRowContainer from '@crema/components/AppRowContainer';
import { Col } from 'antd';
import { useGetDataApi } from '@crema/hooks/APIHooks';
import { CurrentInvestmentSectorType } from '@crema/types/models/dashboards/InvestmentSector';
import InvestmentSectorCard from '../../../shared/components/InvestmentSectorCard';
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
                    <Col span={24}>

                   <InvestmentSectorCard />
                    </Col>
                </AppRowContainer>
                </AppAnimate>
            )}


        </div>
    );
};

export default InvestmentSector;
