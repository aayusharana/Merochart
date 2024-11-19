import { App, Col } from "antd";
import AppLoader from "@crema/components/AppLoader";
import AppAnimate from "@crema/components/AppAnimate";
import AppRowContainer from "@crema/components/AppRowContainer";


import type { CRMType } from "@crema/types/models/dashboards/CRM";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import PortfolioMiniCard from "../CommonComponents/PortfolioMiniCard";
// import DropdownPage from "../DropdownPage";
import AppSelect from "@crema/components/AppSelect";
import { useIntl } from "react-intl";
import InvestorsAddPage from "../Test";
import AppCard from "@crema/components/AppCard";
import ProgressBarPage from "./ProgressBarPage";
import MyHolding from "./Holding";
import ScriptHistory from "./ScriptHistory";
import OverAllPortfolio from "./OverAllPortfolio";
import SystemGiven from "./SystemGiven";
import InvestmentAllocationChart from "./PortfolioCharts/InvestmentAllocationChart";


const PortfolioPage = () => {
    const [{ apiData: crmData, loading }] =
        useGetDataApi<CRMType>("/dashboard/crm");

   

    const handleSelectionType = (data: CRMType) => {
        console.log("data: ", data);
    };
    const { messages } = useIntl();

    return (
        <>
            {loading ? (
                <AppLoader />

            ) : (
                <AppAnimate animation="transition.slideUpIn" delay={200}>
                    <div className=" flex items-center justify-center text-3xl font-bold mb-4">
                        Investor Portfolio
                    </div>
                    <div className="flex w-full justify-between gap-4 p-2 mb-4 ">
                        <div className="text-gray-500 font-bold text-xl">Nepse :
                            <span className=" w-full justify-center items-center"> 2757.27 ( 0.81%) </span>
                        </div>
                        <div className=" flex gap-2 ">
                            <div className="text-gray-500 font-bold text-xl">
                                Choose Investor:
                                <AppSelect
                                    menus={[
                                        "All Investors",
                                        "Top Investors",
                                        "New Investors",
                                        "Returning Investors"
                                    ]}
                                    defaultValue="All Investors"
                                    onChange={handleSelectionType}
                                />
                            </div>
                            <div className="text-gray-500 font-bold text-xl">
                                Investor Type:
                                <AppSelect
                                    menus={[
                                        "Individual",
                                        "Corporate",
                                        "Venture Capital",
                                        "Angel Investor"
                                    ]}
                                    defaultValue="Individual"
                                    onChange={handleSelectionType}
                                />
                            </div>
                        </div>
                    </div>
                    <AppRowContainer delay={150} >
                        {crmData.PortfolioData.map((data) => (
                            <Col key={data.id} xs={24} sm={8} lg={6} xl={4} >
                                <PortfolioMiniCard
                                    data={data}
                                />
                            </Col>
                        ))}
                        {/* <AppCard className=" w-full mx-4 mb-6">
                            <div className=" flex items-center justify-between  ">
                                <div className=" ">First card</div>
                                <div className=" ">First card</div>
                                <div className=" ">First card</div>
                                <div className=" ">First card</div>
                                <div className=" ">First card</div>
                                <div className=" ">First card</div>
                            </div>
                        </AppCard> */}

                        <InvestmentAllocationChart />
                        <div className=" w-full flex gap-6 p-6">
                            < OverAllPortfolio />
                            <SystemGiven />
                        </div>
                        <ProgressBarPage />
                    </AppRowContainer>
                </AppAnimate>
            )}
            <InvestorsAddPage />
            < MyHolding />
            <ScriptHistory />

            <div className=" w-full  justify-between flex gap-8 p-4 h-[300px]">
                <div className=" bg-white rounded-xl p-4 w-1/2 ">
                    <div className="  text-xl font-semibold">
                        OverAll Portfolio
                    </div>
                </div>
                <div className="bg-white rounded-xl p-4 w-1/2 ">
                    <div className=" text-xl font-semibold">
                        System Given
                    </div>
                </div>
            </div>
        </>
    )
}

export default PortfolioPage;
