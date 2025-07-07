import { Button } from "antd";
import { useCallback, useEffect, useState } from "react";

import NepseChart from "@/shared/components/charts/PriceLineChart";
import AppCard from "@crema/components/AppCard";
import Card from "./card/Card";
import MarketTable from "./markettable/MarketTable";
import TopGainers from "./markettable/TopGainers";
import TopLoser from "./markettable/TopLoser";
import MarketBarChart from "./MarketBarChart";

import jwtAxios from "@crema/services/auth/jwt-auth";
import { Time } from "lightweight-charts";
import StockScrollBanner from "./StockScrollBanner";

type ResolutionOption = "D" | "W" | "M" | "3M" | "12M";

const resolutionOptions: Record<
  ResolutionOption,
  { label: string; value: number; title: string }
> = {
  D: { label: "D", value: 1, title: "Day" },
  W: { label: "W", value: 7, title: "Week" },
  M: { label: "M", value: 30, title: "Month" },
  "3M": { label: "3M", value: 90, title: "3Months" },
  "12M": { label: "12M", value: 365, title: "12Months" },
};

type ChartData = { time: Time; value: number };

const NepseLineChart = () => {
  const [resolution, setResolution] = useState<string>("D");
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [dataFetch, setDataFetch] = useState<{ [key: string]: ChartData[] }>(
    {}
  );

  const fetchNepseChartData = async (res: string) => {
    if (dataFetch[res]) {
      setChartData(dataFetch[res]);
      return;
    }
    try {
      const response = await jwtAxios.get(
        `/api/market/line-chart?stock=Nepse&resolution=${res}`
      );
      if (!response?.data?.epoch) return;

      const Data = response.data.epoch.map((epoch: number, index: number) => ({
        time: Math.floor(epoch),
        value: response.data.close[index],
      }));

      let formatted;

      if (res === "D") {
        formatted = Data;
      } else {
        const count = resolutionOptions[res as ResolutionOption].value;
        const total = Data.length;
        formatted = Data.filter(
          (_: ChartData, index: number) => index >= total - count
        );
      }
      setChartData(formatted);
      setDataFetch((prev) => ({
        ...prev,
        [res]: formatted,
      }));
    } catch (error) {
      console.error("Failed to fetch NEPSE data:", error);
    }
  };

  useEffect(() => {
    fetchNepseChartData(resolution);
  }, [resolution]);

  const handleResolution = useCallback((resolution: string) => {
    setResolution(resolution);
  }, []);

  return (
    <div>
      <div>
        <StockScrollBanner />
      </div>
      <Card />
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mt-2">
        <AppCard className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">
              NEPSE Overview
            </h2>
            <div className="flex gap-2">
              {(Object.keys(resolutionOptions) as ResolutionOption[]).map(
                (res) => {
                  const option = resolutionOptions[res];
                  return (
                    <div key={res} className="relative group mt-8">
                      <Button
                        key={res}
                        type="default"
                        className={`!px-3 !py-1.5 !text-sm ${
                          resolution === res
                            ? "bg-green-600 border-green-500 text-white"
                            : "bg-white text-black"
                        }`}
                        size="small"
                        onClick={() => handleResolution(res)}
                      >
                        {option.label}
                      </Button>
                      <span className="absolute -top-6 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition px-2 py-1 text-xs bg-black text-white rounded">
                        {option.title}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          {chartData.length > 0 && resolution && (
            <NepseChart data={chartData} resolution={resolution} />
          )}

          <div className="mt-2 text-right">
            <a
              href="https://chart.nepsetrends.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 text-lg font-base text-white bg-green-600 hover:bg-gray-300 rounded-md shadow-sm"
            >
              View full chart →
            </a>
          </div>
        </AppCard>

        <div className="flex flex-col md:flex-row gap-2">
          <AppCard className="flex-1 md:max-w-xs min-h-[560px]">
            <MarketTable />
          </AppCard>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-2 w-full">
        <div className="flex-1 mt-2">
          <TopGainers />
        </div>
        <div className="flex-1 mt-2">
          <TopLoser />
        </div>
      </div>
      <div>
        <MarketBarChart />
      </div>
    </div>
  );
};
export default NepseLineChart;
