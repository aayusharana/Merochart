import AppAnimate from "@crema/components/AppAnimate";
import AppLoader from "@crema/components/AppLoader";
import AppRowContainer from "@crema/components/AppRowContainer";
import { Col } from "antd";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import PortfolioMiniCard from "../CommonComponents/PortfolioMiniCard";
import AppCard from "@crema/components/AppCard";
import SimpleLineChart from "@/shared/components/charts/SimpleLineChart";
import { FinancialType } from "@crema/types/models/dashboards/Financial";
import useIntl from "react-intl/lib/src/components/useIntl";

const FinancialDashboard = () => {
  const [{ apiData: financialData, loading }] = useGetDataApi<FinancialType>(
    "/dashboard/financial"
  );

  const { messages } = useIntl();

  return (
    <>
      {loading ? (
        <AppLoader />
      ) : (
        <AppAnimate animation="transition.slideUpIn" delay={200}>
          <div className="flex w-full justify-start gap-2 p-2 mb-2">
            <div className="text-gray-600 font-bold text-xl">
              {messages["sidebar.financial.Dashboards"] as string}
            </div>
          </div>

          <AppRowContainer delay={150}>
            {financialData?.FinanceStatusData?.map((data) => (
              <Col key={data.id} xs={24} sm={12} lg={6}>
                <PortfolioMiniCard data={data} />
              </Col>
            ))}
          </AppRowContainer>
          <div className=" space-y-8">
            <div className="gap-8 w-full flex flex-wrap lg:flex-nowrap">
              <div className="w-full lg:w-2/3 xl:w-3/5">
                <AppCard title="Income & Expenses" className="p-2">
                  <SimpleLineChart
                    data={financialData?.IncomeChartdata || []}
                    xAxisKey="name"
                    lines={[
                      { key: "income", color: "#4299E1" },
                      { key: "expenses", color: "#F04F47" },
                    ]}
                  />
                </AppCard>
              </div>

              <div className="w-full lg:w-1/3 xl:w-2/5">
                <AppCard title="Income & Expenses Stats" className="p-2">
                  <div className="space-y-8">
                    <div className="flex justify-between items-center w-full">
                      <div>Income</div>
                      <div>No</div>
                    </div>
                    <div className="flex justify-between items-center w-full">
                      <div>Expenses</div>
                      <div>No</div>
                    </div>
                    <div className="flex justify-between items-center w-full">
                      <div>Saving</div>
                      <div>No</div>
                    </div>
                    <div className="flex justify-between items-center w-full">
                      <div>Investment</div>
                      <div>- %</div>
                    </div>
                    <div className="flex justify-between items-center w-full">
                      <div>Net-Worth</div>
                      <div>- %</div>
                    </div>
                  </div>
                </AppCard>
              </div>
            </div>
            <div className="w-full pb-4">
              <AppCard
                title="Saving growth/ Category-Wisse Spending"
                className="p-2 "
              >
                <SimpleLineChart
                  data={financialData?.IncomeChartdata || []}
                  xAxisKey="name"
                  height={320}
                  lines={[
                    { key: "income", color: "#4299E1" },
                    { key: "expenses", color: "#F04F47" },
                  ]}
                />
              </AppCard>
            </div>
          </div>
        </AppAnimate>
      )}
    </>
  );
};

export default FinancialDashboard;
