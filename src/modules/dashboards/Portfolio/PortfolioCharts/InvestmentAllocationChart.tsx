import AppCard from "@crema/components/AppCard";
import crmData from "@crema/mockapi/fakedb/dashboard/crm";
import InvestmentChart from "@components/PortfilioComponent/InvestmentChart.tsx";
import MarketValueChart from "@components/PortfilioComponent/MarketValueChart";
import { useEffect, useState } from "react";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { useSelector } from "react-redux";
import { Select } from "antd";
import { companySet, sectorSet } from "@store/authSlice";
import { useDispatch } from "react-redux";




const InvestmentAllocationChart = () => {
  const [selectedType, setSelectedType] = useState<string>("");
  const { accessToken } = useSelector((state: any) => state.auth);
  const [sectorData, setSectorData] = useState<string[]>([]);
  const [companyData, setCompanyData] = useState<any>([]);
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
      // sectorAndCompany(response?.data?.results);
      dispatch(sectorSet({sector:response?.data?.results}));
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
      // sectorAndCompany(response?.data?.results);
      dispatch(companySet({company:response?.data?.results}));
      setCompanyData(response?.data?.results || []);
    } catch (error) {
      console.log("Error fetching company: ", error);
    }
  };
  useEffect(() => {
    fetchSectors();
    fetchCompanies();
  }, []);
  const handleSelectionType = (data: string) => {
    console.log("Selected Sector: ", data);
    setSelectedType(data);
    console.log("Selected Company: ", companyData);
  };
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
                // showSearch
                style={{ width: "70%" }}
                placeholder="Select a Sector"
                optionFilterProp="children"
                filterOption={(input: string, option: any) =>
                  option.children.toLowerCase().includes(input.toLowerCase())
                }
              >
                {sectorData.map((sector, index) => {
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
                filterOption={(input: string, option: any) =>
                  option.children.toLowerCase().includes(input.toLowerCase())
                }
              >
                {companyData.map((company, index) => {
                  return (
                    <Option key={index} value={company.symbol}>
                      {company.symbol}
                    </Option>
                  );
                })}
              </Select>
            </div>
          </span>
        </div>
        <div className="flex justify-between items-center w-full">
          <div className="text-gray-500 text-center w-1/2 mt-2 text-xl font-semibold">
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
  );
};
export default InvestmentAllocationChart;
