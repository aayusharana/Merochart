import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type SimpleLineChartProps = {
  data: { [key: string]:any }[];
  xAxisKey: string;
  lines: { key: string; color: string }[];
  height?: number;
  yAxis?: object;
};

const SimpleLineChart: React.FC<SimpleLineChartProps> = ({ data, xAxisKey, lines, height,yAxis }) => (
  <ResponsiveContainer width="100%" height={height ? height : 240}>
    <LineChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
      <XAxis dataKey={xAxisKey} />
      <YAxis  {...yAxis} />
      <CartesianGrid strokeDasharray="3 3" />
      <Tooltip />
      <Legend />
      {lines.map((line) => (
        <Line
          key={line.key}
          type="monotone"
          dataKey={line.key}
          stroke={line.color}
          activeDot={{ r: 6 }}
        />
      ))}
    </LineChart>
  </ResponsiveContainer>
);

export default SimpleLineChart;
