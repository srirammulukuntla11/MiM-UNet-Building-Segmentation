import { SiReact, SiFastapi, SiPytorch } from "react-icons/si";

export default function About() {
  const metrics = [
    { label: "Accuracy", value: "97.91%" },
    { label: "IoU", value: "83.25%" },
    { label: "F1 Score", value: "90.86%" },
    { label: "Precision", value: "88.33%" },
    { label: "Recall", value: "93.54%" },
  ];

  const technologies = [
    { name: "React", role: "Frontend", icon: <SiReact className="tech-logo react" /> },
    { name: "FastAPI", role: "Backend", icon: <SiFastapi className="tech-logo fastapi" /> },
    { name: "PyTorch", role: "Deep Learning", icon: <SiPytorch className="tech-logo pytorch" /> },
  ];

  return (
    <div className="about-page-container">
      {/* Header */}
      <div className="about-header">
        <h1 className="about-title">About MiM-UNet</h1>
        <p className="about-subtitle">
          AI-powered building segmentation from aerial and satellite imagery.
        </p>
      </div>

      {/* 1. What it does */}
      <div className="about-card">
        <h3 className="about-card-title">What it does</h3>
        <p className="about-card-text">
          MiM-UNet analyzes aerial imagery and identifies building regions automatically.
        </p>
      </div>

      {/* 2. Key Performance */}
      <div className="about-card">
        <div className="about-card-header">
          <h3 className="about-card-title">Key Performance</h3>
          <span className="about-card-subtitle">WHU Building Dataset · 2,416 test images</span>
        </div>
        <div className="about-performance-grid">
          {metrics.map((item, idx) => (
            <div key={idx} className="about-metric-item">
              <span className="about-metric-label">{item.label}</span>
              <span className="about-metric-val">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Technology */}
      <div className="about-card">
        <h3 className="about-card-title">Technology</h3>
        <div className="about-tech-grid">
          {technologies.map((tech, idx) => (
            <div key={idx} className="about-tech-item">
              <div className="about-tech-icon">{tech.icon}</div>
              <div className="about-tech-info">
                <span className="about-tech-name">{tech.name}</span>
                <span className="about-tech-role">{tech.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}