import { Col } from "antd";
import AppLoader from "@crema/components/AppLoader";
import AppAnimate from "@crema/components/AppAnimate";
import AppRowContainer from "@crema/components/AppRowContainer";


import type { CRMType } from "@crema/types/models/dashboards/CRM";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import PortfolioMiniCard from "../CommonComponents/PortfolioMiniCard";
import DropdownPage from "../DropdownPage";


const PortfolioPage = () => {
    const [{ apiData: crmData, loading }] =
        useGetDataApi<CRMType>("/dashboard/crm");

    return (
        <>
            {loading ? (
                <AppLoader />

            ) : (

                <AppAnimate animation="transition.slideUpIn" delay={200}>
                    <div className=" flex items-center justify-center text-3xl font-semibold mb-4">
                        Investor Portfolio
                    </div>
                    <span className=" flex w-full justify-end ">
                            <div className="">Choose Investor: 
<DropdownPage />
                            </div>
                            <div className="">Investor Type:
                                
                            </div>
                        </span>
                    <AppRowContainer delay={150}>
                        

                        {crmData.PortfolioData.map((data) => (

                            <Col key={data.id} xs={24} sm={12} lg={6} xl={4} >
                                <PortfolioMiniCard
                                    data={data}

                                />
                            </Col>

                        ))}

                    </AppRowContainer>
                </AppAnimate>
            )}




            <div className=" flex justify-between items-center w-full gap-4  p-2">
                <div className=" h-20 p-4 gap-2 bg-gray-300">card</div>
                <div className=" h-20 p-4 gap-2 bg-gray-300">card</div>
                <div className=" h-20 p-4 gap-2 bg-gray-300">card</div>
                <div className=" h-20 p-4 gap-2 bg-gray-300">card</div>
            </div>
        </>
    )
}

export default PortfolioPage;
