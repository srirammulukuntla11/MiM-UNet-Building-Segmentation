import { FaCloudUploadAlt, FaBrain, FaDrawPolygon, FaDownload } from "react-icons/fa";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Upload",
      desc: "Upload aerial imagery",
      icon: <FaCloudUploadAlt />,
    },
    {
      num: "02",
      title: "Analyze",
      desc: "MiM-UNet processes the image",
      icon: <FaBrain />,
    },
    {
      num: "03",
      title: "Segment",
      desc: "Building regions are identified",
      icon: <FaDrawPolygon />,
    },
    {
      num: "04",
      title: "Inspect",
      desc: "View and download the result",
      icon: <FaDownload />,
    },
  ];

  return (
    <section className="how-it-works-section">
      <div className="section-header">
        <span className="section-eyebrow">WORKFLOW</span>
        <h2>How It Works</h2>
      </div>

      <div className="how-it-works-grid">
        {steps.map((step, idx) => (
          <div className="step-card" key={idx}>
            <div className="step-card-top">
              <span className="step-number">{step.num}</span>
              <div className="step-icon-box">{step.icon}</div>
            </div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
