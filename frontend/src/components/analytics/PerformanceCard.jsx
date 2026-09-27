export default function PerformanceCard({ benchmark }) {
  const precision = benchmark?.precision ? `${benchmark.precision}%` : "88.33%";
  const recall = benchmark?.recall ? `${benchmark.recall}%` : "93.54%";
  const f1 = benchmark?.f1_score ? `${benchmark.f1_score}%` : "90.86%";
  const iou = benchmark?.iou ? `${benchmark.iou}%` : "83.25%";
  const accuracy = benchmark?.accuracy ? `${benchmark.accuracy}%` : "97.91%";

  const metrics = [
    { label: "Precision", value: precision },
    { label: "Recall", value: recall },
    { label: "F1 Score", value: f1 },
    { label: "IoU", value: iou },
    { label: "Accuracy", value: accuracy },
  ];

  return (
    <div className="model-performance-card">
      <div className="performance-header">
        <h3 className="performance-title">Model Performance</h3>
        <span className="performance-subtitle">WHU Building Dataset · 2,416 images</span>
      </div>

      <div className="performance-metrics-grid">
        {metrics.map((item, idx) => (
          <div key={idx} className="performance-metric-item">
            <span className="perf-label">{item.label}</span>
            <span className="perf-val">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}