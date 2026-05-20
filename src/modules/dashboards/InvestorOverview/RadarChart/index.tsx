import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

const SectorRadarChart = () => {

  const sectors = [
    { id: 1, name: "Finance", symbol: "FINANCE" },
    { id: 2, name: "Development Banks", symbol: "DEVBANK" },
    { id: 3, name: "Commercial Banks", symbol: "BANKING" },
    { id: 4, name: "Hotels And Tourism", symbol: "HOTELS" },
    { id: 5, name: "Microfinance", symbol: "MICROFINANCE" },
    { id: 6, name: "Investment", symbol: "INVESTMENT" },
    { id: 7, name: "Hydro Power", symbol: "HYDROPOWER" },
    { id: 8, name: "Life Insurance", symbol: "LIFEINSU" },
    { id: 9, name: "Manufacturing And Processing", symbol: "MANUFACTURE" },
    { id: 10, name: "Mutual Funds", symbol: "MUTUAL" }
  ];
  const data = sectors.map((sector) => ({
    subject: sector.name, 
    Investment: Math.floor(Math.random() * 100) + 50, 
    Returns: Math.floor(Math.random() * 80) + 30,   
  }));

  return (
    <div style={{ width: '100%', height: 500, background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginBottom: '20px' }}>Sector-wise Investment & Returns</h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis />
          <Tooltip />
          <Radar name="Investment" dataKey="Investment" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
          <Radar name="Returns" dataKey="Returns" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SectorRadarChart;
