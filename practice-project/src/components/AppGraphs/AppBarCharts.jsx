import React from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Page A", uv: 4000, pv: 2400 },
  { name: "Page B", uv: 3000, pv: 1398 },
  { name: "Page C", uv: 2000, pv: 9800 },
  { name: "Page D", uv: 2780, pv: 3908 },
  { name: "Page E", uv: 1890, pv: 4800 },
  { name: "Page F", uv: 2390, pv: 3800 },
  { name: "Page G", uv: 3490, pv: 4300 },
];

const AppBarCharts = () => {
  return (
    <div className="h-[350px] w-full p-4 bg-gray-900 rounded-lg shadow-lg">
      <h2 className="text-lg font-semibold mb-3 text-white">App Bar Chart</h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          {/* Grid & Axes */}
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="name" stroke="#ccc" />
          <YAxis stroke="#ccc" />

          {/* Tooltip & Legend */}
          <Tooltip
            contentStyle={{ backgroundColor: "#1f2937", border: "none" }}
            labelStyle={{ color: "#fff" }}
          />
          <Legend wrapperStyle={{ color: "#ddd" }} />

          {/* Beautiful Bar Colors */}
          <Bar dataKey="pv" fill="url(#colorPv)" radius={[6, 6, 0, 0]} />
          <Bar dataKey="uv" fill="url(#colorUv)" radius={[6, 6, 0, 0]} />

          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.9} />  {/* Blue-400 */}
              <stop offset="95%" stopColor="#1e40af" stopOpacity={0.7} /> {/* Blue-900 */}
            </linearGradient>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.9} />  {/* Cyan-400 */}
              <stop offset="95%" stopColor="#0e7490" stopOpacity={0.7} /> {/* Cyan-800 */}
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AppBarCharts;
