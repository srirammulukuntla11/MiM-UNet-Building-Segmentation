import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { day: "Mon", predictions: 12 },
  { day: "Tue", predictions: 18 },
  { day: "Wed", predictions: 25 },
  { day: "Thu", predictions: 20 },
  { day: "Fri", predictions: 32 },
  { day: "Sat", predictions: 28 },
  { day: "Sun", predictions: 35 },
];

export default function PredictionChart() {
  return (
    <div className="chart-card">

      <h2>Predictions Per Day</h2>

      <ResponsiveContainer width="100%" height={300}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="predictions"
            stroke="#2563eb"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}