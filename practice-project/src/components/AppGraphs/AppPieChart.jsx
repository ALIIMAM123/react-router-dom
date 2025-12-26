import React from "react";
import { PieChart, Pie, Label, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Group A", value: 400, fill: "#0088FE" },
  { name: "Group B", value: 300, fill: "#00C49F" },
  { name: "Group C", value: 300, fill: "#FFBB28" },
  { name: "Group D", value: 200, fill: "#FF8042" },
];

const AppPieChartGraph = () => {
  return (
    <div className="h-[350px] w-full p-4 bg-gray-900 rounded-lg shadow-lg">
      <h2 className="text-lg font-semibold mb-3 text-white">Pie Chart</h2>
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius="80%"
            innerRadius="60%"
            isAnimationActive={false}
          >
            <Label
              value="2000"
              position="center"
              fill="#fff"
              fontSize={18}
              fontWeight="bold"
            />
          </Pie>
           <Tooltip
            contentStyle={{ backgroundColor: "#1f2937", borderRadius: "8px", border: "none" }}
            itemStyle={{ color: "#fff" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AppPieChartGraph;
