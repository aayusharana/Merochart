import { Col } from "antd";
import { useCallback, useEffect, useState } from "react";
import {
  AiOutlineFund,
  AiOutlineMoneyCollect,
  AiOutlineRise,
} from "react-icons/ai";
import { useSelector } from "react-redux";

import AppAnimate from "@crema/components/AppAnimate";
import AppLoader from "@crema/components/AppLoader";
import AppRowContainer from "@crema/components/AppRowContainer";
import AppSelect from "@crema/components/AppSelect";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import jwtAxios from "@crema/services/auth/jwt-auth";
import type { CRMType } from "@crema/types/models/dashboards/CRM";
import StatusMiniCard from "../CommonComponents/StatusMiniCard";
import MyHolding from "./Holding";
import OverAllPortfolio from "./OverAllPortfolio";
import InvestmentAllocationChart from "./PortfolioCharts/InvestmentAllocationChart";
import ProgressBarPage from "./ProgressBarPage";
import ScriptHistory from "./ScriptHistory";
import SystemGiven from "./SystemGiven";
import WatchListAddPage from "./WatchListAdd";

import { InvestorType, NepseDataType, PortfolioDataType } from "src/utils/type";
import { RootState } from "@/store/store";

const PortfolioPage = () => {
  const [{ loading }] = useGetDataApi<CRMType>("/dashboard/crm");
  const { accessToken } = useSelector((state: RootState) => state.auth);

  const [nepseData, setNepseData] = useState<NepseDataType[]>([]);
  const [investorData, setInvestorData] = useState<InvestorType[]>([]);
  const [portfolioData, setPortfolioData] = useState<PortfolioDataType[]>([]);
  const [filteredInvestors, setFilteredInvestors] = useState<InvestorType[]>(
    []
  );
  const [selectedInvestor, setSelectedInvestor] = useState<InvestorType | null>(
    null
  );
  const [selectedInvestorName, setSelectedInvestorName] = useState<string>("");
  const [selectedInvestorType, setSelectedInvestorType] = useState<string>("");

  const defaultPortfolioData = [
    { investment: 0, unrealized_gain: 0, realized_gain: 0 },
  ];

  const fetchNepseData = useCallback(async () => {
    try {
      const response = await jwtAxios.get("/api/market/index/?symbol=nepse");
      setNepseData(response.data);
    } catch (error) {
      console.error("Error fetching Nepse data:", error);
    }
  }, []);

  const fetchInvestors = useCallback(async () => {
    try {
      const response = await jwtAxios.get(
        "/api/investor/investor-details/?limit=100",
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      const investors = response.data.results;

      setInvestorData(investors);
      setFilteredInvestors(investors);

      const primaryInvestor = investors.find(
        (investor: InvestorType) => investor.is_primary === true
      );

      if (primaryInvestor) {
        setSelectedInvestor(primaryInvestor);
        setSelectedInvestorName(primaryInvestor.first_name);
        setSelectedInvestorType(primaryInvestor.investor_type);
      }
    } catch (error) {
      console.error("Error fetching investors:", error);
    }
  }, [accessToken]);

  const fetchPortfolioData = useCallback(
    async (investorId: number) => {
      try {
        setPortfolioData([]);
        const response = await jwtAxios.get(
          `/api/portfolio/stats/${investorId}/`,
          {
            headers: { Authorization: `Bearer ${accessToken}` },
          }
        );
        setPortfolioData(response?.data);
      } catch (error) {
        console.error("Error fetching portfolio data:", error);
        setPortfolioData(defaultPortfolioData);
      }
    },
    [accessToken]
  );

  useEffect(() => {
    fetchNepseData();
    fetchInvestors();
  }, [fetchNepseData, fetchInvestors]);

  useEffect(() => {
    if (selectedInvestor?.id) {
      fetchPortfolioData(selectedInvestor.id);
    } else {
      setPortfolioData(defaultPortfolioData);
    }
  }, [selectedInvestor, fetchPortfolioData]);

  const handleInvestorSelection = (investorName: string) => {
    const investor = investorData.find(
      (investor) => investor.first_name === investorName
    );

    if (investor) {
      setSelectedInvestorName(investorName);
      setSelectedInvestorType(investor.investor_type);
      setSelectedInvestor(investor);
    }
  };

  const handleInvestorTypeSelection = (investorType: string) => {
    setSelectedInvestorType(investorType);

    const filteredByType = investorType
      ? investorData.filter(
          (investor) => investor.investor_type === investorType
        )
      : investorData;

    setFilteredInvestors(filteredByType);

    if (filteredByType.length > 0) {
      const isCurrentInvestorValid = filteredByType.some(
        (investor) => investor.first_name === selectedInvestorName
      );

      if (!isCurrentInvestorValid) {
        setSelectedInvestorName(filteredByType[0].first_name);
        setSelectedInvestor(filteredByType[0]);
      }
    } else {
      setSelectedInvestorName("");
      setSelectedInvestor(null);
    }
  };

  const investorTypes = [
    ...new Set(investorData?.map((investor) => investor.investor_type)),
  ];
  const investorNames = filteredInvestors?.map(
    (investor) => investor.first_name
  );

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
          <div className="flex md:flex-row flex-col w-full justify-between gap-4 p-2 mb-4">
            <div className="text-gray-500 font-semibold text-2xl">
              Nepse:&nbsp;
              <span className="text-lg font-bold ">
                {nepseData?.[0]?.close}
              </span>
              &nbsp;
              {nepseData?.length > 0 && nepseData[0] ? (
                <span
                  className={`text-sm font-medium ${
                    nepseData[0].difference < 0
                      ? "text-red-500"
                      : "text-green-500"
                  }`}
                >
                  {nepseData[0].difference} ({nepseData[0].percent_change}%)
                </span>
              ) : (
                <span className="text-sm text-gray-600">Loading...</span>
              )}
            </div>

            <div className="flex gap-5 flex-col md:flex-row">
              <div className="text-gray-500 flex font-bold">
                <div className="text-xl md:text-[.9rem]">Choose Investor:</div>
                <AppSelect
                  menus={investorNames}
                  value={selectedInvestorName}
                  onChange={handleInvestorSelection}
                />
              </div>
              <div className="text-gray-500 font-bold flex text-xl">
                <div className="text-xl md:text-[.9rem]">Investor Type:</div>
                <AppSelect
                  menus={investorTypes}
                  value={selectedInvestorType}
                  onChange={handleInvestorTypeSelection}
                />
              </div>
            </div>
          </div>

          <AppRowContainer delay={150}>
            <Col xs={24} sm={12} lg={5}>
              <StatusMiniCard
                data={{
                  id: 1,
                  label: "Investment",
                  value: totalInvestment.toFixed(2),
                  icon: <AiOutlineMoneyCollect size={25} color="green" />,
                }}
              />
            </Col>
            <Col xs={24} sm={12} lg={5}>
              <StatusMiniCard
                data={{
                  id: 2,
                  label: "Unrealized Gain",
                  value: totalUnrealizedGain.toFixed(2),
                  icon: <AiOutlineFund size={25} color="green" />,
                }}
              />
            </Col>
            <Col xs={24} sm={12} lg={5}>
              <StatusMiniCard
                data={{
                  id: 3,
                  label: "Realized Gain",
                  value: totalRealizedGain.toFixed(2),
                  icon: <AiOutlineRise size={25} color="green" />,
                }}
              />
            </Col>
            <InvestmentAllocationChart investorId={selectedInvestor?.id ?? 0} />
            <div className="w-full flex gap-4 p-4">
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
