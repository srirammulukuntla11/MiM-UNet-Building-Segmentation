import { FaBrain, FaDatabase, FaBullseye, FaBolt } from "react-icons/fa";

export default function InfoCard() {
  const specs = [
    { label: "Model", value: "MiM-UNet", icon: <FaBrain /> },
    { label: "Dataset", value: "WHU Building Dataset", icon: <FaDatabase /> },
    { label: "Task", value: "Binary Building Segmentation", icon: <FaBullseye /> },
    { label: "Framework", value: "PyTorch", icon: <FaBolt /> },
  ];

  return (
    <section className="model-spec-section">
      <div className="section-header">
        <span className="section-eyebrow">SPECIFICATIONS</span>
        <h2>Model Information</h2>
      </div>

      <div className="compact-specs-grid">
        {specs.map((spec, index) => (
          <div key={index} className="compact-spec-card">
            <div className="compact-spec-icon">{spec.icon}</div>
            <div className="compact-spec-details">
              <span className="compact-spec-label">{spec.label}</span>
              <span className="compact-spec-val">{spec.value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}