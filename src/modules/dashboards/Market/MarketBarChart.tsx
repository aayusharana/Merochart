import { Button } from "antd";
import { useCallback, useEffect, useState } from "react";
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import AppCard from "@crema/components/AppCard";

import jwtAxios from "@crema/services/auth/jwt-auth";

interface SectorSentiment {
  sector: string;
  sentiment: {
    bullish_percentage: number;
  };
}

interface TransformedData {
  name: string;
  value: number;
}

const resolutions = [
  { label: "1D", value: "1D", title: "1 Day" },
  { label: "2D", value: "2D", title: "2 Days" },
  { label: "3D", value: "3D", title: "3 Days" },
  { label: "1W", value: "1W", title: "1 Week" },
  { label: "2W", value: "2W", title: "2 Weeks" },
  { label: "3W", value: "3W", title: "3 Weeks" },
  { label: "1M", value: "1M", title: "1 Month" },
  { label: "2M", value: "2M", title: "2 Months" },
  { label: "3M", value: "3M", title: "3 Months" },
  { label: "6M", value: "6M", title: "6 Months" },
  { label: "1Y", value: "1Y", title: "1 Year" },
  { label: "2Y", value: "2Y", title: "2 Years" },
  { label: "3Y", value: "3Y", title: "3 Years" },
];

const MarketBarChart = () => {
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState<TransformedData[]>([]);
  const [selectedResolution, setSelectedResolution] = useState("1D");

  const fetchSectorSentiment = useCallback(async (resolution: string) => {
    try {
      setLoading(true);
      const response = await jwtAxios.get(
        `/api/technical/sector-sentiment/?resolution=${resolution}`
      );

      const sectorSentiments: SectorSentiment[] =
        response.data.sector_sentiments;

      const transformedData: TransformedData[] = sectorSentiments.map(
        (item: SectorSentiment) => ({
          name: item.sector,
          value: item.sentiment.bullish_percentage,
        })
      );

      setChartData(transformedData);
    } catch (error) {
      console.error("Error fetching sector sentiment data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSectorSentiment(selectedResolution);
  }, [fetchSectorSentiment, selectedResolution]);

  return (
    <div className="mt-6">
      <AppCard>
        <h2 className="text-2xl font-semibold text-center">
          Sector Sentiment
        </h2>
        <div className="flex flex-wrap gap-2 mb-6 mt-4 justify-end mr-4">
          {resolutions.map((res) => (
            <Button
              key={res.value}
              size="small"
              type={selectedResolution === res.value ? "primary" : "default"}
              onClick={() => setSelectedResolution(res.value)}
              title={res.title}
            >
              {res.label}
            </Button>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart layout="vertical" data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              type="number"
              domain={[0, 100]}
              tickFormatter={(tick) => `${tick}%`}
              label={{
                value: "Bullish Percentage (%)",
                position: "insideBottom",
                offset: -1,
              }}
            />
            <YAxis
              dataKey="name"
              type="category"
              width={100}
              tick={{ fontSize: 12 }}
            />
            <Tooltip formatter={(value) => `${value}%`} />
            <Bar dataKey="value" fill="#12782d">
              <LabelList
                dataKey="value"
                position="right"
                formatter={(val: number) => `${val}%`}
              />
              {loading
                ? chartData.map(chart => (
                  <Cell className="animate-pulse" fill="gray" key={chart.name} />
                ))
                : null}
            </Bar>
          </ComposedChart>
        </ResponsiveContainer>
      </AppCard>
    </div>
  );
};

export default MarketBarChart;
