import {
  FaImage,
  FaClock,
  FaBuilding,
  FaBullseye,
} from "react-icons/fa";

export default function StatsCards({ data }) {
  const stats = [
    {
      title: "Total Predictions",
      value: data?.total_predictions !== undefined ? data.total_predictions : 0,
      icon: <FaImage />,
      colorClass: "primary",
    },
    {
      title: "Avg Inference Time",
      value: data?.average_time || "0.00 s",
      icon: <FaClock />,
      colorClass: "success",
    },
    {
      title: "Building Coverage",
      value:
        data?.average_coverage ||
        (data?.building_percentage !== undefined
          ? `${data.building_percentage}%`
          : "0.0%"),
      icon: <FaBuilding />,
      colorClass: "warning",
    },
    {
      title: "Model Accuracy",
      value: "97.91%",
      icon: <FaBullseye />,
      colorClass: "accent",
    },
  ];

  return (
    <div className="analytics-stats-grid">
      {stats.map((item, index) => (
        <div className="analytics-stat-card" key={index}>
          <div className="stat-card-top">
            <span className="stat-card-title">{item.title}</span>
            <div className={`stat-card-icon ${item.colorClass}`}>
              {item.icon}
            </div>
          </div>
          <div className="stat-card-value">{item.value}</div>
        </div>
      ))}
    </div>
  );
}