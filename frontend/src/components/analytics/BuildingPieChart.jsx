import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#2563EB", // Buildings (Cobalt Blue)
  "#E2E8F0", // Background (Slate Gray)
];

const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="custom-chart-tooltip">
        <div className="tooltip-date">{data.name}</div>
        <div className="tooltip-val">
          <span
            className="tooltip-dot"
            style={{ backgroundColor: data.payload.fill }}
          ></span>
          <span>{data.value}%</span>
        </div>
      </div>
    );
  }
  return null;
};

export default function BuildingPieChart({
  buildingPercentage = 36.5,
  backgroundPercentage = 63.5,
  hasData = true,
}) {
  const data = [
    {
      name: "Buildings",
      value: Number(buildingPercentage),
      fill: COLORS[0],
    },
    {
      name: "Background",
      value: Number(backgroundPercentage),
      fill: COLORS[1],
    },
  ];

  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <h3 className="chart-card-title">Building Coverage</h3>
        <p className="chart-card-subtitle">Detected buildings vs terrain</p>
      </div>

      <div className="chart-body-wrapper donut-body">
        {hasData ? (
          <>
            <div className="donut-stage-wrapper">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={80}
                    dataKey="value"
                    strokeWidth={2}
                    stroke="#FFFFFF"
                  >
                    {data.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              {/* Donut Center Label */}
              <div className="donut-center-label">
                <span className="donut-center-val">{buildingPercentage}%</span>
                <span className="donut-center-sub">Buildings</span>
              </div>
            </div>

            {/* Clean Legend */}
            <div className="donut-legend-row">
              <div className="legend-chip">
                <span className="legend-color-dot buildings"></span>
                <span className="legend-name">Buildings</span>
                <span className="legend-val">{buildingPercentage}%</span>
              </div>

              <div className="legend-chip">
                <span className="legend-color-dot background"></span>
                <span className="legend-name">Background</span>
                <span className="legend-val">{backgroundPercentage}%</span>
              </div>
            </div>
          </>
        ) : (
          <div className="chart-empty-state">
            No prediction coverage data yet
          </div>
        )}
      </div>
    </div>
  );
}