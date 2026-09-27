import {
  FaImage,
  FaClock,
  FaBullseye,
  FaBuilding,
} from "react-icons/fa";

const stats = [
  {
    title: "Predictions",
    value: "120",
    icon: <FaImage />,
    color: "#2563eb",
  },
  {
    title: "Avg Time",
    value: "0.42 s",
    icon: <FaClock />,
    color: "#10b981",
  },
  {
    title: "Accuracy",
    value: "96.8%",
    icon: <FaBullseye />,
    color: "#f59e0b",
  },
  {
    title: "Buildings",
    value: "37.5%",
    icon: <FaBuilding />,
    color: "#ef4444",
  },
];

export default function StatsCards() {
  return (
    <div className="analytics-stats">
      {stats.map((item, index) => (
        <div
          className="analytics-card"
          key={index}
          style={{ borderTop: `5px solid ${item.color}` }}
        >
          <div
            className="analytics-icon"
            style={{ color: item.color }}
          >
            {item.icon}
          </div>

          <h2>{item.value}</h2>

          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
}