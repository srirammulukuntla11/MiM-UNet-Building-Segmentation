import { FaImage, FaClock, FaBuilding, FaBullseye } from "react-icons/fa";
import StatsCard from "./StatsCard";

export default function StatsGrid({ data, loading }) {
  const predictionsCount =
    data?.total_predictions !== undefined ? data.total_predictions : 0;
  const avgTime = data?.average_time || "0.00 s";
  const avgCoverage =
    data?.average_coverage ||
    (data?.building_percentage !== undefined ? `${data.building_percentage}%` : "0.0%");

  return (
    <div className="dashboard-metrics-section">
      <div className="section-header">
        <span className="section-eyebrow">TELEMETRY & PERFORMANCE</span>
        <h2>Operational Metrics</h2>
        <p>Live inference performance aggregated across active segmentation history.</p>
      </div>

      <div className="stats-grid">
        <StatsCard
          title="Predictions"
          value={loading ? "..." : predictionsCount}
          subtitle="Total inference executions"
          badge="Live History"
          badgeType="primary"
          icon={<FaImage />}
        />

        <StatsCard
          title="Avg Inference Time"
          value={loading ? "..." : avgTime}
          subtitle="Processing latency per tile"
          badge="FastAPI"
          badgeType="success"
          icon={<FaClock />}
        />

        <StatsCard
          title="Building Coverage"
          value={loading ? "..." : avgCoverage}
          subtitle="Detected footprint density"
          badge="Dynamic"
          badgeType="warning"
          icon={<FaBuilding />}
        />

        <StatsCard
          title="Model Accuracy"
          value="97.91%"
          subtitle="WHU Test Set (2,416 Tiles)"
          badge="Benchmark"
          badgeType="accent"
          icon={<FaBullseye />}
        />
      </div>
    </div>
  );
}