import { Col } from "antd";
import AppLoader from "@crema/components/AppLoader";
import AppAnimate from "@crema/components/AppAnimate";
import AppRowContainer from "@crema/components/AppRowContainer";


import type { CRMType } from "@crema/types/models/dashboards/CRM";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import PortfolioMiniCard from "../CommonComponents/PortfolioMiniCard";
// import DropdownPage from "../DropdownPage";
import AppSelect from "@crema/components/AppSelect";
import { useIntl } from "react-intl";
import InvestmentChart from "@components/PortfilioComponent/InvestmentChart.tsx";
import MarketValueChart from "@components/PortfilioComponent/MarketValueChart";


const PortfolioPage = () => {
    const [{ apiData: crmData, loading }] =
        useGetDataApi<CRMType>("/dashboard/crm");

    // const investmentData = {
    //     series: [44, 55, 13, 43, 22],
    //     labels: ['Stocks', 'Bonds', 'Real Estate', 'Commodities', 'Cash'],
    // };

    // const marketValueData = {
    //     series: [44, 55, 41, 17, 15],
    //     labels: ['US Market', 'Europe', 'Asia', 'Emerging', 'Others'],
    // };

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
                    <div className=" flex items-center justify-center text-3xl font-bold mb-2">
                        Investor Portfolio
                    </div>
                    <span className="flex w-full justify-end gap-4 p-2">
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
                    </span>

                    <AppRowContainer delay={150} >


                        {crmData.PortfolioData.map((data) => (

                            <Col key={data.id} xs={24} sm={8} lg={6} xl={4} >
                                <PortfolioMiniCard
                                    data={data}
                                />
                            </Col>

                        ))}
                        <div className="w-full gap-2 p-4">
                            <div className="text-2xl font-semibold  bg-white w-full p-2 rounded-xl ">
                                Current Investment Allocation:
                                <div className=" flex justify-between items-center w-full md:flex-col md:items-start">
                                    <div className=" text-gray-500 text-center w-1/2 mt-2 ">
                                        Investment
                                        <InvestmentChart
                                            series={crmData.InvestmentData.map((data) => data.series)}
                                            labels={crmData.InvestmentData.map((data) => data.labels)}
                                            width={300}
                                            height={250}
                                            responsiveBreakpoint={400}
                                        />
                                    </div>
                                    <div className="text-gray-500 text-center w-1/2 mt-2">
                                        Market Value
                                        <MarketValueChart
                                            series={crmData.MarketValueData.map((data) => data.series)}
                                            labels={crmData.MarketValueData.map((data) => data.series)}
                                            width={300}
                                            height={200}
                                            responsiveBreakpoint={400}
                                        />
                                    </div>
                                </div>

                            </div>
                        </div>

                    </AppRowContainer>
                </AppAnimate>
            )}




            {/* <div className=" flex justify-between items-center w-full gap-4  p-2">
                <div className=" h-20 p-4 gap-2 bg-gray-300">card</div>
                <div className=" h-20 p-4 gap-2 bg-gray-300">card</div>
                <div className=" h-20 p-4 gap-2 bg-gray-300">card</div>
                <div className=" h-20 p-4 gap-2 bg-gray-300">card</div>
            </div> */}
        </>
    )
}

export default PortfolioPage;
