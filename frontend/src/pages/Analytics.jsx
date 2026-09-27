import StatsCards from "../components/analytics/StatsCards";
import PredictionChart from "../components/analytics/PredictionChart";
import BuildingPieChart from "../components/analytics/BuildingPieChart";
import PerformanceCard from "../components/analytics/PerformanceCard";

export default function Analytics() {

  return (

    <>

      <h1 className="analytics-title">

        📊 Analytics Dashboard

      </h1>

      <StatsCards />

      <div className="charts-grid">

        <PredictionChart />

        <BuildingPieChart />

      </div>

      <PerformanceCard />

    </>

  );

}