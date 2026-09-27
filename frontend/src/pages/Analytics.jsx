import { useEffect, useState } from "react";
import StatsCards from "../components/analytics/StatsCards";
import PredictionChart from "../components/analytics/PredictionChart";
import BuildingPieChart from "../components/analytics/BuildingPieChart";
import PerformanceCard from "../components/analytics/PerformanceCard";
import { getAnalytics } from "../services/api";
import { FaSyncAlt, FaExclamationTriangle } from "react-icons/fa";

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAnalytics = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAnalytics();
      setData(response);
    } catch (err) {
      console.error("Failed to load analytics data:", err);
      setError("Unable to connect to backend server. Verify the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <div className="analytics-page-container">
      {/* Header */}
      <div className="analytics-header">
        <div>
          <h1 className="analytics-title">Analytics</h1>
          <p className="analytics-subtitle">
            Performance overview and prediction activity.
          </p>
        </div>

        <div className="analytics-actions">
          <button
            onClick={fetchAnalytics}
            className="analytics-refresh-btn"
            title="Refresh analytics data"
          >
            <FaSyncAlt className={loading ? "spin" : ""} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Error State */}
      {error ? (
        <div className="analytics-status-card error">
          <FaExclamationTriangle className="status-icon" />
          <div className="status-content">
            <h4>Connection Error</h4>
            <p>{error}</p>
          </div>
          <button onClick={fetchAnalytics} className="analytics-retry-btn">
            Retry
          </button>
        </div>
      ) : loading && !data ? (
        <div className="analytics-status-card loading">
          <div className="analytics-spinner"></div>
          <div className="loading-text">
            <h4>Loading metrics...</h4>
          </div>
        </div>
      ) : (
        <>
          {/* Key Metric Cards */}
          <StatsCards data={data} />

          {/* Charts: Prediction Activity + Building Area */}
          <div className="charts-grid">
            <PredictionChart data={data?.predictions_per_day || []} />

            <BuildingPieChart
              buildingPercentage={data?.building_percentage ?? 0}
              backgroundPercentage={data?.background_percentage ?? 100}
              hasData={Boolean(data?.total_predictions && data.total_predictions > 0)}
            />
          </div>

          {/* Compact Model Performance */}
          <PerformanceCard benchmark={data?.model_performance} />
        </>
      )}
    </div>
  );
}