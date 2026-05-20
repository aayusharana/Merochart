import { PieChart, Pie, Cell, ResponsiveContainer, Label } from "recharts";

const MiniPieChart = ({ value }: { value: number }) => {
  const data = [
    { name: "Used", value },
    { name: "Remaining", value: 100 - value },
  ];
  const COLORS = ["#6782dacb", "#e0e0e0"];

  return (
    <ResponsiveContainer width={60} height={60}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={15}
          outerRadius={30}
          paddingAngle={5}
          startAngle={90}
          endAngle={450}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}

          <Label
            value={`${value}%`}
            position="center"
            style={{ fontSize: "12px", fontWeight: "bold", fill: "#333" }}
          />
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
};
export default MiniPieChart;