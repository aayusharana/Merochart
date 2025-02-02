import { Col } from "antd";
import AppLoader from "@crema/components/AppLoader";
import AppAnimate from "@crema/components/AppAnimate";
import AppRowContainer from "@crema/components/AppRowContainer";
import type { CRMType } from "@crema/types/models/dashboards/CRM";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import AppSelect from "@crema/components/AppSelect";
import ProgressBarPage from "./ProgressBarPage";
import MyHolding from "./Holding";
import ScriptHistory from "./ScriptHistory";
import OverAllPortfolio from "./OverAllPortfolio";
import SystemGiven from "./SystemGiven";
import InvestmentAllocationChart from "./PortfolioCharts/InvestmentAllocationChart";
import WatchListAddPage from "./WatchListAdd";
import StatusMiniCard from "../CommonComponents/StatusMiniCard";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { FcMoneyTransfer } from "react-icons/fc";


const PortfolioPage = () => {
  const [ltp, setLtp] = useState<any>();
  const [investorData, setInvestorData] = useState<any>([]);
  const [portfolioData, setPortfolioData] = useState<any>([]);
  const [investorType, setInvestorType] = useState<any>("");
  const [filteredInvestorData, setFilteredInvestorData] = useState<any>([]);
  const { accessToken } = useSelector((state: any) => state.auth);

  const getData = async () => {
    try {
      const data = await jwtAxios.get("/api/market/index/?symbol=nepse");
      setLtp(data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    const selectInvestor = investorData.find(
      (item: any) => item?.first_name === investorType
    );
    setFilteredInvestorData(selectInvestor || null);
  }, [investorType, investorData]);

  const [{ apiData: crmData, loading }] =
    useGetDataApi<CRMType>("/dashboard/crm");

  const handleSelectionType = (data: CRMType) => {
    setInvestorType(value);
  };

  const investor = async () => {
    const response = await jwtAxios.get("/api/investor/", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    setInvestorData(response?.data?.results);
  };

  useEffect(() => {
    investor();
  }, []);

  const investorTypes = [
    ...new Set(investorData.map((item: any) => item.investor_type)),
  ];

  const ChooseInvestor = [
    ...new Set(investorData.map((item: any) => item.first_name)),
  ];

  const portfolioStatus = async () => {
    try {
      const response = await jwtAxios.get(
        `/api/portfolio/stats/${filteredInvestorData?.id}/`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );

      setPortfolioData(response.data);
    } catch (error) {
      console.error("Error fetching portfolio data:", error);
    }
  };

  useEffect(() => {
    if (filteredInvestorData?.id) {
      portfolioStatus();
    }
  }, [filteredInvestorData]);

  return (
    <>
      {loading ? (
        <AppLoader />
      ) : (
        <AppAnimate animation="transition.slideUpIn" delay={200}>
          <div className="flex w-full justify-between gap-4 p-2 mb-4 ">
            <div className="text-gray-500 font-bold text-xl">
              Nepse :
              <span className=" w-full justify-center items-center">
                {ltp && ltp.length > 0
                  ? `${ltp[0]?.close} (${ltp[0]?.percent_change}%)`
                  : "Loading..."}{" "}
              </span>
            </div>
            <div className=" flex gap-5 ">
              <div className="text-gray-500 font-bold text-xl">
                Choose Investor:
                <AppSelect
                  menus={ChooseInvestor}
                  defaultValue="Dipa"
                  onChange={(value: any) => handleSelectionType(value)}
                />
              </div>
              <div className="text-gray-500 font-bold text-xl">
                Investor Type:
                <AppSelect
                  menus={investorTypes}
                  defaultValue="individual"
                  onChange={handleSelectionType}
                />
              </div>
            </div>
          </div>
          <AppRowContainer delay={150}>
            {portfolioData &&
              portfolioData.map((data: any, index: number) => (
                <>
                  <Col key={`investment-${index}`} xs={24} sm={8} lg={6} xl={4}>
                    <StatusMiniCard
                      data={{
                        ...data,
                        label: "Investment",
                        value: data.investment,
                        icon: <FcMoneyTransfer />,
                      }}
                    />
                  </Col>
                  <Col key={`unrealized-${index}`} xs={24} sm={8} lg={6} xl={4}>
                    <StatusMiniCard
                      data={{
                        ...data,
                        label: "Unrealized Gain",
                        value: data.unrealized_gain,
                        icon: <FcMoneyTransfer />,
                      }}
                    />
                  </Col>
                  <Col key={`realized-${index}`} xs={24} sm={8} lg={6} xl={4}>
                    <StatusMiniCard
                      data={{
                        ...data,
                        label: "Realized Gain",
                        value: data.realized_gain,
                        icon: <FcMoneyTransfer />,
                      }}
                    />
                  </Col>
                </>
              ))}

            <InvestmentAllocationChart />
            <div className=" w-full flex gap-6 p-6">
              <OverAllPortfolio />
              <SystemGiven />
            </div>
            <ProgressBarPage />
          </AppRowContainer>
        </AppAnimate>
      )}
      <WatchListAddPage />

      <MyHolding />
      <ScriptHistory />
    </>
  );
};

export default PortfolioPage; 
