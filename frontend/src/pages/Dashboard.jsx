import { useEffect, useState } from "react";
import Hero from "../components/dashboard/Hero";
import StatsGrid from "../components/dashboard/StatsGrid";
import HowItWorks from "../components/dashboard/HowItWorks";
import { getAnalytics } from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getAnalytics()
      .then((res) => {
        if (isMounted) setData(res);
      })
      .catch((err) => console.error("Error loading dashboard telemetry:", err))
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="dashboard-page">
      <Hero />
      <StatsGrid data={data} loading={loading} />
      <HowItWorks />
    </div>
  );
}