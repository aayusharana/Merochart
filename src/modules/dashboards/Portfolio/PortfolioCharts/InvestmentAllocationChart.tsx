import AppCard from "@crema/components/AppCard";
import crmData from "@crema/mockapi/fakedb/dashboard/crm";
import InvestmentChart from "@/shared/components/PortfilioComponent/InvestmentChart.tsx";
import MarketValueChart from "@/shared/components/PortfilioComponent/MarketValueChart";
import { useEffect, useState } from "react";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { useSelector } from "react-redux";
import { Select } from "antd";
import { useDispatch } from "react-redux";
import { companySet, sectorSet } from "@/store/portfolioSlice";
import { CompanyType, CompositionDataType, SectorType } from "src/utils/type";
import { RootState } from "@/store/store";

interface InvestmentAllocationChartProps {
  investorId: number;
}

const InvestmentAllocationChart: React.FC<InvestmentAllocationChartProps> = ({
  investorId,
}) => {
  const { accessToken } = useSelector((state: RootState) => state.auth);
  const [sectorData, setSectorData] = useState<SectorType[]>([]);
  const [companyData, setCompanyData] = useState<CompanyType[]>([]);
  const [compositionData, setCompositionData] = useState<CompositionDataType[]>(
    []
  );
  const [selectedSector, setSelectedSector] = useState<string>("");
  const [filteredCompanies, setFilteredCompanies] = useState<CompanyType[]>([]);

  const dispatch = useDispatch();

  const { Option } = Select;
  const fetchSectors = async () => {
    try {
      const response = await jwtAxios.get("/api/stock/sectors/?limit=20", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      setSectorData(response?.data?.results);
      dispatch(sectorSet({ sector: response?.data?.results }));
    } catch (error) {
      console.log("Error fetching sectors: ", error);
    }
  };
  const fetchCompanies = async () => {
    try {
      const response = await jwtAxios.get("/api/stock/?limit=880", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      dispatch(companySet({ company: response?.data?.results }));
      setCompanyData(response?.data?.results || []);
      setFilteredCompanies(response?.data?.results || []);
    } catch (error) {
      console.log("Error fetching company: ", error);
    }
  };
  useEffect(() => {
    fetchSectors();
    fetchCompanies();
  }, []);

  const handleSelectionType = (sector: string) => {
    setSelectedSector(sector);

    const filteredCompany = companyData.filter(
      (company: CompanyType) => company.sector?.name === sector
    );
    setFilteredCompanies(filteredCompany);
  };

  const portfolioComposition = async () => {
    try {
      if (!investorId) return;

      const response = await jwtAxios.get(
        `/api/portfolio/composition/${investorId}/`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );

      const investmentData = response.data.map(
        (item: { sector: SectorType; total_investment: number }) => ({
          label: item.sector.name,
          value: item.total_investment,
        })
      );

      setCompositionData(investmentData);
    } catch (error) {
      console.error("Error fetching portfolio data:", error);
    }
  };

  useEffect(() => {
    if (investorId) {
      portfolioComposition();
    }
  }, [investorId]);

  return (
    <div className="w-full">
      <AppCard className="gap-2 mx-4">
        <div className="justify-between flex">
          <div className="text-xl font-semibold p-4">
            Current Investment Allocation:
          </div>
          <span className="flex justify-end gap-4 p-2">
            <div className="text-gray-500 flex gap-2 font-bold items-center">
              <h1 className="text-base"> Sector:</h1>
              <Select
                style={{ width: "70%" }}
                placeholder="Select a Sector"
                optionFilterProp="children"
                onChange={handleSelectionType}
              >
                {sectorData?.map((sector: SectorType, index: number) => {
                  return (
                    <Option key={index} value={sector.name}>
                      {sector.name}
                    </Option>
                  );
                })}
              </Select>
            </div>
            <div className="text-gray-500 flex gap-2 font-bold items-center">
              <h1 className="text-base">Company:</h1>
              <Select
                showSearch
                style={{ width: "70%" }}
                placeholder="Select a Company"
                optionFilterProp="children"
              >
                {filteredCompanies?.map(
                  (company: CompanyType, index: number) => {
                    return (
                      <Option key={index} value={company.symbol}>
                        {company.symbol}
                      </Option>
                    );
                  }
                )}
              </Select>
            </div>
          </span>
        </div>
        <div className="flex justify-between items-center w-full">
          <div className="text-gray-500 text-center w-1/2 mt-2 text-xl font-semibold">
            Investment
            <InvestmentChart
              series={compositionData?.map((data) => data.value)}
              labels={compositionData?.map((data) => data.label)}
              width={300}
              height={250}
              responsiveBreakpoint={400}
            />
          </div>
          <div className="text-gray-500 text-center w-1/2 mt-2 text-xl font-semibold">
            Market Value
            <MarketValueChart
              series={crmData.MarketValueData.map((data) => data.series)}
              labels={crmData.MarketValueData.map((data) =>
                data.series.toString()
              )}
              width={300}
              height={200}
              responsiveBreakpoint={400}
            />
          </div>
        </div>
      </AppCard>
    </div>
  );
};

export default InvestmentAllocationChart;
