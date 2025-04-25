import { useEffect, useRef } from "react";
import {
  createChart,
  IChartApi,
  ISeriesApi,
  Time,
  LineSeries,
  ColorType,
  LineStyle,
  LineWidth,
} from "lightweight-charts";

interface ChartProps {
  data: { time: Time; value: number }[];
  resolution: string;
}

const NepseChart = ({ data, resolution }: ChartProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Line"> | null>(null);

useEffect(() => {
    if (!containerRef.current || data.length === 0) return;

    if (chartRef.current) {
      chartRef.current.remove();
      chartRef.current = null;
      seriesRef.current = null;
    }

    const isDay = resolution === "D";

    const chart = createChart(containerRef.current, {
      layout: {
        textColor: "black",
        background: { type: ColorType.Solid, color: "#ffffff" },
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
          const day = String(date.getDate()).padStart(2, '0');
          const month = date.toLocaleString('default', { month: 'short' });
          const year = String(date.getFullYear()).slice(-2);
          return `${day} ${month} ${year}`;
        },
      },
      rightPriceScale: { visible: false },
      leftPriceScale: { visible: true },
    });

    const series = chart.addSeries(LineSeries, {
      color: "#2962FF",
      lineWidth: 2,
      lastValueVisible: false,
      priceLineVisible: false,
    });

    series.setData(data);

    const values = data.map((d) => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const avg = (min + max) / 2;

    const lineOptions = { lineWidth: 2 as LineWidth, axisLabelVisible: true };

    series.createPriceLine({
      price: min,
      color: "#ef5350",
      lineStyle: LineStyle.Dashed,
      title: "Min Price",
      ...lineOptions,
    });

    series.createPriceLine({
      price: avg,
      color: "black",
      lineStyle: LineStyle.Dotted,
      title: "Avg Price",
      ...lineOptions,
    });

    series.createPriceLine({
      price: max,
      color: "#26a69a",
      lineStyle: LineStyle.Dashed,
      title: "Max Price",
      ...lineOptions,
    });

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
