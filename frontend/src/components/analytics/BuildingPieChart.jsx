import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

const data = [
  {
    name: "Buildings",
    value: 37.5,
  },
  {
    name: "Background",
    value: 62.5,
  },
];

const COLORS = [
  "#2563eb",
  "#d1d5db",
];

export default function BuildingPieChart() {

  return (

    <div className="chart-card">

      <h2>Building Area</h2>

      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={90}
            dataKey="value"
            label
          >

            {
              data.map((entry, index) => (

                <Cell
                  key={index}
                  fill={COLORS[index]}
                />

              ))
            }

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>

  );

}