import { useEffect, useRef } from "react";
import {
  createChart,
  IChartApi,
  ISeriesApi,
  Time,
  AreaSeries,
  ColorType,
} from "lightweight-charts";

interface ChartProps {
  data: { time: Time; value: number }[];
  resolution: string;
}

const NepseChart = ({ data, resolution }: ChartProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Area"> | null>(null);

  useEffect(() => {
    if (!containerRef.current || data.length === 0) return;

    if (chartRef.current) {
      chartRef.current.remove();
      chartRef.current = null;
      seriesRef.current = null;
    }

    const isDay = resolution === "D";
    const isMarketUp = data[data.length - 1].value >= data[0].value;
    const chart = createChart(containerRef.current, {
      layout: {
        textColor: "black",
        background: { type: ColorType.Solid, color: "#ffffff" },
      },
      grid: {
        vertLines: {
          visible: false,
        },
        horzLines: {
          visible: false,
        },
      },
      width: containerRef.current.clientWidth,
      height: 400,
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
        tickMarkFormatter: (time: Time) => {
          const date = new Date((time as number) * 1000);
          return isDay
            ? date.toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })
            : date.toLocaleDateString();
        },
      },
      localization: {
        timeFormatter: (timestamp: number) => {
          const date = new Date(timestamp * 1000);
          const day = String(date.getDate()).padStart(2, "0");
          const month = date.toLocaleString("default", { month: "short" });
          const year = String(date.getFullYear()).slice(-2);
          return `${day} ${month} ${year}`;
        },
      },
      rightPriceScale: { visible: false },
      leftPriceScale: { visible: true },
    });

    const series = chart.addSeries(AreaSeries, {
      topColor: isMarketUp
        ? "rgba(0, 200, 83, 0.05)"
        : "rgba(239, 83, 80, 0.05)",
      bottomColor: isMarketUp
        ? "rgba(0, 200, 83, 0.3)"
        : "rgba(239, 83, 80, 0.3)",
      lineColor: isMarketUp ? "rgba(0, 200, 83, 1)" : "rgba(239, 83, 80, 1)",
      lineWidth: 2,
      priceLineVisible: false,
      lastValueVisible: true,
    });

    series.setData(data);

    chart.timeScale().fitContent();

    chartRef.current = chart;
    seriesRef.current = series;

    return () => {
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, [resolution, data]);

  return <div ref={containerRef} className="w-full" />;
};

export default NepseChart;
