import { Col } from "antd";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { FcMoneyTransfer } from "react-icons/fc";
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

const PortfolioPage = () => {
  const [ltp, setLtp] = useState<any>();
  const [investorData, setInvestorData] = useState<any>([]);
  const [portfolioData, setPortfolioData] = useState<any>([]);
  const [investorType, setInvestorType] = useState<string>("");
  const [filteredInvestorData, setFilteredInvestorData] = useState<any>(null);
  const { accessToken, user } = useSelector((state: any) => state.auth);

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

  useEffect(() => {
    if (user) {
      setDefaultInvestor(user.first_name || "");
      setDefaultInvestorType(user.investor_type || "");
    }
  }, [user]);

  const [{ apiData: crmData, loading }] = useGetDataApi<CRMType>("/dashboard/crm");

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
          setPortfolioData(response.data);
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
      (investor: any) => investor.first_name === value
    );
    if (selectedInvestor) {
      setDefaultInvestorType(selectedInvestor.investor_type);
      setFilteredInvestorData(selectedInvestor);
    }
  };

  const investorTypes = [...new Set(investorData.map((item: any) => item.investor_type))];
  const chooseInvestor = [...new Set(investorData.map((item: any) => item.first_name))];

  return (
    <>
      {loading ? (
        <AppLoader />
      ) : (
        <AppAnimate animation="transition.slideUpIn" delay={200}>
          <div className="flex w-full justify-between gap-4 p-2 mb-4">
            <div className="text-gray-500 font-bold text-xl">
              Nepse:
              <span className="w-full justify-center items-center">
                {ltp?.length > 0 ? `${ltp[0]?.close} (${ltp[0]?.percent_change}%)` : "Loading..."}
              </span>
            </div>
            <div className="flex gap-5">
              <div className="text-gray-500 font-bold text-xl">
                Choose Investor:
                <AppSelect menus={chooseInvestor} 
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
            {portfolioData.map((data: any, index: number) => (
              <Col key={`investment-${index}`} xs={24} sm={8} lg={6} xl={4}>
                <StatusMiniCard
                  data={{ ...data, label: "Investment", value: data.investment, icon: <FcMoneyTransfer /> }}
                />
              </Col>
            ))}
            <InvestmentAllocationChart />
            <div className="w-full flex gap-6 p-6">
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
