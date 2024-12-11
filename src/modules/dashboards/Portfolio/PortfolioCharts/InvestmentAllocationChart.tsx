import AppCard from "@crema/components/AppCard"
import AppSelect from "@crema/components/AppSelect"
import crmData from "@crema/mockapi/fakedb/dashboard/crm"
import { CRMType } from "@crema/types/models/dashboards/CRM"
import InvestmentChart from "@components/PortfilioComponent/InvestmentChart.tsx"
import MarketValueChart from "@components/PortfilioComponent/MarketValueChart"

const InvestmentAllocationChart = () => {

    const handleSelectionType = (data: CRMType) => {
        console.log("data: ", data);
    };

  return (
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

                    // yaha cremadata lai direct import nagari useapi hooks bata import 
                    // garera ni use garna milxh like as fortfolio main page ma 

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
  )
}

export default InvestmentAllocationChart
