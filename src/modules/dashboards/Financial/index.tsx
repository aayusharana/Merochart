import AppAnimate from "@crema/components/AppAnimate";
import AppLoader from "@crema/components/AppLoader";
import AppRowContainer from "@crema/components/AppRowContainer";
import { Col } from "antd";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import PortfolioMiniCard from "../CommonComponents/PortfolioMiniCard";
import AppCard from "@crema/components/AppCard";
import SimpleLineChart from "@components/charts/SimpleLineChart";
import { FinancialType } from "@crema/types/models/dashboards/Financial";

const FinancialDashboard = () => {
  const [{ apiData: financialData, loading }] =
    useGetDataApi<FinancialType>("/dashboard/financial");

  return (
    <>
      {loading ? (
        <AppLoader />
      ) : (
        <AppAnimate animation="transition.slideUpIn" delay={200}>
          <div className="flex w-full justify-start gap-2 p-2 mb-2">
            <div className="text-gray-600 font-bold text-xl">Dashboard</div>
          </div>

          <AppRowContainer delay={150}>
            {financialData?.FinanceStatusData?.map((data) => (
              <Col key={data.id} xs={24} sm={12} lg={6}>
                <PortfolioMiniCard data={data} />
              </Col>
            ))}
          </AppRowContainer>

          <Col xs={12} xl={16} className="mb-4">
            <AppCard title="Income & Expenses" className=" p-4">
              <SimpleLineChart
                data={financialData?.IncomeChartdata || []}
                xAxisKey="name"
                lines={[
                  { key: "income", color: "#4299E1" },
                  { key: "expenses", color: "#F04F47" },
                ]}
              />
            </AppCard>
          </Col>
          <Col xs={12} xl={8} className="mb-4">
          hgg
          </Col>

          <div className="flex w-full gap-6">
            <AppCard className="w-2/3">hello</AppCard>
            <AppCard className="w-1/3">hello card</AppCard>
          </div>
        </AppAnimate>
      )}
    </>
  );
};

export default FinancialDashboard;
