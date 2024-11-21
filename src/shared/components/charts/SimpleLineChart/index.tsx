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
    data: { name: string; uv: number; pv: number }[];
    xAxisKey: string;
    lines: { key: string; color: string }[];
  };
  
  const SimpleLineChart: React.FC<SimpleLineChartProps> = ({ data, xAxisKey, lines }) => (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
        <XAxis dataKey={xAxisKey} />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Tooltip />
        <Legend />
        {lines.map((line) => (
          <Line
            key={line.key}
            type="monotone"
            dataKey={line.key}
            stroke={line.color}
            activeDot={{ r: 8 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
  
  export default SimpleLineChart;
  