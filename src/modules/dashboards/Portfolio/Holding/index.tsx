import { useCallback, useState } from "react";
import { Row, Col, Select } from "antd";
import { ColumnsType } from "antd/es/table";
import AppCard from "@crema/components/AppCard";
// import ReusableTable from "@components/ReusableTable";
import { useSelector } from "react-redux";
import { CompanyType } from "src/utils/type";
import { RootState } from "@/store/store";
import ReusableTable from "@/shared/components/TableCompo";

type HoldingStocksType = {
  SN: string;
  symbol: string;
  quantity: number;
  Investment: string;
  PoV: string;
  marketValue: string;
  dailyGainLoss: string;
  LTP: string;
  Unrealised: string;
  Realised: string;
};

const HoldingStocks: HoldingStocksType[] = [
  // {
  //   SN: "1",
  //   symbol: "NFS",
  //   quantity: 10,
  //   Investment: "NPR 12,000.00",
  //   marketValue: "NPR 14,260.00",
  //   dailyGainLoss: "-0.28%",
  //   PoV: "NPR 1258",
  //   LTP: "NPR 1258",
  //   Unrealised: "NPR 1258",
  //   Realised: "NPR 1258",
  // },
  // {
  //   SN: "2",
  //   symbol: "Hathy",
  //   quantity: 10,
  //   Investment: "NPR 12,000.00",
  //   marketValue: "NPR 14,260.00",
  //   dailyGainLoss: "-0.28%",
  //   PoV: "NPR 1258",
  //   LTP: "NPR 1258",
  //   Unrealised: "NPR 1258",
  //   Realised: "NPR 1258",
  // },
  // {
  //   SN: "3",
  //   symbol: "Sona",
  //   quantity: 10,
  //   Investment: "NPR 12,000.00",
  //   marketValue: "NPR 14,260.00",
  //   dailyGainLoss: "-0.28%",
  //   PoV: "NPR 1258",
  //   LTP: "NPR 1258",
  //   Unrealised: "NPR 1258",
  //   Realised: "NPR 1258",
  // },
  // {
  //   SN: "4",
  //   symbol: "Uniliver",
  //   quantity: 10,
  //   Investment: "NPR 12,000.00",
  //   marketValue: "NPR 14,260.00",
  //   dailyGainLoss: "-0.28%",
  //   PoV: "NPR 1258",
  //   LTP: "NPR 1258",
  //   Unrealised: "NPR 1258",
  //   Realised: "NPR 1258",
  // },
];
const columns: ColumnsType<HoldingStocksType> = [
  {
    title: "SN",
    dataIndex: "SN",
    key: "SN",
    responsive: ["xs", "sm", "md", "lg"],
  },
  { title: "Symbol", dataIndex: "symbol", key: "symbol" },
  { title: "Quantity", dataIndex: "quantity", key: "quantity" },
  { title: "LTP", dataIndex: "LTP", key: "LTP" },
  { title: "Investment", dataIndex: "Investment", key: "Investment" },
  { title: "PoV", dataIndex: "PoV", key: "PoV" },
  { title: "Market Value", dataIndex: "marketValue", key: "marketValue" },
  {
    title: "Daily Gain/Loss",
    dataIndex: "dailyGainLoss",
    key: "dailyGainLoss",
  },
  { title: "Unrealised", dataIndex: "Unrealised", key: "Unrealised" },
  { title: "Realised", dataIndex: "Realised", key: "Realised" },
];

const MyHolding: React.FC = () => {
  const { sector } = useSelector((state: RootState) => state.data);
  const { company } = useSelector((state: RootState) => state.data);
  const { Option } = Select;
  const [selectedSector, setSelectedSector] = useState<string>("");
  const [filteredCompanies, setFilteredCompanies] =
    useState<CompanyType[]>(company);

  const handleSelectionType = useCallback(
    (sector: string) => {
      setSelectedSector(sector);
      if (!sector) {
        setFilteredCompanies(company);
        return;
      }
      const filteredCompany = company.filter(
        (company: CompanyType) => company.sector?.name === sector
      );
      setFilteredCompanies(filteredCompany);
    },
    [company, setSelectedSector, setFilteredCompanies]
  );

  return (
    <AppCard className="mt-4">
      <Row justify="space-between" className="mb-6">
        <Col xs={24} sm={12} className="text-xl font-semibold text-gray-700">
          My Holding
        </Col>
        <Col xs={24} sm={12}>
          <Row justify="end" gutter={[16, 16]}>
            <Col>
              <div className="text-gray-500 flex gap-2 font-bold items-center">
                <h1 className="text-base"> Sector:</h1>
                <Select
                  style={{ width: "70%" }}
                  placeholder="Select a Sector"
                  optionFilterProp="children"
                  onChange={handleSelectionType}
                >
                  {sector?.map((sector, index) => {
                    return (
                      <Option key={index} value={sector.name}>
                        {sector.name}
                      </Option>
                    );
                  })}
                </Select>
              </div>
            </Col>
            <Col>
              <div className="text-gray-500 flex gap-2 font-bold items-center">
                <h1 className="text-base">Company:</h1>
                <Select
                  showSearch
                  style={{ width: "70%" }}
                  placeholder="Select a Company"
                  optionFilterProp="children"
                >
                  {filteredCompanies?.map((company, index) => {
                    return (
                      <Option key={index} value={company.symbol}>
                        {company.symbol}
                      </Option>
                    );
                  })}
                </Select>
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
      {/* <ReusableTable<HoldingStocksType>
        columns={columns}
        data={HoldingStocks}
        pagination={{ pageSize: 5 }}
        tableColor="pink-50"
        hoverColor
      /> */}
    </AppCard>
  );
};
export default MyHolding;
