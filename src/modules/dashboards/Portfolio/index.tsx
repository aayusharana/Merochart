import { Col } from "antd";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import AppLoader from "@crema/components/AppLoader";
import AppAnimate from "@crema/components/AppAnimate";
import AppRowContainer from "@crema/components/AppRowContainer";
import AppSelect from "@crema/components/AppSelect";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import type { CRMType } from "@crema/types/models/dashboards/CRM";
import ProgressBarPage from "./ProgressBarPage";
import MyHolding from "./Holding";
import ScriptHistory from "./ScriptHistory";
import OverAllPortfolio from "./OverAllPortfolio";
import SystemGiven from "./SystemGiven";
import InvestmentAllocationChart from "./PortfolioCharts/InvestmentAllocationChart";
import WatchListAddPage from "./WatchListAdd";
import StatusMiniCard from "../CommonComponents/StatusMiniCard";
import {
  AiOutlineFund,
  AiOutlineMoneyCollect,
  AiOutlineRise,
} from "react-icons/ai";
import { InvestorType, NepseDataType, PortfolioDataType } from "src/utils/type";
import { RootState } from "@store/store";

const PortfolioPage = () => {
  const [ltp, setLtp] = useState<NepseDataType[]>([]);
  const [investorData, setInvestorData] = useState<InvestorType[]>([]);
  const [portfolioData, setPortfolioData] = useState<PortfolioDataType[]>([]);
  const [investorType, setInvestorType] = useState<string>("");
  const [filteredInvestorData, setFilteredInvestorData] =
    useState<InvestorType | null>(null);
  const { accessToken } = useSelector((state: RootState) => state.auth);
  const [defaultInvestor, setDefaultInvestor] = useState<string>("");
  const [defaultInvestorType, setDefaultInvestorType] = useState<string>("");

  useEffect(() => {
    const fetchNepseData = async () => {
      try {
        const response = await jwtAxios.get("/api/market/index/?symbol=nepse");
        setLtp(response.data);
      } catch (error) {
        console.error("Error fetching Nepse data:", error);
      }
    };
    fetchNepseData();
  }, []);

  const [{ apiData: crmData, loading }] =
    useGetDataApi<CRMType>("/dashboard/crm");

  useEffect(() => {
    const fetchInvestors = async () => {
      try {
        const response = await jwtAxios.get("/api/investor/", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        setInvestorData(response.data.results);
      } catch (error) {
        console.error("Error fetching investors:", error);
      }
    };
    fetchInvestors();
  }, [accessToken]);

  useEffect(() => {
    if (filteredInvestorData?.id) {
      const fetchPortfolioStatus = async () => {
        try {
          const response = await jwtAxios.get(
            `/api/portfolio/stats/${filteredInvestorData.id}/`,
            {
              headers: { Authorization: `Bearer ${accessToken}` },
            }
          );
          setPortfolioData(response?.data);
        } catch (error) {
          console.error("Error fetching portfolio data:", error);
        }
      };
      fetchPortfolioStatus();
    }
  }, [filteredInvestorData, accessToken]);

  const handleSelectionType = (value: string) => {
    setInvestorType(value);
    const selectedInvestor = investorData.find(
      (investor) => investor.first_name === value
    );
    if (selectedInvestor) {
      setDefaultInvestorType(selectedInvestor.investor_type);
      setFilteredInvestorData(selectedInvestor);
    }
  };

  const investorTypes = [
    ...new Set(investorData.map((item) => item.investor_type)),
  ];
  const chooseInvestor = [
    ...new Set(investorData.map((item) => item.first_name)),
  ];
  const totalInvestment =
    portfolioData?.reduce((sum, item) => sum + item.investment, 0) ?? 0;
  const totalUnrealizedGain =
    portfolioData?.reduce((sum, item) => sum + item.unrealized_gain, 0) ?? 0;
  const totalRealizedGain =
    portfolioData?.reduce((sum, item) => sum + item.realized_gain, 0) ?? 0;

  return (
    <>
      {loading ? (
        <AppLoader />
      ) : (
        <AppAnimate animation="transition.slideUpIn" delay={200}>
          <div className="flex w-full justify-between gap-4 p-2 mb-4">
            <div className="text-gray-500 font-semibold text-2xl">
              Nepse:&nbsp;
              <span className="text-lg font-bold ">{ltp?.[0]?.close}</span>
              &nbsp;
              {ltp?.length > 0 && ltp[0] ? (
                <span
                  className={`text-sm font-medium ${
                    ltp[0].difference < 0 ? "text-red-500" : "text-green-500"
                  }`}
                >
                  {ltp[0].difference} ({ltp[0].percent_change}%)
                </span>
              ) : (
                <span className="text-sm text-gray-600">Loading...</span>
              )}
            </div>
            <div className="flex gap-5">
              <div className="text-gray-500 font-bold text-xl">
                Choose Investor:
                <AppSelect
                  menus={chooseInvestor}
                  defaultValue={defaultInvestor}
                  onChange={handleSelectionType}
                />
              </div>
              <div className="text-gray-500 font-bold text-xl">
                Investor Type:
                <AppSelect
                  menus={investorTypes}
                  value={defaultInvestorType}
                  onChange={handleSelectionType}
                />
              </div>
            </div>
          </div>
          <AppRowContainer delay={150}>
            {portfolioData.length > 0 && (
              <>
                <Col xs={24} sm={8} lg={6} xl={4}>
                  <StatusMiniCard
                    data={{
                      id: 1,
                      label: "Investment",
                      value: totalInvestment.toString(),
                      icon: <AiOutlineMoneyCollect size={25} color="green" />,
                    }}
                  />
                </Col>
                <Col xs={24} sm={8} lg={6} xl={4}>
                  <StatusMiniCard
                    data={{
                      id: 2,
                      label: "Unrealized Gain",
                      value: totalUnrealizedGain.toString(),
                      icon: <AiOutlineFund size={25} color="green" />,
                    }}
                  />
                </Col>
                <Col xs={24} sm={8} lg={6} xl={4}>
                  <StatusMiniCard
                    data={{
                      id: 3,
                      label: "Realized Gain",
                      value: totalRealizedGain.toString(),
                      icon: <AiOutlineRise size={25} color="green" />,
                    }}
                  />
                </Col>
              </>
            )}
            <InvestmentAllocationChart
              investorId={filteredInvestorData?.id ?? 0}
            />
            <div className=" w-full flex gap-4 p-4">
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
