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
import MarketValueChart from "@components/PortfilioComponent/MarketValueChart";
import InvestorsAddPage from "../Test";
import AppCard from "@crema/components/AppCard";
import ProgressBarPage from "./ProgressBarPage";
import InvestmentChart from "@components/PortfilioComponent/InvestmentChart.tsx";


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
                    <div className="flex w-full justify-between gap-4 p-2 pb-4 ">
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
                        <AppCard className=" w-full mx-4 mb-6">
                            <div className=" flex items-center justify-between  ">
                                <div className=" ">First card</div>
                                <div className=" ">First card</div>
                                <div className=" ">First card</div>
                                <div className=" ">First card</div>
                                <div className=" ">First card</div>
                                <div className=" ">First card</div>
                            </div>
                        </AppCard>

                        <div className="w-full ">
                            <AppCard className="gap-2 mx-4 ">
                                <div className=" justify-between flex ">
                                    <div className="text-xl font-semibold p-4 ">
                                        Current Investment Allocation:

                                    </div>
                                    <span className="flex justify-end gap-4 p-2">
                                        <div className="text-gray-500 font-bold text-xl">
                                            Sector:
                                            <AppSelect
                                                menus={[
                                                    " Banking",
                                                    "Microfinance",
                                                    "Insurence",
                                                    "Hotels",

                                                ]}
                                                defaultValue="All Investors"
                                                onChange={handleSelectionType}
                                            />
                                        </div>
                                        <div className="text-gray-500 font-bold text-xl">
                                            Company:
                                            <AppSelect
                                                menus={[
                                                    "NFS",
                                                    "HRL",
                                                    " ULBSL",
                                                    " Hathy",
                                                    "SONA",
                                                ]}
                                                defaultValue="Individual"
                                                onChange={handleSelectionType}
                                            />
                                        </div>
                                    </span>
                                </div>

                                <div className=" flex justify-between items-center w-full ">
                                    <div className=" text-gray-500 text-center w-1/2 mt-2 text-xl font-semibold">
                                        Investment
                                        <InvestmentChart
                                            series={crmData.InvestmentData.map((data) => data.series)}
                                            labels={crmData.InvestmentData.map((data) => data.labels)}
                                            width={300}
                                            height={250}
                                            responsiveBreakpoint={400}
                                        />
                                    </div>
                                    <div className="text-gray-500 text-center w-1/2 mt-2 text-xl font-semibold">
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

                            </AppCard>
                        </div>



                        <div className=" w-full flex gap-6 p-6">
                            <AppCard className=" w-1/2 p-2"
                                title="OverAll Portfolio"
                            >
                                <div className=" flex-col space-y-4">
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <AppCard className="  w-1/2 ">
                                            OverAll Purchase
                                        </AppCard>
                                        <AppCard className=" w-1/2 ">
                                            OverAll Sale
                                        </AppCard>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <AppCard className="  w-1/2 ">
                                            Taxes & Commision On Purchase
                                        </AppCard>
                                        <AppCard className=" w-1/2 ">
                                            Capital Gain tax
                                        </AppCard>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <AppCard className="  w-1/2 ">
                                            Commision on Sale
                                        </AppCard>
                                        <AppCard className=" w-1/2 ">
                                            Relised Gain/Loss
                                        </AppCard>
                                    </div>
                                </div>
                            </AppCard>
                            <AppCard className=" w-1/2 p-2"
                                title=" System Given"
                            >
                                <div className=" space-y-4">
                                    <div className=" flex justify-between  items-center w-full gap-4 ">
                                        <div className="">
                                            Total Signal given
                                        </div>
                                        <div className="">
                                            No
                                        </div>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <div className="">
                                            Win
                                        </div>
                                        <div className="">
                                            NO
                                        </div>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <div className="">
                                            Loss
                                        </div>
                                        <div className="">
                                            NO
                                        </div>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <div className="">
                                            Catch Signals
                                        </div>
                                        <div className="">
                                            - %
                                        </div>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <div className="">
                                            Lost Signals
                                        </div>
                                        <div className="">
                                            - %
                                        </div>
                                    </div>
                                    <div className=" flex justify-between items-center w-full gap-4 ">
                                        <div className="">
                                            Accuracy
                                        </div>
                                        <div className="">
                                            - %
                                        </div>
                                    </div>
                                </div>
                            </AppCard>
                        </div>


                        <ProgressBarPage />


                        <div className=" w-full bg-gray-100 justify-between flex gap-8 p-4 h-[300px]">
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


                    </AppRowContainer>
                </AppAnimate>
            )}

            <InvestorsAddPage />
        </>
    )
}

export default PortfolioPage;
