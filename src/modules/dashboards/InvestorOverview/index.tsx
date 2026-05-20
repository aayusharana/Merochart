import AppRowContainer from "@crema/components/AppRowContainer";
import StatusMiniCard from "../CommonComponents/StatusMiniCard";
import { Col, Row } from "antd";
import {
  ComposedChart,
  Line,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import SectorRadarChart from "./RadarChart";
import MiniPieChart from "./RadarChart/MiniPieChart";

const InvestorOverview = () => {
  const data = [
    { month: "Jan", investment: 500000, returns: 150000, growth: 10 },
    { month: "Feb", investment: 650000, returns: 200000, growth: 15 },
    { month: "Mar", investment: 800000, returns: 250000, growth: 20 },
    { month: "Apr", investment: 400000, returns: 100000, growth: 5 },
    { month: "May", investment: 900000, returns: 300000, growth: 25 },
    { month: "Jun", investment: 750000, returns: 220000, growth: 18 },
  ];

  return (
    <div>
      <AppRowContainer delay={150}>
        <Col xs={24} sm={12} lg={6}>
          <StatusMiniCard
            data={{
              id: 1,
              label: "Total Portfolio Value",
              value: "RS.245000",
              color: "green",
              icon: "💰",
              chartValue: 75,
            }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatusMiniCard
            data={{
              id: 2,
              label: "Total Investors",
              value: "120",
              color: "blue",
              icon: "👥",
             chartValue: 75,
            }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatusMiniCard
            data={{
              id: 3,
              label: "Active Investors",
              value: "85",
              color: "purple",
              icon: "✅",
              chartValue: 75,
            }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatusMiniCard
            data={{
              id: 4,
              label: "Total Returns",
              value: "RS 15000",
              color: "orange",
              icon: "📈",
              chartValue: 75,
            }}
          />
        </Col>
      </AppRowContainer>
      <Row gutter={[20, 20]} style={{ marginTop: "30px" }}>
      
        <Col xs={24} lg={12}>
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              height: "500px",
            }}
          >
            <h3 style={{ marginBottom: "20px" }}>Investment Overview (Last 6 Months)</h3>
            <ResponsiveContainer width="100%" height="90%">
              <ComposedChart
                data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid stroke="#f5f5f5" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="returns"
                  fill="#82ca9d"
                  stroke="#82ca9d"
                  fillOpacity={0.3}
                />
                <Bar dataKey="investment" barSize={20} fill="#8884d8" radius={[8, 8, 0, 0]} />
                <Line type="monotone" dataKey="growth" stroke="#ff7300" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Col>

        <Col xs={24} lg={12}>
          <SectorRadarChart />
        </Col>
      </Row>
    </div>
  );
};

export default InvestorOverview;
